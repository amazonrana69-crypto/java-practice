var totalMarks = 450;
console.log("Total Marks = " + totalMarks);

var lessonMarks1 = prompt("Enter marks of subject 1:");
var lessonMarks2 = prompt("Enter marks of subject 2:");
var lessonMarks3 = prompt("Enter marks of subject 3:");

var sum =
  parseInt(lessonMarks1, 10) +
  parseInt(lessonMarks2, 10) +
  parseInt(lessonMarks3, 10);

console.log("Your given marks are = " + sum);

// Calculate percentage
var percentage = (sum / totalMarks) * 100;
console.log("Your percentage = " + percentage.toFixed(2) + "%");

if (sum > totalMarks) {
  console.log("Error: given marks exceed total marks");
} else if (percentage >= 90) {
  console.log("Grade: A+ (" + percentage.toFixed(2) + "%)");
} else if (percentage >= 60) {
  console.log("Grade: B+ (" + percentage.toFixed(2) + "%)");
} else if (percentage >= 33.33) {
  console.log("Grade: Pass (" + percentage.toFixed(2) + "%)");
} else {
  console.log("Grade: Fail (" + percentage.toFixed(2) + "%)");
}