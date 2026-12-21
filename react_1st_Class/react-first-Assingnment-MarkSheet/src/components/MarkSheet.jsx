function MarkSheet(props) {
  const { name, totalMarks, obtMarks, percentage, grade } = props;
  console.log(name);
  return (
    <div className="marksheet">
      <div className="marksheet-header">
        <h1>STUDENT MARKSHEET</h1>
        <p>Academic Result Report</p>
      </div>

      <div className="student-info">
        <h2>Student Details</h2>
        <div className="wrapper">
          <h3>Student Name:</h3>
          <strong>{name}</strong>
        </div>
      </div>

      <div className="marks-details">
        <div className="marks-row">
          <span>Total Marks</span>
          <strong>{totalMarks}</strong>
        </div>

        <div className="marks-row">
          <span>Obtained Marks</span>
          <strong>{obtMarks}</strong>
        </div>

        <div className="marks-row">
          <span>Percentage</span>
          <strong>{percentage}%</strong>
        </div>

        <div className="grade-box">
          <span>Final Grade</span>
          <h2>{grade}</h2>
        </div>
      </div>

      <div className="marksheet-footer">
        <p>Result Generated Successfully</p>
      </div>
    </div>
  );
}

export default MarkSheet;
