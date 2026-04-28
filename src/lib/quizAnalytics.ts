/**
 * Lightweight analytics for the DE Solver Quiz.
 *
 * Strategy:
 *  1. Push every event to window.dataLayer (works with GA4, GTM, Plausible-via-GTM, etc.)
 *  2. Mirror to localStorage ("de_quiz_events") so you can inspect funnel drop-off
 *     and recommendation→click conversion even without GA configured.
 *
 * View in browser console:
 *   JSON.parse(localStorage.getItem("de_quiz_events"))
 *   summarizeQuizFunnel()  // available on window in dev
 */

export type QuizEventName =
  | "quiz_started"
  | "quiz_question_viewed"
  | "quiz_answer_selected"
  | "quiz_back_clicked"
  | "quiz_completed"
  | "quiz_recommendation_shown"
  | "quiz_recommendation_clicked"
  | "quiz_secondary_link_clicked"
  | "quiz_reset";

export interface QuizEvent {
  event: QuizEventName;
  ts: number; // epoch ms
  session_id: string;
  // optional fields
  question_id?: string;
  question_index?: number; // 0-based
  total_questions?: number;
  answer_key?: string;
  recommendation_title?: string;
  recommendation_method?: string;
  tool_path?: string;
  tool_label?: string;
  link_path?: string;
  link_label?: string;
  duration_ms?: number; // time from start to event
}

const STORAGE_KEY = "de_quiz_events";
const SESSION_KEY = "de_quiz_session_id";
const SESSION_START_KEY = "de_quiz_session_start";
const MAX_STORED = 500;

function getSessionId(): string {
  if (typeof window === "undefined") return "ssr";
  let id = sessionStorage.getItem(SESSION_KEY);
  if (!id) {
    id = `q_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    sessionStorage.setItem(SESSION_KEY, id);
    sessionStorage.setItem(SESSION_START_KEY, String(Date.now()));
  }
  return id;
}

function getSessionStart(): number {
  if (typeof window === "undefined") return Date.now();
  const v = sessionStorage.getItem(SESSION_START_KEY);
  return v ? parseInt(v, 10) : Date.now();
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    summarizeQuizFunnel?: () => void;
  }
}

export function trackQuizEvent(
  event: QuizEventName,
  payload: Omit<Partial<QuizEvent>, "event" | "ts" | "session_id"> = {},
): void {
  if (typeof window === "undefined") return;
  const session_id = getSessionId();
  const ts = Date.now();
  const fullEvent: QuizEvent = {
    event,
    ts,
    session_id,
    duration_ms: ts - getSessionStart(),
    ...payload,
  };

  // 1. Push to GA4 / GTM dataLayer
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event,
      quiz_session_id: session_id,
      ...payload,
    });
  } catch {
    /* noop */
  }

  // 2. Mirror to localStorage for built-in funnel inspection
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const arr: QuizEvent[] = raw ? JSON.parse(raw) : [];
    arr.push(fullEvent);
    if (arr.length > MAX_STORED) arr.splice(0, arr.length - MAX_STORED);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
  } catch {
    /* storage full / disabled — ignore */
  }
}

export function getStoredQuizEvents(): QuizEvent[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as QuizEvent[]) : [];
  } catch {
    return [];
  }
}

export function clearStoredQuizEvents(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}

export interface QuizFunnelSummary {
  totalSessions: number;
  startedSessions: number;
  completedSessions: number;
  completionRate: number;
  // drop-off per question: how many sessions viewed it but did not answer
  perQuestion: {
    questionId: string;
    viewed: number;
    answered: number;
    dropOff: number;
    dropOffRate: number;
    topAnswers: { answer: string; count: number }[];
  }[];
  // recommendation conversion
  perRecommendation: {
    title: string;
    shown: number;
    clicked: number;
    conversionRate: number;
    toolPath: string;
  }[];
}

export function summarizeQuizFunnel(events: QuizEvent[] = getStoredQuizEvents()): QuizFunnelSummary {
  const sessions = new Set(events.map((e) => e.session_id));
  const startedSessions = new Set(
    events.filter((e) => e.event === "quiz_started").map((e) => e.session_id),
  ).size;
  const completedSessions = new Set(
    events.filter((e) => e.event === "quiz_completed").map((e) => e.session_id),
  ).size;

  // Per-question drop-off
  const questionMap = new Map<
    string,
    { viewed: Set<string>; answered: Set<string>; answers: Map<string, number> }
  >();

  for (const e of events) {
    if (e.event === "quiz_question_viewed" && e.question_id) {
      if (!questionMap.has(e.question_id))
        questionMap.set(e.question_id, { viewed: new Set(), answered: new Set(), answers: new Map() });
      questionMap.get(e.question_id)!.viewed.add(e.session_id);
    }
    if (e.event === "quiz_answer_selected" && e.question_id) {
      if (!questionMap.has(e.question_id))
        questionMap.set(e.question_id, { viewed: new Set(), answered: new Set(), answers: new Map() });
      const q = questionMap.get(e.question_id)!;
      q.answered.add(e.session_id);
      if (e.answer_key) q.answers.set(e.answer_key, (q.answers.get(e.answer_key) || 0) + 1);
    }
  }

  const perQuestion = Array.from(questionMap.entries()).map(([questionId, data]) => {
    const viewed = data.viewed.size;
    const answered = data.answered.size;
    const dropOff = Math.max(0, viewed - answered);
    return {
      questionId,
      viewed,
      answered,
      dropOff,
      dropOffRate: viewed > 0 ? dropOff / viewed : 0,
      topAnswers: Array.from(data.answers.entries())
        .map(([answer, count]) => ({ answer, count }))
        .sort((a, b) => b.count - a.count),
    };
  });

  // Per-recommendation conversion
  const recMap = new Map<string, { shown: Set<string>; clicked: Set<string>; toolPath: string }>();
  for (const e of events) {
    if (e.event === "quiz_recommendation_shown" && e.recommendation_title) {
      if (!recMap.has(e.recommendation_title))
        recMap.set(e.recommendation_title, { shown: new Set(), clicked: new Set(), toolPath: e.tool_path || "" });
      recMap.get(e.recommendation_title)!.shown.add(e.session_id);
    }
    if (e.event === "quiz_recommendation_clicked" && e.recommendation_title) {
      if (!recMap.has(e.recommendation_title))
        recMap.set(e.recommendation_title, { shown: new Set(), clicked: new Set(), toolPath: e.tool_path || "" });
      recMap.get(e.recommendation_title)!.clicked.add(e.session_id);
    }
  }

  const perRecommendation = Array.from(recMap.entries()).map(([title, d]) => ({
    title,
    shown: d.shown.size,
    clicked: d.clicked.size,
    conversionRate: d.shown.size > 0 ? d.clicked.size / d.shown.size : 0,
    toolPath: d.toolPath,
  }));

  return {
    totalSessions: sessions.size,
    startedSessions,
    completedSessions,
    completionRate: startedSessions > 0 ? completedSessions / startedSessions : 0,
    perQuestion,
    perRecommendation,
  };
}

// Expose console helper in dev
if (typeof window !== "undefined") {
  window.summarizeQuizFunnel = () => {
    // eslint-disable-next-line no-console
    console.table(summarizeQuizFunnel().perQuestion);
    // eslint-disable-next-line no-console
    console.table(summarizeQuizFunnel().perRecommendation);
  };
}
