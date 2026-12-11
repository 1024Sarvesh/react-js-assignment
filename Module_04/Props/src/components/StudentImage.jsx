function StudentImage({ imageUrl, name }) {
    return (
        <div className="rounded-xl p-4">
            <img
                src={imageUrl}
                alt={name}
                className="h-40 w-40 rounded-lg object-cover"
            />
            <h2 className="mt-2 font-semibold">{name}</h2>
        </div>
    );
}

export default StudentImage;