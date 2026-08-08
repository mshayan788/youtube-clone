"use client";

import "./account.css";
import Image from "next/image";

const menuItems = [
  
  ["Google Account", "googlee"],
  ["Switch account", "switch"],
  ["Sign out", "signoutt"],
  ["YouTube Studio", "studioo"],
  ["Purchases and memberships", "purchases"],
  ["Your data in YouTube", "data"],
  ["Appearance: Device theme", "theme"],
  ["Language: English", "eng"],
  ["Restricted Mode: Off", "mode"],
  ["Location: Pakistan", "location"],
  ["Keyboard shortcuts", "keyboard"],
  ["Settings", "settin"],
  ["Help", "help"],
  ["Send feedback", "feedback"],
];

export default function AccountMenu({
  isOpen,
  onClose,
  avatar,
  userName = "User Name",
  email = "user@gmail.com",
}) {
  if (!isOpen) return null;

  return (
    <div className="account-overlay" onClick={onClose}>
      <div
        className="account-popup"
        role="menu"
        aria-label="Account menu"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="account-profile">
          <div className="account-avatar">
            {avatar ? <img src={avatar} alt="" /> : <span></span>}
          </div>

          <div className="account-profile-text">
            <h3>{userName}</h3>
            <p>{email}</p>
            <a href="#">Manage your Google Account</a>
          </div>
        </div>

        <div className="account-divider"></div>

        <div className="account-menu-list">
          {menuItems.map(([label, icon], index) => (
            <div key={label}>
{(index === 3 || index === 5 || index === 11 || index === 12) && (
  <div className="account-divider"></div>
)}
              <button className="account-menu-item" type="button" role="menuitem">
 <Image
  src={`/image/${icon}.png`}
  alt=""
  width={34}
  height={33}
  className="account-menu-icon"
/>
                <span className="account-item-label">{label}</span>

                {[
                  "Switch account",
                  "Appearance: Device theme",
                  "Language: English",
                  "Restricted Mode: Off",
                  "Location: Pakistan",
                ].includes(label) && <span className="account-arrow">›</span>}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}