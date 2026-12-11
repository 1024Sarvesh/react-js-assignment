function StudentInfo({ student }) {
    return (
        <div className="rounded-xl border p-5">
            <h2 className="text-xl font-bold">{student.name}</h2>
            <p>Age: {student.age}</p>
            <p>Course: {student.course}</p>
            <p>City: {student.city}</p>
        </div>
    );
}

export default StudentInfo;