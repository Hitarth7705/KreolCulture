import { useState, useEffect, useRef } from "react";

import {
  Share2,
  Link2,
  Check,
  Globe,
  MessageCircle,
  Mail,
} from "lucide-react";

import "../styles/ShareStory.css";

export default function ShareStory({ title }) {
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState("");
  const timerRef = useRef(null);

  const url = window.location.href;

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);

      setCopied(true);
      setMessage("Story link copied!");

      clearTimeout(timerRef.current);

      timerRef.current = setTimeout(() => {
        setCopied(false);
        setMessage("");
      }, 2500);
    } catch {
      setMessage("Please copy the URL from your address bar.");
    }
  }

  async function shareStory() {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: `Read this story on KreolCulture: ${title}`,
          url,
        });
      } catch (error) {
        if (error.name !== "AbortError") {
          await copyLink();
        }
      }
    } else {
      await copyLink();
    }
  }

  return (
    <div className="share-story">
      <span className="share-label">
        <Share2 size={17} />
        Share this story
      </span>

      <div className="share-buttons">
        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="share-button"
          aria-label="Share on Facebook"
          title="Facebook"
        >
          <Globe size={18} />
        </a>

        <a
          href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="share-button"
          aria-label="Share on WhatsApp"
          title="WhatsApp"
        >
          <MessageCircle size={18} />
        </a>

        <a
          href={`mailto:?subject=${encodedTitle}&body=${encodedUrl}`}
          className="share-button"
          aria-label="Share by email"
          title="Email"
        >
          <Mail size={18} />
        </a>

        <button
          type="button"
          className={`share-button ${copied ? "copied" : ""}`}
          onClick={copyLink}
          aria-label="Copy story link"
          title="Copy link"
        >
          {copied ? (
            <Check size={18} />
          ) : (
            <Link2 size={18} />
          )}
        </button>

        <button
          type="button"
          className="share-button"
          onClick={shareStory}
          aria-label="More sharing options"
          title="Share"
        >
          <Share2 size={18} />
        </button>
      </div>

      <span
        className="share-message"
        aria-live="polite"
      >
        {message}
      </span>
    </div>
  );
}