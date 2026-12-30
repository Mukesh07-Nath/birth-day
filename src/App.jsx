import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import emailjs from "@emailjs/browser";
import CakePage from "./CakePage.jsx";
import "./App.css";

const photos = [
  "/images/photo1.jpg",
  "/images/photo2.jpg",
  "/images/photo3.jpg",
  "/images/photo4.jpg",
  "/images/photo5.jpg",
  "/images/photo6.jpg",
  "/images/photo8.jpg",
  "/images/photo9.jpg",
  "/images/photo10.jpg",

];

const messages = [
  "Today is all about you. ❤️",
  "May your life always be filled with love and laughter. 💕",
  "You deserve all the happiness in this world. ✨",
  "May every dream in your heart come true. 🌸",
  "Keep shining and spreading your beautiful smile. 😊",
  "May your days be filled with endless joy. 💖",
  "You are special, today and every day. 🦋",
  "May life surprise you with beautiful moments. 🌷",
  "Wishing you countless reasons to smile. 💝",
  "Never stop dreaming and believing in yourself. ✨",
  "May happiness follow you wherever you go. ❤️",
  "Here's to another year of beautiful memories! 🎂",
];

export default function App() {
  const [surprise, setSurprise] = useState(false);
  const [music, setMusic] = useState(false);
  const [giftOpen, setGiftOpen] = useState(false);

  // Page navigation
  const [showCakePage, setShowCakePage] = useState(false);
  const [page, setPage] = useState("home");

  // New Year 2027 surprise
  const [newYearCountdown, setNewYearCountdown] = useState(3);
  const [newYearReady, setNewYearReady] = useState(false);

  // Birthday wish form
  const [senderName, setSenderName] = useState("");
  const [wish, setWish] = useState("");
  const [wishSending, setWishSending] = useState(false);
  const [wishSuccess, setWishSuccess] = useState(false);
  const [wishError, setWishError] = useState("");

  // Photo preview
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  // New homepage experiences
  const [showWelcome, setShowWelcome] = useState(true);
  const [welcomeOpening, setWelcomeOpening] = useState(false);
  const [selectedMystery, setSelectedMystery] = useState(null);
  const [celebrating, setCelebrating] = useState(false);

  // Typewriter animation
  const [messageIndex, setMessageIndex] = useState(0);
  const [typedText, setTypedText] = useState("");

  // New Year countdown
  useEffect(() => {
  if (page !== "newyear" || newYearReady) return;

  if (newYearCountdown <= 0) {
    setNewYearReady(true);
    return;
  }

  const timer = setTimeout(() => {
    setNewYearCountdown((prev) => prev - 1);
  }, 1000);

  return () => clearTimeout(timer);
}, [page, newYearCountdown, newYearReady]);

  // Stop the celebration effects after a short show.
  useEffect(() => {
    if (!celebrating) return;
    const timer = setTimeout(() => setCelebrating(false), 6500);
    return () => clearTimeout(timer);
  }, [celebrating]);

  // Open the welcome curtains, then reveal the homepage.
  const openWelcome = () => {
    if (welcomeOpening) return;
    setWelcomeOpening(true);
    setTimeout(() => setShowWelcome(false), 1500);
  };

  const mysteryGifts = [
    {
      icon: "💌",
      title: "A Little Note",
      text: "May every new day bring you a reason to smile, a dream to follow and a beautiful memory to keep. You deserve so much happiness! 💗",
    },
    {
      icon: "🌷",
      title: "A Wish for You",
      text: "May your year bloom with new opportunities, peaceful moments, lovely surprises and all the things that make your heart happy. 🌸",
    },
    {
      icon: "✨",
      title: "A Secret Surprise",
      text: "Here is your reminder that you are one of a kind. Keep being curious, keep shining and never stop believing in the wonderful things ahead! 💖",
    },
  ];

  // EmailJS configuration
  const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  // Typewriter effect
  useEffect(() => {
    const currentMessage = messages[messageIndex];
    let index = 0;
    let nextMessageTimer;

    const typing = setInterval(() => {
      index++;

      setTypedText(currentMessage.slice(0, index));

      if (index >= currentMessage.length) {
        clearInterval(typing);

        nextMessageTimer = setTimeout(() => {
          setTypedText("");
          setMessageIndex(
            (prev) => (prev + 1) % messages.length
          );
        }, 2000);
      }
    }, 60);

    return () => {
      clearInterval(typing);
      clearTimeout(nextMessageTimer);
    };
  }, [messageIndex]);

  // Scroll animation observer
  useEffect(() => {
    const elements = document.querySelectorAll(".scroll-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [page]);

  // Send birthday wish
  const submitWish = async (e) => {
    e.preventDefault();

    setWishError("");

    if (!senderName.trim()) {
      setWishError("Please enter your name ❤️");
      return;
    }

    if (!wish.trim()) {
      setWishError("Please write your wish first ❤️");
      return;
    }

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setWishError(
        "EmailJS configuration is missing. Please check your .env file."
      );
      return;
    }

    setWishSending(true);

    const templateParams = {
      from_name: senderName.trim(),
      wish_message: wish.trim(),
    };

    try {
      const response = await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        templateParams,
        PUBLIC_KEY
      );

      console.log("Wish email sent successfully:", response);

      setWishSuccess(true);
      setWishError("");
    } catch (error) {
      console.error("EmailJS status:", error.status);
      console.error("EmailJS message:", error.text);
      console.error("Full EmailJS error:", error);

      setWishError(
        error.text || "Unable to send your wish. Please try again."
      );
    } finally {
      setWishSending(false);
    }
  };

  // Music toggle
  const toggleMusic = () => {
    const audio = document.getElementById("birthday-music");

    if (!audio) return;

    if (music) {
      audio.pause();
      setMusic(false);
    } else {
      audio.play()
        .then(() => setMusic(true))
        .catch((error) => {
          console.error("Music playback error:", error);
          setMusic(false);
        });
    }
  };

  // =================================
  // CAKE PAGE
  // =================================

  if (showCakePage) {
    return (
      <CakePage
        onBack={() => setShowCakePage(false)}
      />
    );
  }

// =================================
// NEW YEAR 2027 SURPRISE PAGE
// =================================

if (page === "newyear") {
  return (
    <main className="newyear-page">

      <div className="newyear-stars">
        {Array.from({ length: 35 }).map((_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 29) % 100}%`,
              top: `${(i * 17) % 100}%`,
              animationDelay: `${i * 0.2}s`,
            }}
          >
            ✨
          </span>
        ))}
      </div>

      <div className="newyear-hearts">
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 23) % 100}%`,
              animationDelay: `${i * 0.5}s`,
            }}
          >
            {i % 2 === 0 ? "💖" : "💕"}
          </span>
        ))}
      </div>

      <button
        className="newyear-back"
        onClick={() => {
          setPage("home");
          setNewYearCountdown(3);
          setNewYearReady(false);
        }}
      >
        ← Back to Birthday
      </button>

      {!newYearReady ? (

        <div className="newyear-countdown">
          <p>A LITTLE MAGIC IS ABOUT TO BEGIN</p>

          <h1>{newYearCountdown === 0 ? "✨" : newYearCountdown}</h1>

          <h2>Get Ready, PUSPA! ❤️</h2>

          <p>Something beautiful is waiting for you...</p>
        </div>

      ) : (

        <div className="newyear-content">

          <div className="newyear-fireworks">
            🎆 ✨ 🎇 ✨ 🎆
          </div>

          <p className="newyear-top-text">
            A BRAND NEW CHAPTER BEGINS...
          </p>

          <h1>
            Happy New Year
          </h1>

          <h2 className="newyear-year">
            2027 ❤️
          </h2>

          <div className="newyear-divider">
            ✨ 💗 ✨
          </div>

          <h2 className="newyear-name">
            My Dear PUSPA
          </h2>

          <div className="newyear-letter">

            <p>
              As another beautiful year begins, I just
              want to remind you how special you are to me. ❤️
            </p>

            <p>
              Thank you for being part of my journey
              and making so many moments unforgettable.
            </p>

            <p>
              I hope this new year brings you endless
              happiness, beautiful memories, success
              and everything your heart wishes for.
            </p>

            <p>
              I don't know what the future holds, but
              I hope we continue creating beautiful
              memories together, sharing smiles and
              supporting each other through every
              chapter of life. 💕
            </p>

            <p>
              May every day give you a new reason
              to smile. Never stop dreaming and
              always keep shining!
            </p>

            <h3>
              Here's to 365 new days and countless
              reasons to smile! ✨
            </h3>

            <h2>
              Happy New Year, PUSPA! ❤️
            </h2>

            <p className="newyear-signature">
              With lots of love ❤️
            </p>

            <p className="newyear-final">
              Always keep smiling! 🌸
            </p>

          </div>

          <button
            className="newyear-home-button"
            onClick={() => setPage("home")}
          >
            Back to Our Memories ❤️
          </button>

        </div>

      )}

      {newYearReady && (
        <div className="newyear-confetti">
          {Array.from({ length: 45 }).map((_, i) => (
            <span
              key={i}
              style={{
                left: `${(i * 31) % 100}%`,
                animationDelay: `${(i % 10) * 0.3}s`,
                animationDuration: `${3 + (i % 5)}s`,
              }}
            >
              {["🎉", "✨", "💖", "🎊", "💕"][i % 5]}
            </span>
          ))}
        </div>
      )}

    </main>
  );
}


  // =================================
  // MAKE A WISH PAGE
  // =================================

  if (page === "wish") {
    return (
      <main className="wish-page">

        <div className="floating-hearts">
          {Array.from({ length: 20 }).map((_, i) => (
            <span
              key={i}
              className="floating-heart"
              style={{
                left: `${(i * 17 + 5) % 100}%`,
                animationDelay: `${i * 0.7}s`,
                animationDuration: `${7 + (i % 5)}s`,
                fontSize: `${16 + (i % 4) * 8}px`,
              }}
            >
              {["❤️", "💕", "💖", "💗", "💘"][i % 5]}
            </span>
          ))}
        </div>

        <div className="wish-stars">
          ✨　　　 ⭐　　　 ✨
        </div>

        <button
          className="wish-back-button"
          onClick={() => {
            setPage("home");
            setWishError("");
            setWishSuccess(false);
          }}
        >
          ← Back to Birthday
        </button>

        <section className="wish-card">

          <div className="wish-card-icon">🌠</div>

          <p className="wish-small-title">
            A LITTLE MOMENT OF MAGIC
          </p>

          <h1>Make a Wish ✨</h1>

          <p className="wish-description">
            Close your eyes, think of something beautiful
            and write your heart's wish below.
          </p>

          <form onSubmit={submitWish}>

            <input
              type="text"
              className="wish-name-input"
              placeholder="Enter your name..."
              value={senderName}
              onChange={(e) => {
                setSenderName(e.target.value);
                setWishError("");
              }}
              maxLength={100}
              required
              disabled={wishSending}
            />

            <textarea
              className="wish-textarea"
              placeholder="Write your beautiful wish here..."
              value={wish}
              onChange={(e) => {
                setWish(e.target.value);
                setWishError("");
              }}
              rows="6"
              maxLength={1000}
              required
              disabled={wishSending}
            />

            <p className="wish-counter">
              {wish.length}/1000
            </p>

            {wishError && (
              <p className="wish-error">
                {wishError}
              </p>
            )}

            <button
              type="submit"
              className="wish-submit-button"
              disabled={wishSending}
            >
              {wishSending
                ? "Sending Your Wish... ✨"
                : "Send Your Wish To God 💌"}
            </button>

          </form>

          <p className="wish-footer-text">
            ✨ Every beautiful wish deserves a chance. ✨
          </p>


        </section>

        {wishSuccess && createPortal(
          <div className="wish-success-overlay">
            <div className="wish-success-card">

              <div className="wish-success-icon">🌟</div>

              <h2>Your Wish Has Been Sent! ❤️</h2>

              <p>
                Thank you, {senderName}! Your beautiful
                wish has been received successfully.
                May all your dreams come true! ✨
              </p>

              <div className="wish-success-hearts">
                💖 ✨ 💖
              </div>

              <button
                className="wish-submit-button"
                onClick={() => {
                  setWishSuccess(false);
                  setWish("");
                  setSenderName("");
                  setPage("home");
                }}
              >
                Back to Birthday ❤️
              </button>

            </div>
          </div>,
          document.body
        )}

      </main>
    );
  }

  // =================================
  // HOMEPAGE
  // =================================

  return (
    <main className="birthday-page">

      {/* Background balloons */}

      <div className="balloon-container">
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            className="balloon"
            style={{
              left: `${(i * 17 + 5) % 100}%`,
              animationDelay: `${i * 0.8}s`,
              backgroundColor: [
                "#ff8fab",
                "#c8a2ff",
                "#ffd6a5",
                "#bde0fe",
                "#ffc8dd",
              ][i % 5],
            }}
          />
        ))}
      </div>

      {/* Falling rose petals */}
      <div className="petal-container" aria-hidden="true">
        {Array.from({ length: 22 }).map((_, i) => (
          <span
            className="rose-petal"
            key={i}
            style={{
              left: `${(i * 19 + 3) % 100}%`,
              animationDelay: `${(i % 11) * 0.8}s`,
              animationDuration: `${8 + (i % 6)}s`,
              fontSize: `${14 + (i % 4) * 5}px`,
            }}
          >
            {i % 3 === 0 ? "🌸" : i % 3 === 1 ? "🌹" : "💮"}
          </span>
        ))}
      </div>

      {/* Background music */}

      <audio id="birthday-music" loop>
        <source src="/birthday-music.mp3" type="audio/mpeg" />
      </audio>

      <button
        type="button"
        className="music-button"
        onClick={toggleMusic}
      >
        {music ? "🔊 Music On" : "🎵 Play Music"}
      </button>

      {/* Hero Section */}

      <section className="hero">

        <p className="top-caption">
          ✨ A SPECIAL DAY FOR SOMEONE SPECIAL ✨
        </p>

        <h1 className="birthday-title">
          Happy Birthday
        </h1>

        <h2 className="birthday-name">
          <b>PUSPA</b> ❤️
        </h2>

        {/* Typewriter Message */}

        <p className="birthday-subtitle">
          {typedText}
          <span className="typing-cursor">|</span>
        </p>

        {/* Animated Gift */}

        <div className="gift-area">

          <div
            className={`gift ${giftOpen ? "gift-open" : ""}`}
            onClick={() => setGiftOpen(!giftOpen)}
            role="button"
            aria-label="Open birthday gift"
            aria-pressed={giftOpen}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setGiftOpen(!giftOpen);
              }
            }}
          >

            <div className="gift-lid">
              <div className="gift-bow">🎀</div>
            </div>

            <div className="gift-box">
              <div className="gift-ribbon" />
              <div className="gift-ribbon-horizontal" />
            </div>

          </div>

        </div>

        <p className="gift-hint">
          {giftOpen
            ? "Your little surprise is waiting for you ❤️"
            : "Tap the gift box to open your surprise 🎁"}
        </p>

        {/* Birthday Action Buttons */}

        <div className="birthday-action-buttons">

          <button
            className="surprise-button"
            onClick={() => setSurprise(!surprise)}
          >
            {surprise
              ? "Hide Surprises ✨"
              : "Show More Surprises 💝"}
          </button>


          {/* NEW CAKE PAGE BUTTON */}

          <button
            className="cut-cake-btn"
            onClick={() => setShowCakePage(true)}
          >
            🎂 Let's Cut the Cake!
          </button>

 <button
            className="make-wish-button"
            onClick={() => {
              setPage("wish");
              setWishError("");
              setWishSuccess(false);
            }}
          >
            Make a Wish ✨
          </button>

          <button
            type="button"
            className="newyear-open-button"
            onClick={() => {
              setPage("newyear");
              setNewYearCountdown(3);
              setNewYearReady(false);
            }}
          >
            🎆 New Year Surprise 2027 ❤️
          </button>
        </div>

        {/* Mystery gift cards */}
        <section className="mystery-section scroll-reveal">
          <h2>🎁 Three Little Surprises</h2>
          <p>Choose a gift to reveal a special message.</p>
          <div className="mystery-grid">
            {mysteryGifts.map((gift, index) => (
              <button
                type="button"
                className={`mystery-card ${selectedMystery === index ? "mystery-card-selected" : ""}`}
                key={gift.title}
                onClick={() => setSelectedMystery(selectedMystery === index ? null : index)}
                aria-expanded={selectedMystery === index}
              >
                <span className="mystery-card-icon">{gift.icon}</span>
                <strong>{gift.title}</strong>
                <span className="mystery-card-hint">
                  {selectedMystery === index ? "Tap to close" : "Tap to reveal ✨"}
                </span>
              </button>
            ))}
          </div>
          {selectedMystery !== null && (
            <div className="mystery-reveal" key={selectedMystery}>
              <span>💖</span>
              <h3>{mysteryGifts[selectedMystery].title}</h3>
              <p>{mysteryGifts[selectedMystery].text}</p>
            </div>
          )}
        </section>

        {/* More Surprises */}

        {surprise && (
          <div className="surprise-message">

            <h2>💗 A Little Message For You 💗</h2>

            <p>
              You deserve every beautiful thing this world
              has to offer. Keep smiling, keep shining,
              and never stop being wonderful!
            </p>

            <div className="surprise-emojis">
              🎂 🎁 💐 💖 ✨
            </div>

          </div>
        )}

      </section>

      {/* Birthday Gift Popup */}

      {giftOpen && createPortal(
        <div
          className="gift-modal-overlay"
          onClick={() => setGiftOpen(false)}
        >

          <div
            className="gift-modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gift-modal-title"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              type="button"
              className="gift-modal-close"
              onClick={() => setGiftOpen(false)}
              aria-label="Close message"
            >
              ×
            </button>

            <div className="gift-modal-sparkles">
              ✨ 💖 ✨
            </div>

            <div className="gift-modal-icon">🎁</div>

            <h2 id="gift-modal-title">
              A Little Surprise For You!
            </h2>

            <div className="gift-modal-divider">
              ❤️
            </div>

            <p>
              You are one of the most beautiful parts
              of my life. Every moment with you is special.
              You make ordinary days feel extraordinary.
              I hope your birthday is filled with beautiful
              memories, endless smiles and all the happiness
              you deserve.
            </p>

            <h3>Happy Birthday! ❤️</h3>

            <div className="gift-modal-hearts">
              💕 💗 💕
            </div>

            <p className="gift-modal-signature">
              Made with endless love ❤️
            </p>

          </div>
        </div>,
        document.body
      )}

      {/* Birthday Message */}

      <section className="message-section scroll-reveal from-left">

        <h2 className="scroll-reveal from-right">
          A Birthday Wish For You 💌
        </h2>

        <div className="message-card scroll-reveal from-left">
          My dear, I hope this birthday brings you
          countless reasons to smile. May every dream
          you have come closer to reality.
          Thank you for making life more beautiful.
          Wishing you a lifetime of happiness! ❤️

          <div className="signature">
            With lots of love ❤️
          </div>
        </div>

      </section>

      {/* Photo Gallery */}

      <section className="gallery-section">

        <h2 className="scroll-reveal from-left">
          📸 Beautiful Memories
        </h2>

        <p className="section-subtitle scroll-reveal from-right">
          Every picture tells a beautiful story.
        </p>

        <div className="photo-grid">

          {photos.map((photo, index) => (
            <div
              className={`photo-placeholder scroll-reveal ${
                index % 2 === 0 ? "from-left" : "from-right"
              }`}
              key={index}
              style={{
                transitionDelay: `${(index % 3) * 0.15}s`,
              }}
            >

              <img
                src={photo}
                alt={`Beautiful memory ${index + 1}`}
                className="gallery-photo"
                loading="lazy"
                onClick={() => setSelectedPhoto(photo)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedPhoto(photo);
                  }
                }}
              />

            </div>
          ))}

        </div>

      </section>

      {/* Full Photo Preview */}

      {selectedPhoto && createPortal(
        <div
          className="photo-preview-overlay"
          onClick={() => setSelectedPhoto(null)}
        >

          <button
            className="photo-preview-close"
            onClick={() => setSelectedPhoto(null)}
            aria-label="Close photo"
          >
            ×
          </button>

          <img
            src={selectedPhoto}
            alt="Full-size birthday memory"
            className="photo-preview-image"
            onClick={(e) => e.stopPropagation()}
          />

        </div>,
        document.body
      )}

      {/* Grand celebration effects */}
      {celebrating && createPortal(
        <div className="celebration-overlay" aria-live="polite">
          <div className="celebration-message">
            <span>🎉 ✨ 🎂 ✨ 🎉</span>
            <h2>Happy Birthday, PUSPA!</h2>
            <p>Let the celebration begin! 💖</p>
          </div>
          {Array.from({ length: 55 }).map((_, i) => (
            <span
              className="celebration-confetti"
              key={i}
              style={{
                left: `${(i * 37) % 100}%`,
                animationDelay: `${(i % 13) * 0.12}s`,
                animationDuration: `${2.5 + (i % 5) * 0.45}s`,
              }}
            >
              {["🎊", "✨", "💖", "🎉", "💕"][i % 5]}
            </span>
          ))}
          <button
            type="button"
            className="celebration-close"
            onClick={() => setCelebrating(false)}
          >
            Close ✕
          </button>
        </div>,
        document.body
      )}

      {/* Magical welcome curtain */}
      {showWelcome && createPortal(
        <div className={`welcome-screen ${welcomeOpening ? "welcome-opening" : ""}`}>
          <div className="welcome-curtain welcome-curtain-left" />
          <div className="welcome-curtain welcome-curtain-right" />
          <div className="welcome-content">
            <div className="welcome-sparkles">✨ 🌸 ✨</div>
            <p>A LITTLE SURPRISE IS WAITING</p>
            <h1>For PUSPA</h1>
            <span>Are you ready for a little birthday magic?</span>
            <button type="button" onClick={openWelcome} disabled={welcomeOpening}>
              {welcomeOpening ? "Opening your surprise..." : "Open Your Surprise 💗"}
            </button>
          </div>
        </div>,
        document.body
      )}

      {/* Footer */}

      <footer className="birthday-footer scroll-reveal from-bottom">
        Made with ❤️ just for you

        <p>
          May your happiness never end ✨
          <i>BONDAM</i>
        </p>
      </footer>

    </main>
  );
}
