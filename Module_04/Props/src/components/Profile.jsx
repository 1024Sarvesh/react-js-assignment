function Profile({ name, email, image }) {
  return (
    <div className="flex items-center gap-4 rounded-xl bg-white p-5 shadow">
      <img
        src={image}
        alt={name}
        className="h-16 w-16 rounded-full object-cover"
      />

      <div>
        <h2 className="text-lg font-bold">{name}</h2>
        <p className="text-gray-600">{email}</p>
      </div>
    </div>
  );
}

export default Profile;