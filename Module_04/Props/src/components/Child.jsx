function Child({ onMessage }) {
    return (
        <button
            onClick={onMessage}
            className="rounded-lg bg-green-600 px-5 py-2 text-white"
        >
            Send Message
        </button>
    );
}

export default Child;