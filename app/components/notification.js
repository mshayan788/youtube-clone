"use client";

import "./notification.css";
import Image from "next/image";

export default function Notification({
  isOpen,
  onClose,

  title = "Tank 500 phev user review",
  time = "1 hour ago",
}) {
  if (!isOpen) return null;

  return (
    <div className="notification-overlay" onClick={onClose}>
      <div
        className="notification-popup"
        role="dialog"
        aria-label="Notifications"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="notification-header">
          <h2>Notifications</h2>

<button
  className="notification-settings"
  type="button"
  aria-label="Notification settings"
>
  <Image
    src="/image/setting.png"
    alt="Settings"
    width={45}
    height={36}
    className="notification-settings-icon"
  />
</button>
        </div>

        <div className="notification-divider"></div>

        <div className="notification-body">
          <h3>Important</h3>

          <div className="notification-item">

  <div className="notification-avatar">
    <Image
      src="/image/pak.png"
      alt="Avatar"
      width={40}
      height={40}
      className="notification-avatar-img"
    />
  </div>


            <div className="notification-content">
              <p>{title}</p>
              <span>{time}</span>
            </div>


<div className="notification-thumbnail">
  <Image
    src="/image/tank.png"
    alt="Thumbnail"
    width={86}
    height={48}
    className="notification-thumbnail-img"
  />
</div>

            <button
              className="notification-more"
              type="button"
              aria-label="More options"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}