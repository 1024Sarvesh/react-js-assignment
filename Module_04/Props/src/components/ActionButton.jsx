function ActionButton({ action }) {
  return (
    <button
      onClick={action}
      className="rounded-lg bg-indigo-600 px-5 py-2 text-white"
    >
      Perform Action
    </button>
  );
}

export default ActionButton;