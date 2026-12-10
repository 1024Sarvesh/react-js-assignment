import Card from "../common/Card";
import Badge from "../common/Badge";

function Welcome() {
  return (
    <Card>
      <h2 className="text-2xl font-bold">
        Welcome, Rahul!
      </h2>

      <p className="text-gray-500 mt-2">
        Welcome to your student dashboard.
      </p>
    </Card>
  );
}

function Statistics() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

      <Card>
        <h3 className="text-gray-500">Total Students</h3>
        <h1 className="text-3xl font-bold text-blue-900 mt-3">
          500
        </h1>
        <Badge>Active</Badge>
      </Card>

      <Card>
        <h3 className="text-gray-500">Total Courses</h3>
        <h1 className="text-3xl font-bold text-blue-900 mt-3">
          20
        </h1>
        <Badge>Available</Badge>
      </Card>

      <Card>
        <h3 className="text-gray-500">Total Teachers</h3>
        <h1 className="text-3xl font-bold text-blue-900 mt-3">
          30
        </h1>
        <Badge>Verified</Badge>
      </Card>

    </div>
  );
}

function Notifications() {
  return (
    <Card>
      <h3 className="text-xl font-bold mb-3">
        Notifications
      </h3>

      <p className="text-gray-600">
        You have 3 new notifications.
      </p>
    </Card>
  );
}

function Dashboard() {
  return (
    <div id="dashboard" className="space-y-6">

      <Welcome />

      <Statistics />

      <Notifications />

    </div>
  );
}

export default Dashboard;