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
  | "interpretedAs" | "detectedICs" | "solveAs" | "language"
  // Site chrome — header
  | "navHome" | "navCalculators" | "navSolvers" | "navExamples"
  | "navTutorials" | "navPractice" | "navVisualize" | "navHistory"
  | "search" | "searchPlaceholder" | "searchNoResults" | "searchHint"
  | "switchToLight" | "switchToDark" | "toggleMenu" | "mainNavigation" | "mobileNavigation"
  // Site chrome — footer
  | "footerTagline" | "footerCalculators" | "footerResources" | "footerCompany"
  | "footerMasterGuide" | "footerTutorials" | "footerExamples" | "footerSolvers"
  | "footerQuickSolve" | "footerGlossary" | "footerEmbed"
  | "footerAbout" | "footerAuthor" | "footerContact" | "footerPrivacy"
  | "footerTerms" | "footerDisclaimer" | "footerCookieSettings" | "footerCopyright";

const DICT: Record<Lang, Record<DictKey, string>> = {
  en: { solve: "Solve", answer: "Answer", method: "Method", steps: "Steps", share: "Share", copy: "Copy", copied: "Copied", alternateForms: "Alternate forms", verifiedByEngine: "Verified by math engine", showFullSteps: "Show full steps →", stepByStepSolution: "Step-by-Step Solution", stepByStep: "Step-by-Step", showAll: "Show All", revealNext: "Reveal Next Step", interpretedAs: "Interpreted as", detectedICs: "Detected initial conditions", solveAs: "Solve as", language: "Language",
    navHome: "Home", navCalculators: "Calculators", navSolvers: "Solvers", navExamples: "Examples", navTutorials: "Tutorials", navPractice: "Practice", navVisualize: "Visualize", navHistory: "History",
    search: "Search", searchPlaceholder: "Search calculators, tutorials...", searchNoResults: "No results", searchHint: "Type at least 2 characters to search",
    switchToLight: "Switch to light mode", switchToDark: "Switch to dark mode", toggleMenu: "Toggle menu", mainNavigation: "Main navigation", mobileNavigation: "Mobile navigation",
    footerTagline: "Free differential equation calculator with step-by-step solutions. Solve ODEs and PDEs instantly.", footerCalculators: "Calculators", footerResources: "Resources", footerCompany: "Company",
    footerMasterGuide: "Master Guide: Differential Equations", footerTutorials: "Tutorials", footerExamples: "Solved Examples", footerSolvers: "Equation Solvers", footerQuickSolve: "Quick Solve", footerGlossary: "Math Glossary A–Z", footerEmbed: "Embed on Your Site",
    footerAbout: "About Us", footerAuthor: "Author", footerContact: "Contact", footerPrivacy: "Privacy Policy", footerTerms: "Terms & Conditions", footerDisclaimer: "Disclaimer", footerCookieSettings: "Cookie Settings", footerCopyright: "Free online math tools with step-by-step solutions." },
  es: { solve: "Resolver", answer: "Respuesta", method: "Método", steps: "Pasos", share: "Compartir", copy: "Copiar", copied: "Copiado", alternateForms: "Formas alternativas", verifiedByEngine: "Verificado por el motor matemático", showFullSteps: "Ver pasos completos →", stepByStepSolution: "Solución paso a paso", stepByStep: "Paso a paso", showAll: "Mostrar todo", revealNext: "Mostrar siguiente paso", interpretedAs: "Interpretado como", detectedICs: "Condiciones iniciales detectadas", solveAs: "Resolver como", language: "Idioma",
    navHome: "Inicio", navCalculators: "Calculadoras", navSolvers: "Solucionadores", navExamples: "Ejemplos", navTutorials: "Tutoriales", navPractice: "Práctica", navVisualize: "Visualizar", navHistory: "Historial",
    search: "Buscar", searchPlaceholder: "Buscar calculadoras, tutoriales...", searchNoResults: "Sin resultados", searchHint: "Escribe al menos 2 caracteres para buscar",
    switchToLight: "Cambiar a modo claro", switchToDark: "Cambiar a modo oscuro", toggleMenu: "Abrir menú", mainNavigation: "Navegación principal", mobileNavigation: "Navegación móvil",
    footerTagline: "Calculadora gratuita de ecuaciones diferenciales con soluciones paso a paso. Resuelve EDOs y EDPs al instante.", footerCalculators: "Calculadoras", footerResources: "Recursos", footerCompany: "Empresa",
    footerMasterGuide: "Guía maestra: Ecuaciones diferenciales", footerTutorials: "Tutoriales", footerExamples: "Ejemplos resueltos", footerSolvers: "Solucionadores de ecuaciones", footerQuickSolve: "Resolución rápida", footerGlossary: "Glosario matemático A–Z", footerEmbed: "Insertar en tu sitio",
    footerAbout: "Acerca de", footerAuthor: "Autor", footerContact: "Contacto", footerPrivacy: "Política de privacidad", footerTerms: "Términos y condiciones", footerDisclaimer: "Aviso legal", footerCookieSettings: "Ajustes de cookies", footerCopyright: "Herramientas matemáticas gratuitas con soluciones paso a paso." },
  fr: { solve: "Résoudre", answer: "Réponse", method: "Méthode", steps: "Étapes", share: "Partager", copy: "Copier", copied: "Copié", alternateForms: "Formes alternatives", verifiedByEngine: "Vérifié par le moteur mathématique", showFullSteps: "Voir toutes les étapes →", stepByStepSolution: "Solution étape par étape", stepByStep: "Étape par étape", showAll: "Tout afficher", revealNext: "Étape suivante", interpretedAs: "Interprété comme", detectedICs: "Conditions initiales détectées", solveAs: "Résoudre comme", language: "Langue",
    navHome: "Accueil", navCalculators: "Calculatrices", navSolvers: "Solveurs", navExamples: "Exemples", navTutorials: "Tutoriels", navPractice: "Exercices", navVisualize: "Visualiser", navHistory: "Historique",
    search: "Rechercher", searchPlaceholder: "Rechercher calculatrices, tutoriels...", searchNoResults: "Aucun résultat", searchHint: "Tapez au moins 2 caractères pour rechercher",
    switchToLight: "Passer en mode clair", switchToDark: "Passer en mode sombre", toggleMenu: "Ouvrir le menu", mainNavigation: "Navigation principale", mobileNavigation: "Navigation mobile",
    footerTagline: "Calculatrice gratuite d'équations différentielles avec solutions étape par étape. Résolvez les EDO et EDP instantanément.", footerCalculators: "Calculatrices", footerResources: "Ressources", footerCompany: "Entreprise",
    footerMasterGuide: "Guide complet : Équations différentielles", footerTutorials: "Tutoriels", footerExamples: "Exemples résolus", footerSolvers: "Solveurs d'équations", footerQuickSolve: "Résolution rapide", footerGlossary: "Glossaire mathématique A–Z", footerEmbed: "Intégrer sur votre site",
    footerAbout: "À propos", footerAuthor: "Auteur", footerContact: "Contact", footerPrivacy: "Politique de confidentialité", footerTerms: "Conditions générales", footerDisclaimer: "Avertissement", footerCookieSettings: "Paramètres des cookies", footerCopyright: "Outils mathématiques gratuits avec solutions étape par étape." },
  de: { solve: "Lösen", answer: "Antwort", method: "Methode", steps: "Schritte", share: "Teilen", copy: "Kopieren", copied: "Kopiert", alternateForms: "Alternative Formen", verifiedByEngine: "Vom Mathematik-Engine verifiziert", showFullSteps: "Alle Schritte zeigen →", stepByStepSolution: "Schritt-für-Schritt-Lösung", stepByStep: "Schrittweise", showAll: "Alle anzeigen", revealNext: "Nächsten Schritt zeigen", interpretedAs: "Interpretiert als", detectedICs: "Anfangsbedingungen erkannt", solveAs: "Lösen als", language: "Sprache",
    navHome: "Start", navCalculators: "Rechner", navSolvers: "Löser", navExamples: "Beispiele", navTutorials: "Tutorials", navPractice: "Übungen", navVisualize: "Visualisieren", navHistory: "Verlauf",
    search: "Suchen", searchPlaceholder: "Rechner, Tutorials suchen...", searchNoResults: "Keine Ergebnisse", searchHint: "Mindestens 2 Zeichen eingeben",
    switchToLight: "Zum hellen Modus wechseln", switchToDark: "Zum dunklen Modus wechseln", toggleMenu: "Menü öffnen", mainNavigation: "Hauptnavigation", mobileNavigation: "Mobile Navigation",
    footerTagline: "Kostenloser Rechner für Differentialgleichungen mit Lösungsschritten. Löse ODEs und PDEs sofort.", footerCalculators: "Rechner", footerResources: "Ressourcen", footerCompany: "Unternehmen",
    footerMasterGuide: "Komplettleitfaden: Differentialgleichungen", footerTutorials: "Tutorials", footerExamples: "Gelöste Beispiele", footerSolvers: "Gleichungslöser", footerQuickSolve: "Schnelllösung", footerGlossary: "Mathe-Glossar A–Z", footerEmbed: "Auf deiner Seite einbetten",
    footerAbout: "Über uns", footerAuthor: "Autor", footerContact: "Kontakt", footerPrivacy: "Datenschutz", footerTerms: "AGB", footerDisclaimer: "Haftungsausschluss", footerCookieSettings: "Cookie-Einstellungen", footerCopyright: "Kostenlose Online-Mathe-Tools mit Lösungsschritten." },
  pt: { solve: "Resolver", answer: "Resposta", method: "Método", steps: "Passos", share: "Compartilhar", copy: "Copiar", copied: "Copiado", alternateForms: "Formas alternativas", verifiedByEngine: "Verificado pelo motor matemático", showFullSteps: "Mostrar todos os passos →", stepByStepSolution: "Solução passo a passo", stepByStep: "Passo a passo", showAll: "Mostrar todos", revealNext: "Próximo passo", interpretedAs: "Interpretado como", detectedICs: "Condições iniciais detectadas", solveAs: "Resolver como", language: "Idioma",
    navHome: "Início", navCalculators: "Calculadoras", navSolvers: "Solucionadores", navExamples: "Exemplos", navTutorials: "Tutoriais", navPractice: "Prática", navVisualize: "Visualizar", navHistory: "Histórico",
    search: "Pesquisar", searchPlaceholder: "Pesquisar calculadoras, tutoriais...", searchNoResults: "Sem resultados", searchHint: "Digite pelo menos 2 caracteres para pesquisar",
    switchToLight: "Mudar para modo claro", switchToDark: "Mudar para modo escuro", toggleMenu: "Abrir menu", mainNavigation: "Navegação principal", mobileNavigation: "Navegação móvel",
    footerTagline: "Calculadora gratuita de equações diferenciais com soluções passo a passo. Resolva EDOs e EDPs instantaneamente.", footerCalculators: "Calculadoras", footerResources: "Recursos", footerCompany: "Empresa",
    footerMasterGuide: "Guia completo: Equações diferenciais", footerTutorials: "Tutoriais", footerExamples: "Exemplos resolvidos", footerSolvers: "Solucionadores de equações", footerQuickSolve: "Resolução rápida", footerGlossary: "Glossário matemático A–Z", footerEmbed: "Incorporar no seu site",
    footerAbout: "Sobre nós", footerAuthor: "Autor", footerContact: "Contato", footerPrivacy: "Política de privacidade", footerTerms: "Termos e condições", footerDisclaimer: "Aviso legal", footerCookieSettings: "Configurações de cookies", footerCopyright: "Ferramentas matemáticas gratuitas com soluções passo a passo." },
  hi: { solve: "हल करें", answer: "उत्तर", method: "विधि", steps: "चरण", share: "साझा करें", copy: "कॉपी", copied: "कॉपी हो गया", alternateForms: "वैकल्पिक रूप", verifiedByEngine: "गणित इंजन द्वारा सत्यापित", showFullSteps: "सभी चरण देखें →", stepByStepSolution: "चरण-दर-चरण समाधान", stepByStep: "चरण-दर-चरण", showAll: "सभी दिखाएँ", revealNext: "अगला चरण दिखाएँ", interpretedAs: "इस प्रकार समझा गया", detectedICs: "प्रारंभिक स्थितियाँ पहचानी गईं", solveAs: "इस विधि से हल करें", language: "भाषा",
    navHome: "होम", navCalculators: "कैलकुलेटर", navSolvers: "सॉल्वर", navExamples: "उदाहरण", navTutorials: "ट्यूटोरियल", navPractice: "अभ्यास", navVisualize: "विज़ुअलाइज़", navHistory: "इतिहास",
    search: "खोजें", searchPlaceholder: "कैलकुलेटर, ट्यूटोरियल खोजें...", searchNoResults: "कोई परिणाम नहीं", searchHint: "खोजने के लिए कम से कम 2 अक्षर लिखें",
    switchToLight: "लाइट मोड पर जाएँ", switchToDark: "डार्क मोड पर जाएँ", toggleMenu: "मेनू खोलें", mainNavigation: "मुख्य नेविगेशन", mobileNavigation: "मोबाइल नेविगेशन",
    footerTagline: "चरण-दर-चरण समाधान के साथ मुफ्त डिफरेंशियल समीकरण कैलकुलेटर। ODEs और PDEs तुरंत हल करें।", footerCalculators: "कैलकुलेटर", footerResources: "संसाधन", footerCompany: "कंपनी",
    footerMasterGuide: "मास्टर गाइड: डिफरेंशियल समीकरण", footerTutorials: "ट्यूटोरियल", footerExamples: "हल किए गए उदाहरण", footerSolvers: "समीकरण सॉल्वर", footerQuickSolve: "त्वरित हल", footerGlossary: "गणित शब्दावली A–Z", footerEmbed: "अपनी साइट पर एम्बेड करें",
    footerAbout: "हमारे बारे में", footerAuthor: "लेखक", footerContact: "संपर्क", footerPrivacy: "गोपनीयता नीति", footerTerms: "नियम और शर्तें", footerDisclaimer: "अस्वीकरण", footerCookieSettings: "कुकी सेटिंग्स", footerCopyright: "चरण-दर-चरण समाधान के साथ मुफ्त ऑनलाइन गणित उपकरण।" },
  ar: { solve: "حل", answer: "الإجابة", method: "الطريقة", steps: "الخطوات", share: "مشاركة", copy: "نسخ", copied: "تم النسخ", alternateForms: "صيغ بديلة", verifiedByEngine: "تم التحقق بواسطة محرك الرياضيات", showFullSteps: "عرض جميع الخطوات →", stepByStepSolution: "الحل خطوة بخطوة", stepByStep: "خطوة بخطوة", showAll: "عرض الكل", revealNext: "الخطوة التالية", interpretedAs: "تم تفسيره كـ", detectedICs: "تم اكتشاف الشروط الابتدائية", solveAs: "حل بطريقة", language: "اللغة",
    navHome: "الرئيسية", navCalculators: "الحاسبات", navSolvers: "المحللون", navExamples: "أمثلة", navTutorials: "دروس", navPractice: "تدريب", navVisualize: "تصور", navHistory: "السجل",
    search: "بحث", searchPlaceholder: "ابحث في الحاسبات والدروس...", searchNoResults: "لا توجد نتائج", searchHint: "اكتب حرفين على الأقل للبحث",
    switchToLight: "التبديل إلى الوضع الفاتح", switchToDark: "التبديل إلى الوضع الداكن", toggleMenu: "فتح القائمة", mainNavigation: "التنقل الرئيسي", mobileNavigation: "تنقل الجوال",
    footerTagline: "حاسبة مجانية للمعادلات التفاضلية مع حلول خطوة بخطوة. حل المعادلات التفاضلية العادية والجزئية فوراً.", footerCalculators: "الحاسبات", footerResources: "الموارد", footerCompany: "الشركة",
    footerMasterGuide: "الدليل الشامل: المعادلات التفاضلية", footerTutorials: "الدروس", footerExamples: "أمثلة محلولة", footerSolvers: "حلّالات المعادلات", footerQuickSolve: "حل سريع", footerGlossary: "قاموس الرياضيات A–Z", footerEmbed: "أضفها إلى موقعك",
    footerAbout: "عنّا", footerAuthor: "المؤلف", footerContact: "اتصل بنا", footerPrivacy: "سياسة الخصوصية", footerTerms: "الشروط والأحكام", footerDisclaimer: "إخلاء المسؤولية", footerCookieSettings: "إعدادات الكوكيز", footerCopyright: "أدوات رياضية مجانية على الإنترنت مع حلول خطوة بخطوة." },
  zh: { solve: "求解", answer: "答案", method: "方法", steps: "步骤", share: "分享", copy: "复制", copied: "已复制", alternateForms: "其他形式", verifiedByEngine: "已由数学引擎验证", showFullSteps: "查看完整步骤 →", stepByStepSolution: "逐步解答", stepByStep: "逐步", showAll: "全部显示", revealNext: "显示下一步", interpretedAs: "解释为", detectedICs: "已检测初始条件", solveAs: "使用方法求解", language: "语言",
    navHome: "首页", navCalculators: "计算器", navSolvers: "求解器", navExamples: "例题", navTutorials: "教程", navPractice: "练习", navVisualize: "可视化", navHistory: "历史",
    search: "搜索", searchPlaceholder: "搜索计算器、教程...", searchNoResults: "无结果", searchHint: "请输入至少 2 个字符进行搜索",
    switchToLight: "切换到浅色模式", switchToDark: "切换到深色模式", toggleMenu: "打开菜单", mainNavigation: "主导航", mobileNavigation: "移动导航",
    footerTagline: "免费的微分方程计算器,提供分步解答。即时求解 ODE 和 PDE。", footerCalculators: "计算器", footerResources: "资源", footerCompany: "公司",
    footerMasterGuide: "完整指南:微分方程", footerTutorials: "教程", footerExamples: "解题示例", footerSolvers: "方程求解器", footerQuickSolve: "快速求解", footerGlossary: "数学词汇 A–Z", footerEmbed: "嵌入您的网站",
    footerAbout: "关于我们", footerAuthor: "作者", footerContact: "联系我们", footerPrivacy: "隐私政策", footerTerms: "条款与条件", footerDisclaimer: "免责声明", footerCookieSettings: "Cookie 设置", footerCopyright: "免费的在线数学工具,提供分步解答。" },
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

