"use client";

import "./pagesubs.css"
import Link from "next/link";
import { useState } from "react";
import Sidebar from "../components/sidebar";

import Image from "next/image";

import Voice from "../components/voice";
import Notification from "../components/notification";
import Create from "../components/create";
import Account from "../components/account";
import { Bell } from "lucide-react";
import { usePathname } from "next/navigation";

import {
  ThumbsUp,
  MessageCircle,
  Share2,
  Plus,
  Play,
  MoreHorizontal,
  Volume2,
} from "lucide-react";



const img = (title, a, b, c) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${a}"/>
          <stop offset=".55" stop-color="${b}"/>
          <stop offset="1" stop-color="${c}"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" rx="22" fill="url(#g)"/>
      <circle cx="110" cy="92" r="64" fill="#fff" opacity=".16"/>
      <circle cx="534" cy="82" r="90" fill="#fff" opacity=".12"/>
      <rect x="56" y="218" width="528" height="72" rx="16" fill="#000" opacity=".36"/>
      <text x="82" y="263" fill="#fff" font-family="Arial" font-size="34" font-weight="800">${title}</text>
    </svg>
  `)}`;

const avatar =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
      <rect width="160" height="160" rx="80" fill="#7dc7d9"/>
      <circle cx="80" cy="60" r="30" fill="#f1c7a5"/>
      <path d="M36 148c8-38 34-55 44-55s36 17 44 55" fill="#d3354c"/>
      <path d="M48 59c6-28 24-42 47-30 17 9 23 25 19 45-15-18-39-14-66-15z" fill="#213043"/>
    </svg>
  `);

const historyVideos = [
  {
    title: "Building a clean dashboard layout in Next.js",
    channel: "Design Code Lab",
    views: "128K views",
    duration: "18:42",
    image: img("Dashboard UI", "#123047", "#335c67", "#111827"),
  },
  {
    title: "Village cooking: fresh naan and spicy karahi",
    channel: "Village Food Secrets",
    views: "2.6M views",
    duration: "14:31",
    image: img("Village Food", "#4b2e1e", "#9a6a3a", "#203522"),
  },
  {
    title: "Mafia Wars: Psycho Edition",
    channel: "Shahveer Jafry",
    views: "606K views",
    duration: "23:28",
    image: img("MAFIA", "#07131f", "#14364c", "#090909"),
  },
];

const playlists = [
  {
    title: "Frontend practice",
    count: "24 videos",
    image: img("Frontend", "#2c174d", "#14532d", "#111827"),
  },
  {
    title: "Watch again",
    count: "18 videos",
    image: img("Watch Again", "#0f172a", "#334155", "#111111"),
  },
  {
    title: "Food and travel",
    count: "31 videos",
    image: img("Food", "#422006", "#854d0e", "#1c1917"),
  },
  {
    title: "Music mixes",
    count: "12 videos",
    image: img("Mixes", "#312e81", "#be123c", "#111827"),
  },
];

const yourVideos = [
  {
    title: "My first responsive website design",
    views: "1.2K views",
    date: "2 weeks ago",
    duration: "9:10",
    image: img("Responsive Site", "#134e4a", "#0f766e", "#111827"),
  },
  {
    title: "How I organize a Next.js project",
    views: "843 views",
    date: "1 month ago",
    duration: "12:04",
    image: img("Next.js", "#030712", "#374151", "#111827"),
  },
  {
    title: "CSS grid layout tutorial",
    views: "3.8K views",
    date: "3 months ago",
    duration: "16:27",
    image: img("CSS Grid", "#1e1b4b", "#2563eb", "#0f172a"),
  },
  {
    title: "Dark theme UI clone speed build",
    views: "5.4K views",
    date: "4 months ago",
    duration: "21:45",
    image: img("Dark UI", "#18181b", "#52525b", "#09090b"),
  },
];

const watchLater = [
  {
    title: "JavaScript animations for modern UI",
    channel: "Motion School",
    duration: "11:59",
    image: img("Animations", "#422006", "#ca8a04", "#1f2937"),
  },
  {
    title: "React patterns every developer should know",
    channel: "Code Studio",
    duration: "28:07",
    image: img("React Patterns", "#082f49", "#0284c7", "#111827"),
  },
];

const likedVideos = [
  {
    title: "Perfect typography spacing for web apps",
    channel: "UI Review",
    duration: "8:33",
    image: img("Typography", "#3b0764", "#7e22ce", "#111827"),
  },
  {
    title: "Calm study music mix",
    channel: "Focus Room",
    duration: "1:02:11",
    image: img("Study Mix", "#064e3b", "#0891b2", "#111827"),
  },
];





function VideoCard({ video, compact = false }) {
  return (

    
    <article className={compact ? "video-card video-card-compact" : "video-card"}>
      <div className="video-thumb">
        <Image src={video.image} alt="" width={640} height={360} unoptimized />
        <span className="duration">{video.duration}</span>
      </div>

      <div className="video-copy">
        <h3>{video.title}</h3>
        {video.channel && <p>{video.channel}</p>}
        <p>
          {video.views}
          {video.date ? ` · ${video.date}` : ""}
        </p>
      </div>
    </article>
  );
}

function PlaylistCard({ playlist }) {
  return (
    <article className="playlist-card">
      <div className="playlist-thumb">
        <Image src={playlist.image} alt="" width={640} height={360} unoptimized />
        <div className="playlist-stack">
          <Icon type="playlists" />
          <span>{playlist.count}</span>
        </div>
      </div>

      <h3>{playlist.title}</h3>
      <p>View full playlist</p>
    </article>
  );
}

{/* sidebar things */}
  
const sidebarItems = [
  {
    label: "Home",
    icon: "home",
    href: "/",
  },
  {
    label: "Shorts",
    icon: "shorts",
    href: "/Shorts",
  },
  {
    label: "Subscriptions",
    icon: "subscriptions",
    href: "/Subs",
  },
  {
    label: "You",
    icon: "you",
    href: "/You",
  },
];
function Icon({ type }) {
  const commonProps = {
    viewBox: '0 0 24 24',
fill: "none",
    xmlns: 'http://www.w3.org/2000/svg',
    'aria-hidden': true,
    focusable: false,
  };

  const icons = {
home: (
  <>
   
{/* Filled house */} 

<path
  fill="currentColor"
  d="
    M12 3.2

       L3 10.5

    V10.9

    H5.2

    V19.3

    C5.2 19.7 5.5 20 5.9 20

    H9

    V13.2

    H15

    V20

    H18.1

    C18.5 20 18.8 19.7 18.8 19.3

    V11.3

       H20.8

    V10.5

   L12 3.2

    Z
  "
/>


  </>
),

shorts: (
  <>
   
       {/* Main Shorts shape */}
    <path
      className="shorts-body"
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

    {/* Play triangle */}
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
),subscriptions: (
      
<>
  {/* Video box */}
  <path
    className="upload-box"
   d="M3.5 8h17c.83 0 1.5.67 1.5 1.5v12c0 .83-.67 1.5-1.5 1.5H3.5c-.83 0-1.5-.67-1.5-1.5v-12c0-.83.67-1.5 1.5-1.5Z"
  />

  {/* Play button */}
  <path
    className="upload-play"
     d="
        M11 13.8
        L13.8 15
        L11 16.7
        Z
      "
      
  />

  {/* Top curve */}
<path
  className="upload-top"
  d="M5.5 4.3H19"
/>
</>
    ),
    you: (
      <>
<svg
  className="account-icon"
  viewBox="0 0 24 24"
  aria-hidden="true"
>
  {/* Outer circle */}
  <circle
    className="account-circle"
    cx="12"
    cy="12"
    r="10.75"
  />

  {/* Head */}
  <circle
    className="account-head"
    cx="12"
    cy="9.35"
    r="3.1"
  />

  {/* Body */}
  <path
    className="account-body"
    d="M6 20c.3-3 6-4.5 6-4.5s5.7 1.5 6 4.5"
  />
</svg>
      </>
    ),
  };

  const icon = icons[String(type).toLowerCase()] ?? icons.home;

  return (
    <span className="yt-icon" aria-hidden="true">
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
    </span>
  );
}
{/* sidebar things */}


export default function Home() {
   const [isSidebarOpen, setIsSidebarOpen] = useState(false);
const pathname = usePathname();
     const [isVoiceOpen, setIsVoiceOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  return (
      
  <>
     {/* Top navigation bar */}
      <div className="yt-topbar">
        <div className="yt-topbar-left">
<button
  className="yt-icon-button"
  onClick={() => setIsSidebarOpen(true)}
>
  <svg
    className="menu-svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="white"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <path d="M3 4h18  " />
    <path d="M3 10.5h18" />
    <path d="M3 17.5h18" />
  </svg>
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

        <form className="yt-search">
          <input type="search" placeholder="Search" />
          <button type="button">
            <span className="search-icon"></span>
          </button>
        </form>

        <div className="yt-actions">
          <button className="yt-round-action"
          onClick={() => setIsVoiceOpen(true)}
        >
            <span className="mic-icon"></span>
          </button>

          <button className="yt-create" type="button"
          onClick={() => setIsCreateOpen(true)}
          >
            <span className="create-plus"></span>
            <span>Create</span>
          </button>

<button
  type="button"
  className="yt-bell"
  onClick={() => setIsNotificationOpen(true)}
  aria-label="Notifications"
>
  <svg
    className="bell-icon"
    viewBox="0 0 24 24"
    aria-hidden="true"
    focusable="false"
  >
    <path
      d="M3.262 15.326A1 1 0 0 0 3 17h16a1 1 0 0 0 .74-1.673C19.41 15.956 17 12.499 18 8a6 7 0 1 0-12 0c0 4.499-3.2411 6.956-2.738 6.326Z"
      fill="none"
      stroke="currentColor"
     
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8.9 18.5a2.5 2.5 0 0 0 5 0"
      fill="none"
      stroke="currentColor"
      
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>

  <span className="notification-badge">9+</span>
</button>

          <button className="yt-avatar-button"
          onClick={() => setIsAccountOpen(true)}
          >
            <Image src={avatar} alt="User avatar" width={32} height={32} unoptimized />
          </button>
        </div>
      </div>
 

            {/* Top navigation bar */}




            {/* Sidebar  */}

<aside className="yt-sidebar">
  <nav>
    {sidebarItems.map((item) => (
      <Link
        key={item.label}
        href={item.href}
className={`home-sidebar-link ${
  pathname === item.href ? "active" : ""
}`}
      >
        <Icon type={item.icon} />
        <span>{item.label}</span>
      </Link>
    ))}
  </nav>
</aside>

      {/* Sidebar  */}

      <main className="subs-page">
        
      <div className="avalible">
        <p>Latest</p>
<Link href="/allsubs" className="subs-one">
  <p>All subscriptions</p>
</Link>
      </div>

{/* Grid */}

        <section className="subs-content-grid">
         
 <article className="card video-card featured">
            <div className="thumbnail lamb-thumb">
<Image
  src="/image/lamb.jpg"
  alt="Lamb cooking thumbnail"
  fill
  className="thumbnail-image"
/>             
              <span className="duration">14:21</span>
            </div>

            <div className="card-details">
              <div className="channel-logo">
  <Image
    src="/image/cook.jpg"
    alt="Channel Logo"
    width={36}
    height={36}
    className="channel-logo-image"
  />
</div>

              <div className="meta">
                <h2>
                 THE MOST DELICIOUS DUM ...
                </h2>
                <p>
                  Village Food Secrets 
                </p>
                <p>
                  <span className="play-small">▷</span> 2.6M views&nbsp; 1y ago
                </p>
              </div>

              <button className="more" type="button">
                •••
              </button>
            </div>
          </article>

           <article className="card video-card">
            <div className="thumbnail mafia-thumb">
<Image
  src="/image/mafia.jpg"
  alt="Lamb cooking thumbnail"
  fill
  className="thumbnail-image"
/>
              <div className="mafia-word">MAFIA</div>
              <span className="duration">23:28</span>
            </div>

            <div className="card-details">
             <div className="channel-logo">
  <Image
    src="/image/shver.jpg"
    alt="Channel Logo"
    width={36}
    height={36}
    className="channel-logo-image"
  />
</div>

              <div className="meta">
                <h2>Mafia Wars: Psycho Edition</h2>
                <p>
                  Shahveer Jafry 
                  
                </p>
               <p>
                <span className="play-small">▷</span> 606K views&nbsp;· 2d ago
                </p>
              </div>

              <button className="more" type="button">
                •••
              </button>
            </div>
          </article>

           <article className="card video-card featured">
            <div className="thumbnail lamb-thumb">
<Image
  src="/image/beast.jpg"
  alt="Lamb cooking thumbnail"
  fill
  className="thumbnail-image"
/>


              <span className="duration">21:09</span>
            </div>

            <div className="card-details">
             <div className="channel-logo">
  <Image
    src="/image/beastt.jpg"
    alt="Channel Logo"
    width={36}
    height={36}
    className="channel-logo-image"
  />
</div>

              <div className="meta">
                <h2>
                 How i lost 500,000 in Mr Beast video
                </h2>
                <p>
                  Mr beast 
                  
                </p>
                <p>
                <span className="play-small">▷</span> 23.2M&nbsp;· 1y ago
                </p>
                
              </div>

              <button className="more" type="button">
                •••
              </button>
            </div>
          </article>

{/* Grid */}
         
        </section>
      </main>


<Sidebar
  isOpen={isSidebarOpen}
  onClose={() => setIsSidebarOpen(false)}

/>


  <Voice
  isOpen={isVoiceOpen}
  onClose={() => setIsVoiceOpen(false)}
  />

  <Notification
  isOpen={isNotificationOpen}
  onClose={() => setIsNotificationOpen(false)}
  avatar={avatar}
  thumbnail={historyVideos[0].image}
  title={historyVideos[0].title}
  time="1 hour ago"
/>
<Create
  isOpen={isCreateOpen}
  onClose={() => setIsCreateOpen(false)}
/>
<Account
  isOpen={isAccountOpen}
  onClose={() => setIsAccountOpen(false)}
  avatar={avatar}
  userName="Shayan"
  email="shayan@example.com"
/>


    </>
  );
}