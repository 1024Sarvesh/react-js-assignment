import Button from "../common/Button";

function Contact() {

  function handleSubmit(e) {
    e.preventDefault();
    alert("Your message has been submitted!");
    e.target.reset();
  }

  return (
    <section id="contact" className="py-16 px-6 bg-gray-50">

      <div className="max-w-xl mx-auto">

        <h2 className="text-3xl font-bold text-center text-blue-950 mb-8">
          Contact Us
        </h2>

        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg p-8 rounded-xl space-y-5"
        >

          <input
            type="text"
            placeholder="Enter Your Name"
            required
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
          />

          <input
            type="email"
            placeholder="Enter Your Email"
            required
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
          />

          <textarea
            placeholder="Enter Your Message"
            rows="4"
            required
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
          />

          <Button type="submit">
            Send Message
          </Button>

        </form>

      </div>

    </section>
  );
}

export default Contact;