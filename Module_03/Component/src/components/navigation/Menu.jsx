function Menu() {
  return (
    <ul className="flex flex-wrap items-center gap-5 text-gray-700 font-medium">

      <li>
        <a href="#home" className="hover:text-orange-500">
          Home
        </a>
      </li>

      <li>
        <a href="#about" className="hover:text-orange-500">
          About
        </a>
      </li>

      <li>
        <a href="#courses" className="hover:text-orange-500">
          Courses
        </a>
      </li>

      <li>
        <a href="#students" className="hover:text-orange-500">
          Students
        </a>
      </li>

      <li>
        <a href="#contact" className="hover:text-orange-500">
          Contact
        </a>
      </li>

    </ul>
  );
}

export default Menu;