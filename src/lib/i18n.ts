/**
 * Lightweight i18n for solver UI strings — Sprint C.
 *
 * Scope: short labels surfaced in the calculator (buttons, badges,
 * panel titles). Long-form SEO content stays in English so we don't
 * poison the canonical pages with machine translations.
 *
 * Languages mirror MathDF's reach: English (default), Spanish, French,
 * German, Portuguese, Hindi, Arabic, Chinese (simplified).
 */

export type Lang = "en" | "es" | "fr" | "de" | "pt" | "hi" | "ar" | "zh";

export const LANGUAGES: { code: Lang; label: string; native: string }[] = [
  { code: "en", label: "English",    native: "English" },
  { code: "es", label: "Spanish",    native: "Español" },
  { code: "fr", label: "French",     native: "Français" },
  { code: "de", label: "German",     native: "Deutsch" },
  { code: "pt", label: "Portuguese", native: "Português" },
  { code: "hi", label: "Hindi",      native: "हिन्दी" },
  { code: "ar", label: "Arabic",     native: "العربية" },
  { code: "zh", label: "Chinese",    native: "中文" },
];

export type DictKey =
  | "solve" | "answer" | "method" | "steps" | "share" | "copy" | "copied"
  | "alternateForms" | "verifiedByEngine" | "showFullSteps"
  | "stepByStepSolution" | "stepByStep" | "showAll" | "revealNext"
  | "interpretedAs" | "detectedICs" | "solveAs" | "language";

const DICT: Record<Lang, Record<DictKey, string>> = {
  en: { solve: "Solve", answer: "Answer", method: "Method", steps: "Steps", share: "Share", copy: "Copy", copied: "Copied", alternateForms: "Alternate forms", verifiedByEngine: "Verified by math engine", showFullSteps: "Show full steps →", stepByStepSolution: "Step-by-Step Solution", stepByStep: "Step-by-Step", showAll: "Show All", revealNext: "Reveal Next Step", interpretedAs: "Interpreted as", detectedICs: "Detected initial conditions", solveAs: "Solve as", language: "Language" },
  es: { solve: "Resolver", answer: "Respuesta", method: "Método", steps: "Pasos", share: "Compartir", copy: "Copiar", copied: "Copiado", alternateForms: "Formas alternativas", verifiedByEngine: "Verificado por el motor matemático", showFullSteps: "Ver pasos completos →", stepByStepSolution: "Solución paso a paso", stepByStep: "Paso a paso", showAll: "Mostrar todo", revealNext: "Mostrar siguiente paso", interpretedAs: "Interpretado como", detectedICs: "Condiciones iniciales detectadas", solveAs: "Resolver como", language: "Idioma" },
  fr: { solve: "Résoudre", answer: "Réponse", method: "Méthode", steps: "Étapes", share: "Partager", copy: "Copier", copied: "Copié", alternateForms: "Formes alternatives", verifiedByEngine: "Vérifié par le moteur mathématique", showFullSteps: "Voir toutes les étapes →", stepByStepSolution: "Solution étape par étape", stepByStep: "Étape par étape", showAll: "Tout afficher", revealNext: "Étape suivante", interpretedAs: "Interprété comme", detectedICs: "Conditions initiales détectées", solveAs: "Résoudre comme", language: "Langue" },
  de: { solve: "Lösen", answer: "Antwort", method: "Methode", steps: "Schritte", share: "Teilen", copy: "Kopieren", copied: "Kopiert", alternateForms: "Alternative Formen", verifiedByEngine: "Vom Mathematik-Engine verifiziert", showFullSteps: "Alle Schritte zeigen →", stepByStepSolution: "Schritt-für-Schritt-Lösung", stepByStep: "Schrittweise", showAll: "Alle anzeigen", revealNext: "Nächsten Schritt zeigen", interpretedAs: "Interpretiert als", detectedICs: "Anfangsbedingungen erkannt", solveAs: "Lösen als", language: "Sprache" },
  pt: { solve: "Resolver", answer: "Resposta", method: "Método", steps: "Passos", share: "Compartilhar", copy: "Copiar", copied: "Copiado", alternateForms: "Formas alternativas", verifiedByEngine: "Verificado pelo motor matemático", showFullSteps: "Mostrar todos os passos →", stepByStepSolution: "Solução passo a passo", stepByStep: "Passo a passo", showAll: "Mostrar todos", revealNext: "Próximo passo", interpretedAs: "Interpretado como", detectedICs: "Condições iniciais detectadas", solveAs: "Resolver como", language: "Idioma" },
  hi: { solve: "हल करें", answer: "उत्तर", method: "विधि", steps: "चरण", share: "साझा करें", copy: "कॉपी", copied: "कॉपी हो गया", alternateForms: "वैकल्पिक रूप", verifiedByEngine: "गणित इंजन द्वारा सत्यापित", showFullSteps: "सभी चरण देखें →", stepByStepSolution: "चरण-दर-चरण समाधान", stepByStep: "चरण-दर-चरण", showAll: "सभी दिखाएँ", revealNext: "अगला चरण दिखाएँ", interpretedAs: "इस प्रकार समझा गया", detectedICs: "प्रारंभिक स्थितियाँ पहचानी गईं", solveAs: "इस विधि से हल करें", language: "भाषा" },
  ar: { solve: "حل", answer: "الإجابة", method: "الطريقة", steps: "الخطوات", share: "مشاركة", copy: "نسخ", copied: "تم النسخ", alternateForms: "صيغ بديلة", verifiedByEngine: "تم التحقق بواسطة محرك الرياضيات", showFullSteps: "عرض جميع الخطوات →", stepByStepSolution: "الحل خطوة بخطوة", stepByStep: "خطوة بخطوة", showAll: "عرض الكل", revealNext: "الخطوة التالية", interpretedAs: "تم تفسيره كـ", detectedICs: "تم اكتشاف الشروط الابتدائية", solveAs: "حل بطريقة", language: "اللغة" },
  zh: { solve: "求解", answer: "答案", method: "方法", steps: "步骤", share: "分享", copy: "复制", copied: "已复制", alternateForms: "其他形式", verifiedByEngine: "已由数学引擎验证", showFullSteps: "查看完整步骤 →", stepByStepSolution: "逐步解答", stepByStep: "逐步", showAll: "全部显示", revealNext: "显示下一步", interpretedAs: "解释为", detectedICs: "已检测初始条件", solveAs: "使用方法求解", language: "语言" },
};

const KEY = "diffcalc.lang";

const RTL_LANGS: Lang[] = ["ar"];

/** Apply <html lang="..." dir="..."> so the whole page mirrors for RTL. */
function applyHtmlAttrs(lang: Lang) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = lang;
  document.documentElement.dir = RTL_LANGS.includes(lang) ? "rtl" : "ltr";
}

export function getLang(): Lang {
  if (typeof window === "undefined") return "en";
  const stored = localStorage.getItem(KEY) as Lang | null;
  if (stored && DICT[stored]) return stored;
  const nav = navigator.language?.slice(0, 2).toLowerCase() as Lang;
  if (nav && DICT[nav]) return nav;
  return "en";
}

export function setLang(lang: Lang) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, lang);
  applyHtmlAttrs(lang);
  // Notify listeners (LanguagePicker uses a custom event for cross-component updates).
  window.dispatchEvent(new CustomEvent("diffcalc:lang", { detail: lang }));
}

export function t(key: DictKey, lang?: Lang): string {
  const l = lang ?? getLang();
  return DICT[l]?.[key] ?? DICT.en[key] ?? key;
}

/** React hook — re-renders when the language changes. */
import { useEffect, useState } from "react";
export function useLang(): { lang: Lang; t: (k: DictKey) => string; setLang: (l: Lang) => void } {
  const [lang, setLangState] = useState<Lang>(() => getLang());
  useEffect(() => {
    // Ensure <html lang/dir> reflect the active language on first mount.
    applyHtmlAttrs(lang);
    const onChange = (e: Event) => {
      const next = ((e as CustomEvent).detail as Lang) ?? getLang();
      setLangState(next);
      applyHtmlAttrs(next);
    };
    window.addEventListener("diffcalc:lang", onChange);
    return () => window.removeEventListener("diffcalc:lang", onChange);
  }, [lang]);
  return {
    lang,
    t: (k) => t(k, lang),
    setLang: (l) => { setLang(l); setLangState(l); },
  };
}

