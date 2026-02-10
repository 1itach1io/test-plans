/**
 * Egypt Travel Planner - World-Class Trip Planning System
 * User Interface Module
 */

// DOM element references
const elements = {
  themeToggle: document.getElementById('themeToggle'),
  languageSelect: document.getElementById('languageSelect'),
  travelForm: document.getElementById('travelForm'),
  destinationSelect: document.getElementById('destination'),
  resultsSection: document.getElementById('resultsSection'),
  scoreBadge: document.getElementById('scoreBadge'),
  verdictText: document.getElementById('verdictText'),
  strengthsList: document.getElementById('strengthsList'),
  risksList: document.getElementById('risksList'),
  allowsList: document.getElementById('allowsList'),
  limitsList: document.getElementById('limitsList'),
  savePlanBtn: document.getElementById('savePlanBtn'),
  modifyPlanBtn: document.getElementById('modifyPlanBtn'),
  strengthsContent: document.getElementById('strengthsContent'),
  risksContent: document.getElementById('risksContent'),
  allowsContent: document.getElementById('allowsContent'),
  limitsContent: document.getElementById('limitsContent'),
  strengthsToggle: document.getElementById('strengthsToggle'),
  risksToggle: document.getElementById('risksToggle'),
  allowsToggle: document.getElementById('allowsToggle'),
  limitsToggle: document.getElementById('limitsToggle')
};

/**
 * Populates the destination dropdown with all 27 governorates
 */
function populateDestinations() {
  // Clear existing options except the first one
  while (elements.destinationSelect.children.length > 1) {
    elements.destinationSelect.removeChild(elements.destinationSelect.lastChild);
  }

  // Add options for all governorates
  for (const [code, data] of Object.entries(window.GOVERNORATE_DATA)) {
    const option = document.createElement('option');
    option.value = code;
    option.textContent = data.name[PlanState.language] || data.name.en;
    elements.destinationSelect.appendChild(option);
  }
}

/**
 * Handles form submission
 */
function handleFormSubmit(event) {
  event.preventDefault();

  // Get form values
  const formData = {
    destination: elements.destinationSelect.value,
    days: parseInt(document.getElementById('days').value),
    travelers: parseInt(document.getElementById('travelers').value),
    budget: parseInt(document.getElementById('budget').value),
    style: document.getElementById('style').value,
    pace: document.getElementById('pace').value,
    currency: document.getElementById('currency').value,
    language: elements.languageSelect.value
  };

  // Update plan state
  updatePlanState(formData);

  // Validate the plan state
  const errors = validatePlanState();
  if (errors.length > 0) {
    alert(`Validation errors:\n${errors.join('\n')}`);
    return;
  }

  // Compute plan intelligence
  const planIntelligence = computePlanIntelligence(PlanState);

  // Display the results
  displayResults(planIntelligence);

  // Show the results section
  elements.resultsSection.style.display = 'block';

  // Scroll to results
  elements.resultsSection.scrollIntoView({ behavior: 'smooth' });
}

/**
 * Displays the plan intelligence results in the UI
 * @param {Object} planIntelligence - The computed plan intelligence
 */
function displayResults(planIntelligence) {
  // Update score badge
  elements.scoreBadge.textContent = planIntelligence.viability.score;
  elements.scoreBadge.style.color = getScoreColor(planIntelligence.viability.score);
  elements.scoreBadge.style.borderColor = getScoreColor(planIntelligence.viability.score);

  // Update verdict text
  elements.verdictText.textContent = planIntelligence.finalVerdict;

  // Populate strengths
  elements.strengthsList.innerHTML = '';
  const strengths = [
    `Quality Score: ${planIntelligence.quality.score} (${planIntelligence.quality.grade})`,
    `Budget efficiency: ${planIntelligence.quality.breakdown.budgetEfficiency}%`,
    `Pace balance: ${planIntelligence.quality.breakdown.paceBalance}%`,
    `Experience depth: ${planIntelligence.quality.breakdown.experienceDepth}%`,
    `Value for money: ${planIntelligence.quality.breakdown.valueForMoney}%`
  ];
  
  strengths.forEach(strength => {
    const li = document.createElement('li');
    li.className = 'strength-item';
    li.textContent = strength;
    elements.strengthsList.appendChild(li);
  });

  // Populate risks
  elements.risksList.innerHTML = '';
  planIntelligence.risks.forEach(risk => {
    const li = document.createElement('li');
    li.className = 'risk-item';
    li.textContent = risk;
    elements.risksList.appendChild(li);
  });

  // Populate what the plan allows
  elements.allowsList.innerHTML = '';
  const allows = generateAllowsList(planIntelligence);
  allows.forEach(allow => {
    const li = document.createElement('li');
    li.textContent = allow;
    elements.allowsList.appendChild(li);
  });

  // Populate what the plan does NOT allow
  elements.limitsList.innerHTML = '';
  const limits = generateLimitsList(planIntelligence);
  limits.forEach(limit => {
    const li = document.createElement('li');
    li.textContent = limit;
    elements.limitsList.appendChild(li);
  });

  // Enable save button if user is logged in (this would be checked via Firebase auth)
  // For now, we'll disable it since we don't have auth implemented yet
  elements.savePlanBtn.disabled = true;
}

/**
 * Generates a list of what the plan allows
 * @param {Object} planIntelligence - The computed plan intelligence
 * @returns {Array} List of allowances
 */
function generateAllowsList(planIntelligence) {
  const allows = [];
  const state = PlanState;
  const govData = window.GOVERNORATE_DATA[state.destination];

  // Accommodation allowances
  const dailyBudgetPerPerson = state.budget / (state.days * state.travelers);
  const avgDailyCost = (
    govData.avgHotelPrice +
    (govData.avgMealPrice * 3) +
    govData.avgTransport +
    govData.avgAttraction
  );

  if (dailyBudgetPerPerson >= avgDailyCost * 1.2) {
    allows.push("Luxury accommodation options available");
    allows.push("Premium dining experiences possible");
    allows.push("All main attractions accessible");
  } else if (dailyBudgetPerPerson >= avgDailyCost) {
    allows.push("Standard accommodation options available");
    allows.push("Most attractions accessible");
    allows.push("Balanced dining options");
  } else if (dailyBudgetPerPerson >= avgDailyCost * 0.7) {
    allows.push("Budget accommodation options available");
    allows.push("Essential attractions accessible");
    allows.push("Local dining options");
  }

  // Pace allowances
  if (state.pace === 'intensive') {
    allows.push(`Intensive exploration of ${govData.name[state.language] || govData.name.en}`);
  } else if (state.pace === 'balanced') {
    allows.push(`Balanced exploration of ${govData.name[state.language] || govData.name.en}`);
  } else {
    allows.push(`Relaxed exploration of ${govData.name[state.language] || govData.name.en}`);
  }

  // Experience allowances
  if (state.travelers > 1) {
    allows.push("Group experiences and shared activities");
  }

  return allows;
}

/**
 * Generates a list of what the plan does NOT allow
 * @param {Object} planIntelligence - The computed plan intelligence
 * @returns {Array} List of limitations
 */
function generateLimitsList(planIntelligence) {
  const limits = [];
  const state = PlanState;
  const govData = window.GOVERNORATE_DATA[state.destination];

  // Budget limitations
  const dailyBudgetPerPerson = state.budget / (state.days * state.travelers);
  const avgDailyCost = (
    govData.avgHotelPrice +
    (govData.avgMealPrice * 3) +
    govData.avgTransport +
    govData.avgAttraction
  );

  if (dailyBudgetPerPerson < avgDailyCost * 0.7) {
    limits.push("Limited accommodation options");
    limits.push("Budget dining required");
    limits.push("Selective attraction visits needed");
  } else if (dailyBudgetPerPerson < avgDailyCost) {
    limits.push("Moderate accommodation choices");
    limits.push("Some dining restrictions");
  }

  // Time limitations
  if (state.days < govData.minRecommendedDays) {
    limits.push(`Insufficient time to see all highlights of ${govData.name[state.language] || govData.name.en}`);
  }

  // Pace limitations
  if (state.pace === 'intensive' && state.days < 3) {
    limits.push("Risk of exhaustion with intensive pace");
  } else if (state.pace === 'relaxed' && state.days > 14) {
    limits.push("Potential for monotony with relaxed pace");
  }

  // Group size limitations
  if (state.travelers > 6) {
    limits.push("Large group logistics complexity");
  }

  return limits;
}

/**
 * Returns color based on score
 * @param {number} score - The score value (0-100)
 * @returns {string} The color code
 */
function getScoreColor(score) {
  if (score >= 80) return '#4CAF50'; // Green
  if (score >= 60) return '#FFC107'; // Yellow
  if (score >= 40) return '#FF9800'; // Orange
  return '#F44336'; // Red
}

/**
 * Toggles dark/light theme
 */
function toggleTheme() {
  const currentTheme = document.body.getAttribute('data-theme');
  if (currentTheme === 'dark') {
    document.body.removeAttribute('data-theme');
    elements.themeToggle.textContent = '🌙 Dark Mode';
  } else {
    document.body.setAttribute('data-theme', 'dark');
    elements.themeToggle.textContent = '☀️ Light Mode';
  }
}

/**
 * Handles language change
 */
function handleLanguageChange() {
  const newLanguage = elements.languageSelect.value;
  
  // Update plan state
  updatePlanState({ language: newLanguage });
  
  // Update UI text
  updateUIText(newLanguage);
  
  // Repopulate destinations with new language names
  populateDestinations();
}

/**
 * Sets up event listeners
 */
function setupEventListeners() {
  // Form submission
  elements.travelForm.addEventListener('submit', handleFormSubmit);
  
  // Theme toggle
  elements.themeToggle.addEventListener('click', toggleTheme);
  
  // Language change
  elements.languageSelect.addEventListener('change', handleLanguageChange);
  
  // Expandable sections
  elements.strengthsToggle.addEventListener('click', () => toggleSection(elements.strengthsContent));
  elements.risksToggle.addEventListener('click', () => toggleSection(elements.risksContent));
  elements.allowsToggle.addEventListener('click', () => toggleSection(elements.allowsContent));
  elements.limitsToggle.addEventListener('click', () => toggleSection(elements.limitsContent));
  
  // Action buttons
  elements.modifyPlanBtn.addEventListener('click', () => {
    // Scroll back to form
    document.querySelector('.input-section').scrollIntoView({ behavior: 'smooth' });
  });
}

/**
 * Toggles visibility of a section
 * @param {HTMLElement} element - The section element to toggle
 */
function toggleSection(element) {
  const isVisible = element.style.display !== 'none';
  element.style.display = isVisible ? 'none' : 'block';
}

/**
 * Initializes the UI
 */
function initUI() {
  // Populate destinations
  populateDestinations();
  
  // Set up event listeners
  setupEventListeners();
  
  // Initialize with default language
  updateUIText(PlanState.language);
  
  // Set initial theme to light
  document.body.removeAttribute('data-theme');
  elements.themeToggle.textContent = '🌙 Dark Mode';
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    initUI,
    handleFormSubmit,
    displayResults,
    populateDestinations
  };
}