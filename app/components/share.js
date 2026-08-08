"use client";

import "./share.css";

const shareOptions = [
  ["Copy link", "copy"],
  ["WhatsApp", "whatsapp"],
  ["Facebook", "facebook"],
  ["X", "x"],
  ["Telegram", "telegram"],
  ["Messenger", "messenger"],
  ["Gmail", "gmail"],
  ["Reddit", "reddit"],
];

function ShareIcon({ type }) {
  return <span className={`share-icon share-icon-${type}`} aria-hidden="true"></span>;
}

export default function Share({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="share-backdrop" onClick={onClose}>
      <div
        className="share-popup"
        role="dialog"
        aria-modal="true"
        aria-label="Share"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="share-header">
          <h2>Share</h2>

          <button
            className="share-close"
            type="button"
            aria-label="Close share popup"
            onClick={onClose}
          >
            ×
          </button>
        </header>

        <div className="share-options">
          {shareOptions.map(([label, type]) => (
            <button className="share-option" type="button" key={label}>
              <ShareIcon type={type} />
              <span>{label}</span>
            </button>
          ))}
        </div>

        <div className="share-link-row">
          <input
            type="text"
            value="https://youtube.com/shorts/demo123"
            disabled
            readOnly
          />
          <button type="button">Copy</button>
        </div>
      </div>
    </div>
  );
}