"use client";

import "./create.css";
import Image from "next/image";

export default function CreatePopup({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="create-overlay" onClick={onClose}>
      <div
        className="create-popup"
        role="menu"
        aria-label="Create menu"
        onClick={(event) => event.stopPropagation()}
      >
<button className="create-menu-item" type="button" role="menuitem">
  <Image
    src="/image/golive.png"
    alt="Go live"
    width={170}
    height={120}
    className="create-menu-icon"
  />
  
</button>
      </div>
    </div>
  );
}