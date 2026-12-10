import Card from "../common/Card";
import Badge from "../common/Badge";
import Button from "../common/Button";

function CourseCard({ title, duration, fees }) {
  return (
    <Card>

      <div className="text-center">

        <div className="text-5xl mb-4">
          📚
        </div>

        <Badge>Popular Course</Badge>

        <h3 className="text-xl font-bold mt-4">
          {title}
        </h3>

        <p className="text-gray-500 mt-3">
          Duration: {duration}
        </p>

        <p className="font-bold text-blue-950 mt-2 mb-4">
          Fees: ₹{fees}
        </p>

        <Button variant="secondary">
          Enroll Now
        </Button>

      </div>

    </Card>
  );
}

export default CourseCard;