import Card from "../common/Card";

function About() {
  return (
    <section id="about" className="py-16 px-6 bg-gray-50">

      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl font-bold text-center text-blue-950 mb-6">
          About Our Institute
        </h2>

        <p className="text-gray-600 text-center max-w-3xl mx-auto mb-10 leading-7">
          BrightPath Institute provides quality education,
          practical knowledge and professional skills
          to help students build successful careers.
        </p>

        <div className="grid md:grid-cols-3 gap-6">

          <Card>
            <h3 className="text-xl font-bold mb-3">
              Quality Education
            </h3>
            <p className="text-gray-600">
              We provide high-quality education.
            </p>
          </Card>

          <Card>
            <h3 className="text-xl font-bold mb-3">
              Expert Teachers
            </h3>
            <p className="text-gray-600">
              Learn from experienced professionals.
            </p>
          </Card>

          <Card>
            <h3 className="text-xl font-bold mb-3">
              Career Support
            </h3>
            <p className="text-gray-600">
              We help students achieve career goals.
            </p>
          </Card>

        </div>

      </div>

    </section>
  );
}

export default About;