
function Navbar() {
  return (
    <nav className="bg-slate-950 text-white px-6 md:px-16 py-5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">

        <h1 className="text-2xl font-bold text-blue-400">
          Inflection ORG
        </h1>

        <ul className="flex flex-wrap justify-center gap-6 text-sm md:text-base">
          <li><a href="#home" className="hover:text-blue-400">Home</a></li>
          <li><a href="#about" className="hover:text-blue-400">About</a></li>
          <li><a href="#services" className="hover:text-blue-400">Services</a></li>
          <li><a href="#contact" className="hover:text-blue-400">Contact</a></li>
        </ul>

        <a
          href="#contact"
          className="bg-blue-600 px-5 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Get Started
        </a>

      </div>
    </nav>
  );
}

export default Navbar;
