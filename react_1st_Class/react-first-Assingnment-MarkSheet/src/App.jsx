import "./App.css";
import MarkSheet from "./components/MarkSheet";
function App() {
  let studentName = "Ali";
  let totalMarks = 400;
  let obtMarks = 390;
  let percentage = Math.floor((obtMarks * 100) / totalMarks);
  let grade = "";
  if (percentage >= 95) {
    grade = "A1+";
  } else if (percentage >= 80) {
    grade = "A+";
  } else if (percentage >= 70) {
    grade = "A";
  } else if (percentage >= 60) {
    grade = "B";
  } else if (percentage >= 50) {
    grade = "C";
  } else if (percentage >= 45) {
    grade = "D";
  } else if (percentage >= 40) {
    grade = "E";
  } else {
    grade = "F";
  }

  return (
    <MarkSheet
      name={studentName}
      totalMarks={totalMarks}
      obtMarks={obtMarks}
      percentage={percentage}
      grade={grade}
    />
  );
}

export default App;
