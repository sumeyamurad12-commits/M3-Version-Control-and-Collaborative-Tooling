// --- 1. ALL IMPORTS GO AT THE VERY TOP (NO DUPLICATES) ---
import { Temporal } from "@js-temporal/polyfill"; 
import { Student, isStudent, parseStudent } from "./models/student.model"; 

// ========================================================
// EXERCISE 2: TESTING CONSTRAINTS
// ========================================================

const student: Student = { 
    id: "STU-001", 
    name: "Hana Tadesse", 
    enrollmentDate: Temporal.Now.instant(), 
}; 

// Deliberate error 1: Overwriting a readonly property
student.id = "STU-999"; 

// Deliberate error 2: Unsafe access on an optional property
console.log(student.gpa.toFixed(2)); 

// Safe access line
console.log(student.gpa?.toFixed(2) ?? "Not yet graded");


// ========================================================
// EXERCISE 3: SAFE API PARSING (TYPE GUARDS)
// ========================================================

function processStudent(raw: unknown) { 
    if (isStudent(raw)) { 
        const gpaDisplay = raw.gpa?.toFixed(2) ?? "Not yet graded"; 
        console.log(`Student ${raw.name} GPA: ${gpaDisplay}`); 
    } else { 
        console.error("Invalid student data received"); 
    } 
} 

// Test calls
processStudent({ id: "STU-001", name: "Hana", gpa: 3.78 }); 
processStudent(42);

// ========================================================
// EXERCISE 3 PART B: THROWING ON INVALID DATA
// ========================================================

// Test Case 1: This should parse completely fine and log the object
console.log(parseStudent({ id: "STU-001", name: "Hana" })); 

// Test Case 2: This will pass a number instead of a string for id and trigger the TypeError
parseStudent({ id: 42, name: "Test" });