// grade.js - grade for a score from 0 to 100

const score = 87;
let grade;

if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61) {
  grade = "D";
} else if (score >= 51) {
  grade = "E";
} else {
  grade = "F";
}

const status = score >= 51 ? "passed" : "not passed";

let message;
switch (grade) {
  case "A":
    message = "Excellent work!";
    break;
  case "B":
    message = "Great job!";
    break;
  case "C":
    message = "Good effort.";
    break;
  case "D":
    message = "keep practicing.";
    break;
  case "E":
    message = "Barely passed.";
    break;
  default:
    message = "Needs more study.";
    break;
}

console.log(`Score: ${score}`);

console.log(`Grade: ${grade}`);

console.log(`Status: ${status}`);

console.log(`Message: ${message}`);