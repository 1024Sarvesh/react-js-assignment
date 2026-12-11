function Profile1({ user }) {
  return (
    <div className="flex items-center gap-4 rounded-xl bg-white p-5 shadow">
      <img
        src={user.image}
        alt={user.name}
        className="h-20 w-20 rounded-full object-cover"
      />

      <div>
        <h2 className="text-xl font-bold">{user.name}</h2>
        <p className="text-gray-600">{user.email}</p>
        <p>Role: {user.role}</p>
        <p>City: {user.city}</p>
      </div>
    </div>
  );
}

export default Profile1;