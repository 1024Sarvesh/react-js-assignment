function StudentHeader({ student }) {
    return (
        <div className="rounded-xl bg-blue-600 p-6 text-white">
            <h1 className="text-2xl font-bold">
                Welcome, {student.name}!
            </h1>
            <p>{student.course} Student</p>
        </div>
    );
}

export default StudentHeader;