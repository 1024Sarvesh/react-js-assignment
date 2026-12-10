import Card from "../common/Card";
import Badge from "../common/Badge";

function PersonalInfo() {
  return (
    <div>
      <h3 className="font-bold text-lg mb-3">
        Personal Information
      </h3>

      <p>Name: Sarvesh Kumar</p>
      <p>Age: 19</p>
      <p>Email: sarvesh123@gmail.com</p>
    </div>
  );
}

function Education() {
  return (
    <div>
      <h3 className="font-bold text-lg mb-3">
        Education
      </h3>

      <p>Course: BCA</p>
      <p>College: BHU</p>
      <p>Year: 2nd Year</p>
    </div>
  );
}

function Skills() {
  return (
    <div>
      <h3 className="font-bold text-lg mb-3">
        Skills
      </h3>

      <div className="flex flex-wrap gap-2">
        <Badge>HTML</Badge>
        <Badge>CSS</Badge>
        <Badge>JavaScript</Badge>
        <Badge>React</Badge>
      </div>
    </div>
  );
}

function Profile() {
  return (
    <section id="profile" className="py-10">

      <Card>

        <h2 className="text-2xl font-bold text-blue-950 mb-6">
          Student Profile
        </h2>

        <div className="space-y-7">

          <PersonalInfo />

          <hr />

          <Education />

          <hr />

          <Skills />

        </div>

      </Card>

    </section>
  );
}

export default Profile;