function getGradeAndComment(score) {
  if (score < 0 || score > 100 || isNaN(score)) {
    return { error: "Please enter a valid number between 0 and 100" };
  }

  let grade, comment;

  if (score >= 90) {
    grade = "A";
    comment = "Outstanding! Keep it up!";
  } else if (score >= 80) {
    grade = "B";
    comment = "Very good – room to reach A";
  } else if (score >= 70) {
    grade = "C";
    comment = "Good effort – aim higher next time";
  } else if (score >= 60) {
    grade = "D";
    comment = "Passing – but needs improvement";
  } else {
    grade = "F";
    comment = "You need to study more";
  }

  return { grade, comment };
}

// Taking input from the user via a popup box
const userInput = prompt("Enter the student's score (0-100):");
const numericScore = parseFloat(userInput);

const result = getGradeAndComment(numericScore);
console.log(result);

// Alert the result to the user
if (result.error) {
  alert(result.error);
} else {
  alert(`Grade: ${result.grade}\nComment: ${result.comment}`);
}
