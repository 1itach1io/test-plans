/**
 * Egypt Travel Planner - World-Class Trip Planning System
 * Internationalization Module
 */

// Translation dictionary for all supported languages
const TRANSLATIONS = {
  en: {
    inputTitle: "Plan Your Egyptian Adventure",
    destLabel: "Destination (Governorate):",
    daysLabel: "Number of Days:",
    travelersLabel: "Number of Travelers:",
    budgetLabel: "Total Budget:",
    currencyLabel: "Currency:",
    styleLabel: "Travel Style:",
    paceLabel: "Pace:",
    planBtn: "Generate Travel Plan",
    verdictTitle: "Plan Analysis",
    strengthsToggle: "✓ Strengths",
    risksToggle: "⚠️ Risks & Warnings",
    allowsToggle: "✅ What This Plan Allows",
    limitsToggle: "❌ What This Plan Does NOT Allow",
    savePlanBtn: "💾 Save Plan",
    modifyPlanBtn: "✏️ Modify Plan",
    copyrightText: "© 2026 Egypt Travel Planner - World-Class Trip Planning System",
    scoreBadge: "Score",
    budgetEfficiency: "Budget Efficiency",
    paceBalance: "Pace Balance",
    experienceDepth: "Experience Depth",
    valueForMoney: "Value for Money",
    financialRisk: "Financial Risk",
    timeRisk: "Time Risk",
    safetyRisk: "Safety Risk",
    experienceConstraint: "Experience Constraint",
    seasonalConstraint: "Seasonal Constraint",
    highViability: "Highly viable plan",
    moderateViability: "Moderately viable plan",
    challengingViability: "Challenging plan",
    unviablePlan: "Potentially unviable plan",
    excellentPlan: "Excellent plan! This itinerary offers great value and is highly viable.",
    goodPlan: "Good plan overall. With minor adjustments, this could be an excellent trip.",
    potentialPlan: "Plan has potential but requires attention to the highlighted issues.",
    needsAdjustment: "This plan needs significant adjustments to ensure a satisfying experience."
  },
  ar: {
    inputTitle: "خطّط لمغامرتك المصرية",
    destLabel: "الوجهة (المحافظة):",
    daysLabel: "عدد الأيام:",
    travelersLabel: "عدد المسافرين:",
    budgetLabel: "الميزانية الإجمالية:",
    currencyLabel: "العملة:",
    styleLabel: "نمط السفر:",
    paceLabel: "الوتيرة:",
    planBtn: "إنشاء خطة السفر",
    verdictTitle: "تحليل الخطة",
    strengthsToggle: "✓ نقاط القوة",
    risksToggle: "⚠️ المخاطر والتحذيرات",
    allowsToggle: "✅ ما تسمح به هذه الخطة",
    limitsToggle: "❌ ما لا تسمح به هذه الخطة",
    savePlanBtn: "💾 حفظ الخطة",
    modifyPlanBtn: "✏️ تعديل الخطة",
    copyrightText: "© 2026 منظم رحلات مصر - نظام عالمي لتنظيم الرحلات",
    scoreBadge: "النتيجة",
    budgetEfficiency: "كفاءة الميزانية",
    paceBalance: "توازن الوتيرة",
    experienceDepth: "عمق التجربة",
    valueForMoney: "القيمة مقابل المال",
    financialRisk: "المخاطر المالية",
    timeRisk: "م خاطر الوقت",
    safetyRisk: "م خاطر الأمان",
    experienceConstraint: "قيود التجربة",
    seasonalConstraint: "قيود الموسم",
    highViability: "خطة قابلة للتطبيق بشكل كبير",
    moderateViability: "خطة مقبولة جزئيًا",
    challengingViability: "خطة صعبة",
    unviablePlan: "خطة قد تكون غير قابلة للتطبيق",
    excellentPlan: "خطة ممتازة! توفر هذه الجولة قيمة كبيرة وقابلة للتطبيق بشكل كبير.",
    goodPlan: "خطة جيدة بشكل عام. مع تعديلات بسيطة، يمكن أن تكون هذه رحلة ممتازة.",
    potentialPlan: "الخطة لها إمكانات ولكنها تتطلب الانتباه للمشاكل المذكورة.",
    needsAdjustment: "هذه الخطة تحتاج إلى تعديلات كبيرة لضمان تجربة مرضية."
  },
  fr: {
    inputTitle: "Planifiez Votre Aventure Égyptienne",
    destLabel: "Destination (Gouvernorat):",
    daysLabel: "Nombre de Jours:",
    travelersLabel: "Nombre de Voyageurs:",
    budgetLabel: "Budget Total:",
    currencyLabel: "Devise:",
    styleLabel: "Style de Voyage:",
    paceLabel: "Rythme:",
    planBtn: "Générer le Plan de Voyage",
    verdictTitle: "Analyse du Plan",
    strengthsToggle: "✓ Points Forts",
    risksToggle: "⚠️ Risques et Avertissements",
    allowsToggle: "✅ Ce que Ce Plan Permet",
    limitsToggle: "❌ Ce que Ce Plan Ne Permet PAS",
    savePlanBtn: "💾 Sauvegarder le Plan",
    modifyPlanBtn: "✏️ Modifier le Plan",
    copyrightText: "© 2026 Planificateur de Voyage en Égypte - Système Mondial de Planification de Voyage",
    scoreBadge: "Score",
    budgetEfficiency: "Efficacité Budgétaire",
    paceBalance: "Équilibre du Rythme",
    experienceDepth: "Profondeur de l'Expérience",
    valueForMoney: "Rapport Qualité-Prix",
    financialRisk: "Risque Financier",
    timeRisk: "Risque de Temps",
    safetyRisk: "Risque de Sécurité",
    experienceConstraint: "Contrainte d'Expérience",
    seasonalConstraint: "Contrainte Saisonnière",
    highViability: "Plan très viable",
    moderateViability: "Plan modérément viable",
    challengingViability: "Plan difficile",
    unviablePlan: "Plan potentiellement inviable",
    excellentPlan: "Excellente planification ! Ce programme offre une excellente valeur et est très viable.",
    goodPlan: "Bon plan dans l'ensemble. Avec quelques ajustements mineurs, ce pourrait être un excellent voyage.",
    potentialPlan: "Le plan a du potentiel mais nécessite une attention particulière aux problèmes soulevés.",
    needsAdjustment: "Ce plan nécessite des ajustements importants pour garantir une expérience satisfaisante."
  }
};

/**
 * Translates a key to the specified language
 * @param {string} key - The translation key
 * @param {string} language - The target language code (en, ar, fr)
 * @returns {string} The translated text
 */
function translate(key, language = 'en') {
  const lang = TRANSLATIONS[language] || TRANSLATIONS.en;
  return lang[key] || key;
}

/**
 * Updates all translatable text elements in the UI
 * @param {string} language - The target language code
 */
function updateUIText(language) {
  document.getElementById('inputTitle').textContent = translate('inputTitle', language);
  document.getElementById('destLabel').textContent = translate('destLabel', language);
  document.getElementById('daysLabel').textContent = translate('daysLabel', language);
  document.getElementById('travelersLabel').textContent = translate('travelersLabel', language);
  document.getElementById('budgetLabel').textContent = translate('budgetLabel', language);
  document.getElementById('currencyLabel').textContent = translate('currencyLabel', language);
  document.getElementById('styleLabel').textContent = translate('styleLabel', language);
  document.getElementById('paceLabel').textContent = translate('paceLabel', language);
  document.getElementById('planBtn').textContent = translate('planBtn', language);
  document.getElementById('verdictTitle').textContent = translate('verdictTitle', language);
  document.getElementById('strengthsToggle').textContent = translate('strengthsToggle', language);
  document.getElementById('risksToggle').textContent = translate('risksToggle', language);
  document.getElementById('allowsToggle').textContent = translate('allowsToggle', language);
  document.getElementById('limitsToggle').textContent = translate('limitsToggle', language);
  document.getElementById('savePlanBtn').textContent = translate('savePlanBtn', language);
  document.getElementById('modifyPlanBtn').textContent = translate('modifyPlanBtn', language);
  document.getElementById('copyrightText').textContent = translate('copyrightText', language);
  
  // Update RTL direction for Arabic
  if (language === 'ar') {
    document.body.setAttribute('dir', 'rtl');
  } else {
    document.body.setAttribute('dir', 'ltr');
  }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    translate,
    updateUIText
  };
}