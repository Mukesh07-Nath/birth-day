
import { useState, useRef, useEffect } from "react";
import "./CakePage.css";

const confettiPieces = Array.from({ length: 45 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 7) % 100}%`,
  delay: `${(i % 9) * 0.12}s`,
  duration: `${2.5 + (i % 5) * 0.4}s`,
  color: [
    "#ff4f87",
    "#ffd166",
    "#c8a2ff",
    "#ff91af",
    "#7bdff2",
    "#ffffff",
  ][i % 6],
}));

const floatingHearts = Array.from({ length: 15 }, (_, i) => ({
  id: i,
  left: `${(i * 29 + 4) % 100}%`,
  delay: `${(i % 7) * 0.35}s`,
  duration: `${4 + (i % 4)}s`,
}));

export default function CakePage({ onBack }) {
  const [cut, setCut] = useState(false);
  const [music, setMusic] = useState(false);
  const [musicStarted, setMusicStarted] = useState(false);
  const [showMusicMessage, setShowMusicMessage] = useState(false);

  const audioRef = useRef(null);

  // Stop music when leaving the cake page
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  // Play or pause music
  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (music) {
      audio.pause();
      setMusic(false);
    } else {
      try {
        await audio.play();
        setMusic(true);
        setMusicStarted(true);
      } catch (error) {
        console.error("Music playback error:", error);
      }
    }
  };

  // Play music from the reminder popup
  const handleStartMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      await audio.play();
      setMusic(true);
      setMusicStarted(true);
      setShowMusicMessage(false);
    } catch (error) {
      console.error("Music playback error:", error);
      alert("Unable to play music. Please try again!");
    }
  };

  // Cut cake only after music has started
  const handleCutCake = () => {
    if (!musicStarted) {
      setShowMusicMessage(true);
      return;
    }

    setCut(true);
  };

  const celebrateAgain = () => {
    setCut(false);
  };

  return (
    <main className={`cake-page ${cut ? "celebration-active" : ""}`}>

      <audio
        ref={audioRef}
        loop
        preload="auto"
        src="/birthday-music.mp3"
      />

      {/* Music Button */}
      <button
        className="cake-music-button"
        onClick={toggleMusic}
        type="button"
      >
        {music ? "🔊 Music On" : "🎵 Play Music"}
      </button>

      {/* Background */}
      <div className="cake-background-stars">
        ✨　⭐　✨　💗　✨
      </div>

      <div className="cake-stars">✨ 🎀 ✨</div>

      {/* Confetti */}
      {cut && (
        <div className="confetti-container">
          {confettiPieces.map((piece) => (
            <span
              key={piece.id}
              className="confetti-piece"
              style={{
                left: piece.left,
                animationDelay: piece.delay,
                animationDuration: piece.duration,
                backgroundColor: piece.color,
              }}
            />
          ))}
        </div>
      )}

      {/* Floating Hearts */}
      {cut && (
        <div className="cake-floating-hearts">
          {floatingHearts.map((heart) => (
            <span
              key={heart.id}
              className="cake-floating-heart"
              style={{
                left: heart.left,
                animationDelay: heart.delay,
                animationDuration: `${heart.duration}s`,
              }}
            >
              {["❤️", "💕", "💖", "💗", "💝"][heart.id % 5]}
            </span>
          ))}
        </div>
      )}

      {/* Heading */}
      {!cut ? (
        <>
          <h1>Let's Celebrate! 🎂</h1>
          <p>Make a wish and get ready to cut your birthday cake!</p>
        </>
      ) : (
        <div className="cake-final-message">
          <h1>Happy Birthday PUSPA! ❤️</h1>
          <p>May all your beautiful dreams come true! ✨</p>
        </div>
      )}

      {/* Cake */}
      <div className={`cake-container ${cut ? "cake-cut" : ""}`}>

        <div className={`candles ${cut ? "candles-out" : ""}`}>
          <div className="candle">
            <span className="flame">🔥</span>
          </div>
          <div className="candle">
            <span className="flame">🔥</span>
          </div>
          <div className="candle">
            <span className="flame">🔥</span>
          </div>
        </div>

        <div className="new-cake">

          <div className="cake-tier cake-tier-top">
            <div className="tier-frosting">
              <span>🍓</span>
              <span>🍒</span>
              <span>🍓</span>
            </div>
            <div className="tier-decoration">♡　♡　♡</div>
          </div>

          <div className="cake-tier cake-tier-middle">
            <div className="tier-drips">
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="tier-decoration">
              ✦　♡　✦　♡　✦
            </div>
          </div>

          <div className="cake-tier cake-tier-bottom">
            <div className="bottom-berries">
              🍓　🍓　🍓
            </div>
            <div className="tier-decoration">
              ✨　♡　✨　♡　✨
            </div>
          </div>

          <div className="cake-plate" />

          <div className="cake-slice">
            <div className="slice-cream" />
            <div className="slice-sponge" />
            <div className="slice-strawberry">🍓</div>
          </div>

        </div>
      </div>

      {/* Birthday Wish */}
      {cut && (
        <div className="cake-wish">
          <h2>🎉 A Special Day For A Special Person! 🎉</h2>
          <p>
            Keep smiling, keep shining and may your life
            always be filled with happiness!
          </p>
          <div className="cake-hearts">
            ❤️ 💖 💕 ✨ 💗
          </div>
        </div>
      )}

      {/* Buttons */}
      {!cut ? (
        <button
          className="cut-cake-btn"
          onClick={handleCutCake}
          type="button"
        >
          🔪 Cut the Cake!
        </button>
      ) : (
        <div className="cake-buttons">
          <button
            className="cut-cake-btn"
            onClick={celebrateAgain}
            type="button"
          >
            🎂 Celebrate Again
          </button>

          <button
            className="cake-back-btn"
            onClick={onBack}
            type="button"
          >
            ❤️ Back to Birthday Page
          </button>
        </div>
      )}

      {!cut && (
        <button
          className="cake-back-btn"
          onClick={onBack}
          type="button"
        >
          ← Back
        </button>
      )}

      {/* Music Reminder Popup */}
      {showMusicMessage && (
        <div className="music-reminder-overlay">
          <div className="music-reminder-card">
            <div className="music-reminder-icon">🎵</div>

            <h2>Wait a Moment!</h2>

            <p>
              Before cutting this beautiful cake,
              let's play some birthday music! 🎂
            </p>

            <button
              className="play-first-button"
              onClick={handleStartMusic}
              type="button"
            >
              🎵 Play Music
            </button>

            <button
              className="not-now-button"
              onClick={() => setShowMusicMessage(false)}
              type="button"
            >
              Not Now
            </button>
          </div>
        </div>
      )}

    </main>
  );
}
