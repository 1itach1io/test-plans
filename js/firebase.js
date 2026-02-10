/**
 * Egypt Travel Planner - World-Class Trip Planning System
 * Firebase Integration Module
 */

// Firebase configuration
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Get references to services
const auth = firebase.auth();
const db = firebase.firestore();

let currentUser = null;

/**
 * Handles user authentication state changes
 */
auth.onAuthStateChanged(user => {
  currentUser = user;
  
  // Enable/disable save button based on auth status
  const saveBtn = document.getElementById('savePlanBtn');
  if (saveBtn) {
    if (user) {
      saveBtn.disabled = false;
      saveBtn.title = "Save this plan to your account";
    } else {
      saveBtn.disabled = true;
      saveBtn.title = "Sign in to save plans";
    }
  }
});

/**
 * Saves the current plan to Firestore
 * @param {Object} planState - The current plan state
 * @param {Object} planIntelligence - The computed plan intelligence
 */
async function savePlanToFirebase(planState, planIntelligence) {
  if (!currentUser) {
    console.error("User not authenticated");
    alert("Please sign in to save your plan.");
    return;
  }

  try {
    // Create a new plan document
    const planDoc = {
      planState,
      planIntelligence,
      version: 1,
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    };

    // Save to user's plans collection
    const docRef = await db.collection('users').doc(currentUser.uid).collection('plans').add(planDoc);
    
    console.log("Plan saved with ID:", docRef.id);
    alert("Plan saved successfully!");
    
    return docRef.id;
  } catch (error) {
    console.error("Error saving plan:", error);
    alert("Failed to save plan. Please try again.");
    throw error;
  }
}

/**
 * Loads a plan from Firestore
 * @param {string} planId - The ID of the plan to load
 * @returns {Object} The loaded plan data
 */
async function loadPlanFromFirebase(planId) {
  if (!currentUser) {
    console.error("User not authenticated");
    throw new Error("User not authenticated");
  }

  try {
    // Load the specific plan document
    const doc = await db.collection('users').doc(currentUser.uid).collection('plans').doc(planId).get();
    
    if (!doc.exists) {
      console.error("Plan not found");
      throw new Error("Plan not found");
    }

    const planData = doc.data();
    console.log("Plan loaded with ID:", doc.id);
    
    return planData;
  } catch (error) {
    console.error("Error loading plan:", error);
    throw error;
  }
}

/**
 * Gets all plans for the current user
 * @returns {Array} Array of plan documents
 */
async function getUserPlans() {
  if (!currentUser) {
    console.error("User not authenticated");
    return [];
  }

  try {
    const snapshot = await db.collection('users').doc(currentUser.uid).collection('plans').get();
    const plans = [];

    snapshot.forEach(doc => {
      plans.push({
        id: doc.id,
        ...doc.data()
      });
    });

    return plans;
  } catch (error) {
    console.error("Error getting user plans:", error);
    throw error;
  }
}

/**
 * Signs in the user with email and password
 * @param {string} email - User's email
 * @param {string} password - User's password
 */
async function signIn(email, password) {
  try {
    const userCredential = await auth.signInWithEmailAndPassword(email, password);
    console.log("User signed in:", userCredential.user.uid);
    return userCredential.user;
  } catch (error) {
    console.error("Sign in error:", error);
    throw error;
  }
}

/**
 * Signs up a new user with email and password
 * @param {string} email - User's email
 * @param {string} password - User's password
 */
async function signUp(email, password) {
  try {
    const userCredential = await auth.createUserWithEmailAndPassword(email, password);
    console.log("User created:", userCredential.user.uid);
    return userCredential.user;
  } catch (error) {
    console.error("Sign up error:", error);
    throw error;
  }
}

/**
 * Signs out the current user
 */
async function signOut() {
  try {
    await auth.signOut();
    console.log("User signed out");
  } catch (error) {
    console.error("Sign out error:", error);
    throw error;
  }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    savePlanToFirebase,
    loadPlanFromFirebase,
    getUserPlans,
    signIn,
    signUp,
    signOut,
    currentUser
  };
}