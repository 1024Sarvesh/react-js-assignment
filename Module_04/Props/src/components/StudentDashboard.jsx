import StudentHeader from "./StudentHeader";
import StudentStats from "./StudentStats";
import StudentSkills from "./StudentSkills";

function StudentDashboard() {
  const student = {
    name: "Rahul Sharma",
    course: "BCA",
    attendance: 92,
    assignments: 8,
    marks: 85,
    skills: ["HTML", "CSS", "JavaScript", "React"],
  };

  return (
    <div className="min-h-screen space-y-6 bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-gray-800">
        Student Dashboard
      </h1>

      <StudentHeader student={student} />

      <StudentStats
        attendance={student.attendance}
        assignments={student.assignments}
        marks={student.marks}
      />

      <StudentSkills skills={student.skills} />
    </div>
  );
}

export default StudentDashboard;