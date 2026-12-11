function StudentTable({ students }) {
    return (
        <div className="overflow-x-auto rounded-xl bg-white shadow">
            <table className="w-full text-left">
                <thead className="bg-blue-600 text-white">
                    <tr>
                        <th className="p-3">ID</th>
                        <th className="p-3">Name</th>
                        <th className="p-3">Age</th>
                        <th className="p-3">Course</th>
                    </tr>
                </thead>

                <tbody>
                    {students.map((student) => (
                        <tr key={student.id} className="border-b">
                            <td className="p-3">{student.id}</td>
                            <td className="p-3">{student.name}</td>
                            <td className="p-3">{student.age}</td>
                            <td className="p-3">{student.course}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default StudentTable;