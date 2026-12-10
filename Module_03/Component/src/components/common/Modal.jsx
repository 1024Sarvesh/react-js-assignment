function Modal({ isOpen, onClose, children }) {

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">

      <div className="bg-white w-full max-w-md p-8 rounded-xl shadow-xl relative">

        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-2xl text-gray-500 hover:text-red-500"
        >
          ×
        </button>

        {children}

      </div>

    </div>
  );
}

export default Modal;