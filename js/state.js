/**
 * Egypt Travel Planner - World-Class Trip Planning System
 * State Management Module
 */

// Single Source of Truth for the entire application
const PlanState = {
  destination: null,
  days: null,
  travelers: null,
  budget: null,
  style: null,
  pace: null,
  currency: 'USD',
  language: 'en'
};

/**
 * Updates the plan state with new values
 * @param {Object} newState - New state values to update
 */
function updatePlanState(newState) {
  Object.assign(PlanState, newState);
  console.log('PlanState updated:', PlanState);
}

/**
 * Validates the current plan state
 * @returns {Array} Array of validation errors
 */
function validatePlanState() {
  const errors = [];

  if (!PlanState.destination) {
    errors.push('Destination is required');
  }

  if (!PlanState.days || PlanState.days < 1 || PlanState.days > 90) {
    errors.push('Days must be between 1 and 90');
  }

  if (!PlanState.travelers || PlanState.travelers < 1 || PlanState.travelers > 20) {
    errors.push('Travelers must be between 1 and 20');
  }

  if (!PlanState.budget || PlanState.budget < 100) {
    errors.push('Budget must be at least 100 USD');
  }

  if (!PlanState.style) {
    errors.push('Travel style is required');
  }

  if (!PlanState.pace) {
    errors.push('Pace is required');
  }

  if (!PlanState.currency) {
    errors.push('Currency is required');
  }

  if (!PlanState.language) {
    errors.push('Language is required');
  }

  return errors;
}

/**
 * Resets the plan state to default values
 */
function resetPlanState() {
  PlanState.destination = null;
  PlanState.days = null;
  PlanState.travelers = null;
  PlanState.budget = null;
  PlanState.style = null;
  PlanState.pace = null;
  PlanState.currency = 'USD';
  PlanState.language = 'en';

  console.log('PlanState reset to defaults');
}

/**
 * Gets the current plan state
 * @returns {Object} Current PlanState
 */
function getPlanState() {
  return { ...PlanState }; // Return a copy to prevent direct mutation
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    PlanState,
    updatePlanState,
    validatePlanState,
    resetPlanState,
    getPlanState
  };
}