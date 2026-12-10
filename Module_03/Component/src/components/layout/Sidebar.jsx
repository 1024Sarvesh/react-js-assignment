function Sidebar() {
  return (
    <aside className="bg-blue-950 text-white p-6 md:min-h-full">

      <h2 className="text-xl font-bold mb-6">
        Student Dashboard
      </h2>

      <ul className="space-y-4">

        <li>
          <a href="#dashboard" className="hover:text-orange-400">
            Dashboard
          </a>
        </li>

        <li>
          <a href="#profile" className="hover:text-orange-400">
            Profile
          </a>
        </li>

        <li>
          <a href="#courses" className="hover:text-orange-400">
            Courses
          </a>
        </li>

        <li>
          <a href="#contact" className="hover:text-orange-400">
            Contact
          </a>
        </li>

      </ul>

    </aside>
  );
}

export default Sidebar;