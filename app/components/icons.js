"use client";

export function Icon({ type, active }) {
const commonProps = {
viewBox: "0 0 24 24",
fill: "none",
xmlns: "http://www.w3.org/2000/svg",
"aria-hidden": true,
focusable: false,
};

  const icons = {
home: (
<>
{/* SAME HOME ICON AS page.js */}
<path fill="currentColor" d=" M12 3.2 L3 10.5 V10.9 H5.2 V19.3 C5.2 19.7 5.5 20 5.9 20 H9 V13.2 H15 V20 H18.1 C18.5 20 18.8 19.7 18.8 19.3 V11.3 H20.8 V10.5 L12 3.2 Z " />
</>
),

shorts: (
  <>
    {/* SAME SHORTS ICON */}
    <path
      className="shorts-body"
      fill={active ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.5"
      d="
        M17.7 10.1
        L15.8 9.1
        L17.7 8.1
        C19.6 7.1 20.3 4.7 19.2 2.9
        C18.1 1.1 15.7 0.5 13.8 1.5
        L4.3 6.6
        C2.7 7.4 1.8 9 1.9 10.7
        C2 12.4 3 13.7 4.6 14.5
        L6.5 15.5
        L4.6 16.5
        C2.7 17.5 2.1 19.9 3.2 21.7
        C4.3 23.5 6.7 24.1 8.6 23.1
        L18.1 18.1
        C19.7 17.3 20.6 15.7 20.5 14
        C20.4 12.3 19.3 10.9 17.7 10.1
        Z
      "
    />

    <path
      className="shorts-play"
      d="
        M10 9.8
        L13.8 12
        L10 15.2
        Z
      "
      fill="none"
      stroke="currentColor"
      strokeWidth="0.5"
      strokeLinejoin="round"
    />
  </>
),

subscriptions: (
  <>
    {/* SAME SUBSCRIPTIONS ICON */}
    <path
      className="upload-box"
      fill={active ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.5"
      d="
        M4.5 8
        H20.5
        C21.33 8 22 8.67 22 9.5
        V21.5
        C22 22.33 21.33 23 20.5 23
        H3.5
        C2.67 23 2 22.33 2 21.5
        V9.5
        C2 8.67 2.67 8 3.5 8
        Z
      "
    />

    <path
      className="upload-play"
      d="
        M11 13.8
        L13.8 15
        L11 16.7
        Z
      "
      fill="currentColor"
    />
  </>
),

you: (
  <>
    {/* SAME YOU ICON */}
    <circle
      className="account-circle"
      cx="12"
      cy="12"
      r="10.75"
      fill={active ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.5"
    />

    <circle
      cx="12"
      cy="9"
      r="3"
      fill={active ? "white" : "currentColor"}
    />

    <path
      d="
        M6.5 19
        C7.3 15.8 9.2 14.2 12 14.2
        C14.8 14.2 16.7 15.8 17.5 19
      "
      fill={active ? "white" : "currentColor"}
    />
  </>
),

};
const icon = icons[String(type).toLowerCase()] ?? icons.home;

return (
<svg
{...commonProps}
width={
type === "home"
? 27
: type === "shorts"
? 22
: type === "subscriptions"
? 25
: type === "you"
? 25
: 24
}
height={
type === "home"
? 30
: type === "shorts"
? 24
: type === "subscriptions"
? 27
: type === "you"
? 25
: 24
}
>
{icon}
</svg>
);
}
