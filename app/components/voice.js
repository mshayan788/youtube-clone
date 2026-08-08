import "./voice.css";

export default function Voice({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="overlay" onClick={onClose}>
    <div
        className="dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Voice search"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="closeButton"
          type="button"
          aria-label="Close voice search"
          onClick={onClose}
        >
          ✕
        </button>

        <h2 className="title">Listening...</h2>

        <div className="microphoneWrap">
          <button
            className="microphoneButton"
            type="button"
            aria-label="Microphone"
          >
            <span className="microphoneIcon"></span>
          </button>
        </div>
      </div>
    </div>
  );
}