import Logo from "./Logo";
import Menu from "./Menu";
import ProfileNav from "./ProfileNav";

function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-40">

      <div className="max-w-7xl mx-auto px-6 py-4">

        <div className="flex flex-col lg:flex-row justify-between items-center gap-5">

          <Logo />

          <Menu />

          <ProfileNav />

        </div>

      </div>

    </nav>
  );
}

export default Navbar;