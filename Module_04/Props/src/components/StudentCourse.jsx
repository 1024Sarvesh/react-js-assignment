function StudentCourse(props) {
  return (
    <div className="rounded-lg bg-green-50 p-4">
      <h2>Course: {props.course}</h2>
    </div>
  );
}

export default StudentCourse;