import Button from "../common/Button";

function ProfileNav() {
  return (
    <div className="flex gap-2">

      <Button variant="outline">
        Login
      </Button>

      <Button variant="primary">
        Register
      </Button>

    </div>
  );
}

export default ProfileNav;