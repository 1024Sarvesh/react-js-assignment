import Card from "../common/Card";
import Badge from "../common/Badge";

function StudentCard({ name, course, year }) {
  return (
    <Card>

      <div className="text-center">

        <div className="w-16 h-16 bg-blue-100 text-blue-900 rounded-full flex items-center justify-center mx-auto text-2xl font-bold">
          {name.charAt(0)}
        </div>

        <h3 className="text-xl font-bold mt-4">
          {name}
        </h3>

        <p className="text-gray-500 mt-2">
          Course: {course}
        </p>

        <p className="text-gray-500 mb-4">
          {year}
        </p>

        <Badge>Active Student</Badge>

      </div>

    </Card>
  );
}

export default StudentCard;