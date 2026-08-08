"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import "./globals.css";

import { usePathname } from "next/navigation";
import Voice from "./components/voice";
import Notification from "./components/notification";
import Create from "./components/create";
import Account from "./components/account";
import Sidebar from "./components/sidebar";
import { MoreVertical } from "lucide-react";
import { SidebarIcon } from "./components/sidebar";


import Link from "next/link";




const shortsData = [
  {
    id: 1,
    image: "/image/shorts.jpg",
    title: "PASSIVE INCOME IDEAS...",
    views: "36M views",
  },
  {
    id: 2,
    image: "/image/2short.png",
    title: "Making 5000+..",
    views: "392K views",
  },
  {
    id: 3,
    image: "/image/3short.png",
    title: "Youtube thumbnail in 5 minutes",
    views: "304K views",
  },
  {
    id: 4,
    image: "/image/4short.png",
    title: "Ai reels covers",
    views: "5.4M views",
  },
  {
    id: 5,
    image: "/image/5short.png",
    title: "Videos vs Shorts??",
    views: "3.2M views",
  },
];

const chips = [
  { name: "All", link: "/" },
  { name: "Pakistani cuisine", link: "/Page1" },
  { name: "Lamb and mutton", link: "/Page2" },
  { name: "Villages", link: "/Page3" },
  { name: "Games", link: "/Page4" },
  { name: "Oven", link: "/Page5" },
  { name: "Food processing", link: "/Page6" },
  { name: "Mixes", link: "/Page7" },
  { name: "Drama", link: "/Page8" },

  { name: "Fifa", link: "/Page9" },
  { name: "Messi", link: "/Page10" },
  { name: "Restaurant", link: "/Page11" },
  { name: "Music", link: "/Page12" },
  { name: "Series", link: "/Page12" },
  
];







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





export default function Home() {
  const [isVoiceOpen, setIsVoiceOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const chipsRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
const [showRightArrow, setShowRightArrow] = useState(true);
const pathname = usePathname();
const handleChipScroll = () => {
  const el = chipsRef.current;
  if (!el) return;

  setShowLeftArrow(el.scrollLeft > 0);

  setShowRightArrow(
    el.scrollLeft + el.clientWidth < el.scrollWidth - 1
  );
};
  



  return (
      
  <>
 
<div className="youtube-you-page">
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
{item.icon === "home" ? (
  <SidebarIcon type="home" />
) : (
  <Icon
    type={item.icon}
    active={pathname === item.href}
  />
)}
        <span>{item.label}</span>
      </Link>
    ))}
  </nav>
</aside>

      {/* Sidebar  */}



<main className="page">
<div className="chips-wrapper">

  {/* LEFT ARROW */}
  {showLeftArrow && (
    <button
      className="chips-prev"
      onClick={() =>
        chipsRef.current?.scrollBy({
          left: -300,
          behavior: "smooth",
        })
      }
    >
      <svg
        viewBox="0 0 24 24"
        width="24"
        height="24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M15 6L9 12L15 18" />
      </svg>
    </button>
  )}

  {/* CHIPS */}
  <nav
    className="chips"
    ref={chipsRef}
    onScroll={handleChipScroll}
  >
{chips.map((chip) => (
  <Link key={chip.name} href={chip.link}>
    <button
      className={
        pathname === chip.link
          ? "chip selected"
          : "chip"
      }
    >
      {chip.name}
    </button>
  </Link>
))}
  </nav>

  {/* RIGHT ARROW */}
  {showRightArrow && (
    <button
      className="chips-next"
      onClick={() =>
        chipsRef.current?.scrollBy({
          left: 300,
          behavior: "smooth",
        })
      }
    >
      <svg
        viewBox="0 0 24 24"
        width="24"
        height="24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M9 6L15 12L9 18" />
      </svg>
    </button>
  )}

</div>

        <section className="content-grid">
 <article className="card video-card featured">
            <div className="thumbnail lamb-thumb">
<Image
  src="/image/cup.jpg"
  alt="Lamb cooking thumbnail"
  fill
  className="thumbnail-image"
/>

             

              
              <span className="duration">12:01</span>
            </div>

            <div className="card-details">
              <div className="channel-logo">
  <Image
    src="/image/fifa.jpg"
    alt="Channel Logo"
    width={36}
    height={36}
    className="channel-logo-image"
  />
</div>

              <div className="meta">
                <h2>
                 Spain vs Argentina | Full Highlights 
                </h2>
                <p>
                  Fifa <span className="verified">✔</span> 
                  <span className="play-small">▷</span> 9.8M views&nbsp;  15h ago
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
                   <span className="play-small">▷</span> 2.6M views&nbsp;  1y ago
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
                  <span className="play-small">▷</span> 606K views&nbsp;  2d ago
                </p>

              </div>

              <button className="more" type="button">
                •••
              </button>
            </div>
          </article>
        </section>

         {/* Shorts section */}

<section className="shorts-section">


      {/* Header */}
      <div className="shorts-header">

<div className="shorts-title">

  <Image
    src="/image/shortssectionn.png"
    alt="Shorts"
    width={100}
    height={30}
    className="shorts-logo"
  />

</div>


               <button className="shorts-menu-one" type="button">
                •••
              </button>

      </div>




      {/* Cards */}

      <div className="shorts-container">


        {
          shortsData.map((short)=>(
            

            <div className="short-card" key={short.id}>


              <div className="short-image">

                <Image
                  src={short.image}
                  alt={short.title}
                  fill
                  sizes="300px"
                />

              </div>



              <div className="short-info">


                <h3>
                  {short.title}
                </h3>





              </div>



              <p>
                {short.views}
              </p>


            </div>


          ))
        }


      </div>



    </section>
    {/* Shorts section */}
  
 {/* secound row */}


       <section className="second-content-grid">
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
                  <span className="play-small">▷</span> 23.2M views&nbsp;  1y ago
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
  src="/image/hacker.jpg"
  alt="Lamb cooking thumbnail"
  fill
  className="thumbnail-image"
/>


              <span className="duration">17:39</span>
            </div>

            <div className="card-details">
              <div className="channel-logo">
  <Image
    src="/image/hack.jpg"
    alt="Channel Logo"
    width={36}
    height={36}
    className="channel-logo-image"
  />
</div>

              <div className="meta">
                <h2>
                 finally... Water park is completed...
                </h2>
                <p>
                 Mr Indian Hacker
                  <span className="play-small">▷</span> 4.1M views&nbsp;   3y ago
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
  src="/image/carry.jpg"
  alt="Lamb cooking thumbnail"
  fill
  className="thumbnail-image"
/>


              <span className="duration">7:27</span>
            </div>

            <div className="card-details">
             <div className="channel-logo">
  <Image
    src="/image/carr.jpg"
    alt="Channel Logo"
    width={36}
    height={36}
    className="channel-logo-image"
  />
</div>

              <div className="meta">
                <h2>
                  INDIAN FOOD MAGIC / CARRYMINATI
                </h2>
                <p>
                 Carryminati
                  <span className="play-small">▷</span> 4.8M views&nbsp;  2y ago
                  
                </p>

               
              </div>

              <button className="more" type="button">
                •••
              </button>
            </div>
          </article>
        </section>  
      </main>
      </div>
      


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

<Sidebar
  isOpen={isSidebarOpen}
  onClose={() => setIsSidebarOpen(false)}
/>
<Notification
  isOpen={isNotificationOpen}
  onClose={() => setIsNotificationOpen(false)}
/>

    </>
  );
}