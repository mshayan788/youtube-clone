"use client";

import { useState } from "react";

import "./pageshorts.css";

import Image from "next/image";
import Link from "next/link";
import Comment from "../components/comments";
import Share from "../components/share";

import HomeSidebar from "../components/homesidebar";
import { usePathname } from "next/navigation";
import Voice from "../components/voice";
import Notification from "../components/notification";
import Create from "../components/create";
import Account from "../components/account";
import Sidebar from "../components/sidebar";



import {
  ThumbsUp,
  MessageCircle,
  Share2,
  Plus,

 
 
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

  const [isCommentOpen, setIsCommentOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
const pathname = usePathname();
  const [isVoiceOpen, setIsVoiceOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  

  return (
      
  <>
  <HomeSidebar />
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
           




{/* Sidebar */} <aside className="yt-sidebar"> <nav> {sidebarItems.map((item) => ( <Link key={item.label} href={item.href} className={`home-sidebar-link ${ pathname === item.href ? "active" : "" }`} > <Icon type={item.icon} active={pathname === item.href} /> <span>{item.label}</span> </Link> ))} </nav> </aside> {/* Sidebar */}


    <div className="shorts-page">


      {/* Info  */}
              <div className="video-info">

          <div className="channel-row">
<div className="profile">
             <Image
    src="/image/shortsone.jpg"
    alt="shorts Logo"
    width={1}
    height={3}
    className="shorts-logo-image"
  />
</div>

            <h3>@SunnahEdit </h3>

            <button className="subscribe-btn">
              Subscribe
            </button>

          </div>

          <p className="caption">
            PASSIVE INCOME IDEAS....
          </p>
        </div>
        
         {/* Info  */}


 {/* arrows */}
         <div className="shorts-nav">
  <button className="shorts-nav-btn">
    <span className="arrow arrow-up"></span>
  </button>

  <button className="shorts-nav-btn">
    <span className="arrow arrow-down"></span>
  </button>
</div>
 {/* arrows */}


      {/* Video */}

      <div className="shorts-video">

        <Image
          src="/image/shorts.jpg"
          alt="Short"
          fill
          className="video-image"
        />

        {/* Top Controls */}
<div className="top-icons">

  <div className="top-icons-left">

    {/* Play */}
    <span className="top-icon-circle">
    <span className="top-icon top-icon-play">
      <svg
        viewBox="0 0 24 24"
        className="play-icon"
        aria-hidden="true"
      >
        <path
          d="M7 3L22 12L7 20Z"
          fill="currentColor"
        />
      </svg>
    </span>
    </span>

    {/* Volume */}
    <span className="top-icon-circle">
    <span className="top-icon shorts-volume-wrapper">
      <svg
        className="shorts-volume-icon"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        {/* Speaker */}
        <path
          className="shorts-volume-speaker"
          
 d="

M7.7 8

A2.5 2.5 0 0 0 4 10.5

V12.5

A2.5 3.5 0 0 0 6.5 14

H5.9

L13 17

V6

L5.2 8

Z

  "
  />
       

        {/* Inner wave */}
        <path
          className="shorts-volume-wave-small"
          d="
            M16.3 9.1
            C18.1 11.7 17.6 10.3 17.6 11
            C18.6 13.7 16.1 14.3 16.3 14.9
          "
        />

        {/* Outer wave */}
        <path
          className="shorts-volume-wave-large"
          d="
            M17.3 6.3
            C21 8.5 20.9 11.7 20.9 12
            C20.9 13.3 21 14.5 17.3 17.7
          "
        />
      </svg>
    </span>
    </span>

  </div>

  {/* More */}
  <span className="top-icon-circle">
               <button className="shortspage-menu" type="button">
                •••
              </button>
</span>

</div>

      </div>
{/* Top Controls */}


      {/* Right Side Buttons */}

<div className="shorts-actions">

  <div className="action">
    <div className="circle">
      <ThumbsUp size={23} />
    </div>
    <span>4.3M</span>
  </div>

  <div
    className="action"
    onClick={() => setIsCommentOpen(true)}
  >
    <div className="circle">
      <MessageCircle size={23} />
    </div>
    <span>41K</span>
  </div>

  <div
    className="action"
    onClick={() => setIsShareOpen(true)}
  >
    <div className="circle">
      <Share2 size={23} />
    </div>
    <span>Share</span>
  </div>

  <div className="action">
    <div className="circle">
      <Plus size={23} />
    </div>

    
             <Image
    src="/image/buttonimg.jpg"
    alt="shortss Logo"
    width={1}
    height={3}
    className="button-img"
  />

    
  </div>

</div>

    </div>

<Comment
  isOpen={isCommentOpen}
  onClose={() => setIsCommentOpen(false)}

/>

<Share
  isOpen={isShareOpen}
  onClose={() => setIsShareOpen(false)}
/>
<Sidebar
  isOpen={isSidebarOpen}
  onClose={() => setIsSidebarOpen(false)}
/>


  <Voice
  isOpen={isVoiceOpen}
  onClose={() => setIsVoiceOpen(false)}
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