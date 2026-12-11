function StudentSkills({ skills }) {
    return (
        <div className="rounded-xl bg-white p-5 shadow">
            <h2 className="mb-3 text-lg font-bold">My Skills</h2>

            <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                    <span
                        key={skill}
                        className="rounded-full bg-green-100 px-3 py-1 text-green-700"
                    >
                        {skill}
                    </span>
                ))}
            </div>
        </div>
    );
}

export default StudentSkills;