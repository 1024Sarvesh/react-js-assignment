function StudentCard(props) {
  return (
    <div className="rounded-lg bg-white p-4 shadow">
      <h2 className="text-xl font-bold">
        Student Name: {props.name}
      </h2>
    </div>
  );
}

export default StudentCard;