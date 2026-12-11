function CourseCard({ name, duration, fee, description }) {
  return (
    <div className="rounded-xl border bg-white p-5 shadow-md">
      <h2 className="text-xl font-bold text-blue-700">{name}</h2>

      <p className="mt-2 text-gray-600">{description}</p>

      <div className="mt-4 space-y-1">
        <p>Duration: {duration}</p>
        <p className="font-semibold text-green-600">
          Fee: ₹{fee}
        </p>
      </div>
    </div>
  );
}

export default CourseCard;