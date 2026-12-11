function StudentStats({ attendance, assignments, marks }) {
  const stats = [
    { label: "Attendance", value: `${attendance}%` },
    { label: "Assignments", value: assignments },
    { label: "Marks", value: `${marks}/100` },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {stats.map((stat) => (
        <div key={stat.label} className="rounded-xl bg-white p-5 shadow">
          <p className="text-sm text-gray-500">{stat.label}</p>
          <h2 className="mt-2 text-2xl font-bold">{stat.value}</h2>
        </div>
      ))}
    </div>
  );
}

export default StudentStats;