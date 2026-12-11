function Welcome({ name = "Guest", course = "Not Selected" }) {
    return (
        <div className="rounded-lg bg-purple-50 p-5">
            <h2 className="text-xl font-bold">Welcome, {name}!</h2>
            <p>Course: {course}</p>
        </div>
    );
}

export default Welcome;