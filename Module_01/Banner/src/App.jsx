
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-800">

      <Navbar />

      <section
        id="home"
        className="bg-gradient-to-r from-blue-950 to-indigo-800 text-white px-6 py-28 text-center"
      >
        <div className="max-w-4xl mx-auto">

          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Welcome to Inflection ORG
          </h1>

          <p className="text-lg md:text-xl text-blue-100 mb-8">
            Empowering people, creating opportunities,
            and building a better future through innovation
            and development.
          </p>

          <a
            href="#about"
            className="inline-block bg-blue-500 hover:bg-blue-600 px-8 py-3 rounded-lg font-semibold transition"
          >
            Explore More
          </a>

        </div>
      </section>

      <section id="about" className="py-20 px-6">

        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            About Us
          </h2>

          <p className="text-slate-600 max-w-3xl mx-auto text-lg leading-8">
            Inflection ORG is dedicated to innovation,
            education, personal growth, and positive
            transformation. Our mission is to create
            opportunities and help people build a
            successful future.
          </p>

        </div>
      </section>

      <section
        id="services"
        className="bg-slate-100 py-20 px-6"
      >

        <div className="max-w-6xl mx-auto">

          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Our Services
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
              <h3 className="text-2xl font-bold text-blue-700 mb-4">
                Education
              </h3>

              <p className="text-slate-600 leading-7">
                Supporting learning, knowledge,
                and skill development.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
              <h3 className="text-2xl font-bold text-blue-700 mb-4">
                Innovation
              </h3>

              <p className="text-slate-600 leading-7">
                Creating innovative ideas and
                developing modern solutions.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
              <h3 className="text-2xl font-bold text-blue-700 mb-4">
                Development
              </h3>

              <p className="text-slate-600 leading-7">
                Building skills, opportunities,
                and a better future.
              </p>
            </div>

          </div>
        </div>
      </section>

      <section id="contact" className="py-20 px-6 text-center">

        <h2 className="text-3xl font-bold mb-5">
          Get In Touch
        </h2>

        <p className="text-slate-600 mb-8">
          Let's connect and build something meaningful together.
        </p>

        <a
          href="https://github.com/1024Sarvesh" target="_top"
          className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Contact Us
        </a>

      </section>

      <Footer />

    </div>
  );
}

export default App;
