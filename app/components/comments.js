"use client";

import "./comments.css";

const comments = [
  {
    user: "@hamza_editz",
    time: "2 hours ago",
    text: "This short is actually so clean. The timing and music match perfectly.",
    likes: "12K",
    replies: "248 replies",
  },
  {
    user: "@sara_codes",
    time: "3 hours ago",
    text: "The transition at the end was smooth. I watched it twice.",
    likes: "8.4K",
    replies: "91 replies",
  },
  {
    user: "@daily_vibes",
    time: "4 hours ago",
    text: "YouTube Shorts comments section but make it premium. Nice work.",
    likes: "5.1K",
    replies: "64 replies",
  },
  {
    user: "@aestheticroom",
    time: "5 hours ago",
    text: "The colors are giving real YouTube dark mode energy.",
    likes: "3.9K",
    replies: "37 replies",
  },
  {
    user: "@nextjs_dev",
    time: "6 hours ago",
    text: "Clean component structure. This would fit nicely into any App Router project.",
    likes: "2.7K",
    replies: "42 replies",
  },
  {
    user: "@maria_design",
    time: "7 hours ago",
    text: "The rounded side panel looks exactly like the Shorts comments drawer.",
    likes: "1.8K",
    replies: "19 replies",
  },
  {
    user: "@pixelcraft",
    time: "8 hours ago",
    text: "Small details matter. The spacing and hover states are very close.",
    likes: "1.2K",
    replies: "15 replies",
  },
  {
    user: "@learningreact",
    time: "9 hours ago",
    text: "I like that it opens as a popup instead of a new page.",
    likes: "924",
    replies: "11 replies",
  },
  {
    user: "@watchlater",
    time: "10 hours ago",
    text: "Saving this for later because this layout is useful.",
    likes: "713",
    replies: "8 replies",
  },
  {
    user: "@frontendclub",
    time: "11 hours ago",
    text: "The dark backdrop makes the comments panel feel focused.",
    likes: "489",
    replies: "5 replies",
  },
  {
    user: "@user142",
    time: "12 hours ago",
    text: "This is exactly the kind of UI I was looking for.",
    likes: "302",
    replies: "3 replies",
  },
  {
    user: "@shortsfan",
    time: "1 day ago",
    text: "Looks like the real Shorts comment drawer. Great clone.",
    likes: "187",
    replies: "2 replies",
  },
];

function Avatar({ index }) {
  return (
    <div
      className="comment-avatar"
      style={{ "--avatar-hue": `${(index * 38) % 360}deg` }}
    >
      {comments[index].user.charAt(1).toUpperCase()}
    </div>
  );
}

function LikeIcon() {
  return <span className="comment-icon comment-icon-like"></span>;
}

function DislikeIcon() {
  return <span className="comment-icon comment-icon-dislike"></span>;
}

export default function Comment({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="comment-backdrop" onClick={onClose}>
      <aside
        className="comment-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Comments"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="comment-header">
          <div>
            <h2>Comments</h2>
            <span>14K</span>
          </div>

          <button
            className="comment-close"
            type="button"
            aria-label="Close comments"
            onClick={onClose}
          >
            ×
          </button>
        </header>

        <div className="comment-list">
          {comments.map((comment, index) => (
            <article className="comment-item" key={`${comment.user}-${index}`}>
              <Avatar index={index} />

              <div className="comment-content">
                <div className="comment-meta">
                  <strong>{comment.user}</strong>
                  <span>{comment.time}</span>
                </div>

                <p>{comment.text}</p>

                <div className="comment-actions">
                  <button type="button" aria-label="Like comment">
                    <LikeIcon />
                    <span>{comment.likes}</span>
                  </button>

                  <button type="button" aria-label="Dislike comment">
                    <DislikeIcon />
                  </button>

                  <button className="comment-reply-button" type="button">
                    Reply
                  </button>
                </div>

                <button className="comment-replies" type="button">
                  {comment.replies}
                </button>
              </div>
            </article>
          ))}
        </div>
      </aside>
    </div>
  );
}