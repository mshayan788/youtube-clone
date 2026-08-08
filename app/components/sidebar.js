"use client";

import "./sidebar.css";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "./icons";

const mainItems = [
  { label: "Home", icon: "home", link: "/" },
  { label: "Shorts", icon: "shorts", link: "/Shorts" },
];
const youItems = [
  {
    label: "Your channel",
    image: "/image/yourchannel.png",
    link: "/You",
  },
  {
    label: "History",
    image: "/image/history.png",
    link: "/You",
  },
  {
    label: "Playlists",
    image: "/image/playlist.png",
    link: "/You",
  },
  {
    label: "Watch Later",
    image: "/image/watch.png",
    link: "/You",
  },
  {
    label: "Liked Videos",
    image: "/image/likevid.png",
    link: "/You ",
  },
  {
    label: "Your Videos",
    image: "/image/your.png",
    link: "/You ",
  },
  {
    label: "Downloads",
    image: "/image/down.png",
    link: "/You ",
  },
];
const exploreItems = [
  {
    label: "Music",
    image: "/image/music.png",
    link: "/Music",
  },
  {
    label: "Gaming",
    image: "/image/gaming.png",
    link: "/Gaming",
  },
  {
    label: "News",
    image: "/image/news.png",
    link: "/News",
  },
  {
    label: "Sports",
    image: "/image/sports.png",
    link: "/Sports",
  },
  {
    label: "Playables",
    image: "/image/playyy.png",
    link: "/Learning",
  },
  {
    label: "Memberships",
    image: "/image/membare.png",
    link: "/Fashion",
  },
];
const supportItems = [
   {
    label: "Report history",
    image: "/image/reportt.png",
    link: "/mrbeast",
  },

];

const subscriptionItems = [
  {
    label: "MrBeast",
    image: "/image/beastt.jpg",
    link: "/allsubs",
  },
  {
    label: "Village Food Secrets",
    image: "/image/cook.jpg",
    link: "/allsubs",
  },
  {
    label: "Shahveer jafry",
    image: "/image/shver.jpg",
    link: "/allsubs",
  },
];
const moreItems = [
  {
    label: "Youtube Premium",
    image: "/image/premium.png",
    link: "/mrbeast",
  },
  {
    label: "Youtube Music",
    image: "/image/musicc.png",
    link: "/tseries",
  },
  {
    label: "Youtube Kids",
    image: "/image/kids.png",
    link: "/pewdiepie",
  },
];

export function SidebarIcon({ type })  {
  return <span className={`sidebar-icon sidebar-icon-${type}`} aria-hidden="true"></span>;
}

function SidebarLink({ label, icon, image, link, active }) {
  return (
    <Link
      href={link}
      className={active ? "ssidebar-link active" : "ssidebar-link"}
    >
{image ? (
  <Image
    src={image}
    alt={label}
    width={24}
    height={24}
    className="channel-logo"
  />
) : icon === "shorts" ? (
  <Icon type="shorts" active={false} />
) : (
  <SidebarIcon type={icon} />
)}
      <span>{label}</span>
    </Link>
  );
}

function SidebarSection({ title, items }) {
  return (
    <div className="sidebar-section">
      {title && (
<h3 className="sidebar-title">
  <span>{title}</span>
  <span className="sidebar-arrow">›</span>
</h3>
      )}

      {items.map((item) => (
<SidebarLink
  key={item.label}
  label={item.label}
  icon={item.icon}
  image={item.image}
  link={item.link}
/>
      ))}
    </div>
  );
}

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      <div
        className={isOpen ? "sidebar-backdrop open" : "sidebar-backdrop"}
        onClick={onClose}
      ></div>

      <aside className={isOpen ? "youtube-sidebar open" : "youtube-sidebar"}>
        <div className="sidebar-top">
          <button
            className="sidebar-menu-button"
            type="button"
            aria-label="Close sidebar"
            onClick={onClose}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

<a className="yt-logo" href="#">
  <Image
    src="/image/youtube-logo.png"
    alt="YouTube"
    width={120}
    height={32}
  />
</a>
        </div>

<nav className="sidebar-nav" aria-label="YouTube sidebar">
  <SidebarSection items={mainItems} />
 <SidebarSection title="Subscriptions" items={subscriptionItems} />
  <SidebarSection title="You" items={youItems} />
  <SidebarSection title="Explore" items={exploreItems} />
  <SidebarSection title="More from YouTube" items={moreItems} />
  <SidebarSection items={supportItems} />

  <footer className="sidebar-footer">
    <div>
      <a href="#">About</a>
      <a href="#">Press</a>
      <a href="#">Copyright</a>
      <a href="#">Contact us</a>
      <a href="#">Creators</a>
      <a href="#">Advertise</a>
      <a href="#">Developers</a>
    </div>

    <div>
      <a href="#">Terms</a>
      <a href="#">Privacy</a>
      <a href="#">Policy & Safety</a>
      <a href="#">How YouTube works</a>
      <a href="#">Test new features</a>
    </div>

    <p>© 2026 Google LLC</p>
  </footer>
</nav>
      </aside>
    </>
  );
}