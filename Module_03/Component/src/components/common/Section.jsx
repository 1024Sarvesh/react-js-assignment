function Section({ title, subtitle, children, id }) {
  return (
    <section id={id} className="py-16 px-6 md:px-12">

      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-10">

          <h2 className="text-3xl md:text-4xl font-bold text-blue-950">
            {title}
          </h2>

          <p className="text-gray-500 mt-3">
            {subtitle}
          </p>

        </div>

        {children}

      </div>

    </section>
  );
}

export default Section;