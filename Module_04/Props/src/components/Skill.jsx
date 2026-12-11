function Skills({ skills }) {
  return (
    <div className="rounded-xl bg-white p-5 shadow">
      <h2 className="mb-3 font-bold">Student Skills</h2>

      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="rounded-full bg-blue-100 px-3 py-1 text-blue-700"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default Skills;