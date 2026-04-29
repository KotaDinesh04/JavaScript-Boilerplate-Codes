// =====================================
// PROBLEM STATEMENT
// =====================================
//
// You are given a user object (API-like).
// Some nested fields may be missing.
//
// Safely get the company name:
//
// user → company → details → name
//
// If any level is missing, do NOT throw error.
// Use optional chaining.
//
// =====================================


// =====================================
// DATA SETUP (DO NOT TOUCH)
// =====================================

const user = {
    id: 1,
    name: "Leanne",
    company: {
        details: {
            name: "Tech Corp",
            location: "Hyderabad"
        }
    }
};

// Try also:
// const user = { id: 1 };


// =====================================
// LOGIC (WRITE HERE)
// =====================================

let result;

// safely access company name


// =====================================
// OUTPUT
// =====================================

console.log("Result:", result);