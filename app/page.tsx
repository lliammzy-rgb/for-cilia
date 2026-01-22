"use client";

import React from "react";

import { useState, useEffect, useCallback, useRef } from "react";

// ============================================
// 🎵 GANTI LINK LAGU DI SINI
// Replace with your chosen MP3 URL
// Use a direct link to an MP3 file, not YouTube URLs
// ============================================
const MUSIC_URL = "/CHRISYE - UNTUKKU (OFFICIAL AUDIO).mp3";

// ============================================
// 💌 PESAN UCAPAN ULANG TAHUN
// Birthday Message
// ============================================
const BIRTHDAY_MESSAGE = `Selamat ulang tahun, Ciliaa! Semoga hari-harimu selalu ceria seperti Snoopy yang sedang menari. Aku punya kejutan kecil disini cuma buat kamu. I love you to the moon and back!`;

// ============================================
// 👤 NAMA PENERIMA
// Recipient Name
// ============================================
const RECIPIENT_NAME = "Cilia";

export default function BirthdayPage() {
  const [gameStarted, setGameStarted] = useState(false);
  const [giftOpened, setGiftOpened] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [displayedText, setDisplayedText] = useState("");
  const [particles, setParticles] = useState<
    Array<{
      id: number;
      left: number;
      delay: number;
      size: number;
      type: "heart" | "square";
    }>
  >([]);
  const [explosionParticles, setExplosionParticles] = useState<
    Array<{ id: number; x: number; y: number; color: string }>
  >([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Generate pixel particles (hearts and squares)
  useEffect(() => {
    const newParticles = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 8,
      size: Math.random() * 8 + 6,
      type: Math.random() > 0.5 ? "heart" : ("square" as "heart" | "square"),
    }));
    setParticles(newParticles);
  }, []);

  // Typing animation effect
  useEffect(() => {
    if (showMessage) {
      let index = 0;
      const timer = setInterval(() => {
        if (index < BIRTHDAY_MESSAGE.length) {
          setDisplayedText(BIRTHDAY_MESSAGE.slice(0, index + 1));
          index++;
        } else {
          clearInterval(timer);
        }
      }, 50);
      return () => clearInterval(timer);
    }
  }, [showMessage]);

  // Play music
  const playMusic = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.volume = 1.0; // Set volume ke 100%
      audioRef.current.play().catch(() => {
        // Autoplay blocked
      });
    }
  }, []);

  // Set volume to 100% when audio loads
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 1.0;
    }
  }, []);

  // Start the experience
  const handleStart = () => {
    setGameStarted(true);
    playMusic();
  };

  // Create explosion particles
  const createExplosion = () => {
    const colors = ["#E74C3C", "#3498DB", "#F1C40F", "#FFFFFF"];
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: (Math.random() - 0.5) * 200,
      y: (Math.random() - 0.5) * 200,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
    setExplosionParticles(newParticles);
    setTimeout(() => setExplosionParticles([]), 1000);
  };

  const handleGiftClick = () => {
    if (!giftOpened) {
      createExplosion();
      setGiftOpened(true);
      setTimeout(() => setShowMessage(true), 1500);
    }
  };

  // Start Screen
  if (!gameStarted) {
    return (
      <main
        className="min-h-screen flex flex-col items-center justify-center cursor-pointer"
        onClick={handleStart}
        style={{
          background: "#000000",
          fontFamily: "'Press Start 2P', cursive",
        }}
      >
        <style>{`
          @keyframes blink {
            0%, 50% { opacity: 1; }
            51%, 100% { opacity: 0; }
          }
          
          .blink {
            animation: blink 1s step-end infinite;
          }
        `}</style>
        <link
          href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap"
          rel="stylesheet"
        />

        {/* CRT Scanline Effect */}
        <div
          className="fixed inset-0 pointer-events-none opacity-10"
          style={{
            background:
              "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)",
          }}
        />

        {/* Decorative Pixel Border */}
        <div className="absolute top-8 left-8 right-8 h-2 flex gap-2">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="flex-1 h-2"
              style={{ background: i % 2 === 0 ? "#E74C3C" : "#3498DB" }}
            />
          ))}
        </div>

        {/* Snoopy Pixel Art */}
        <div className="mb-8">
          <PixelSnoopySmall />
        </div>

        {/* Title */}
        <h1
          className="text-xl md:text-3xl mb-8 text-center px-4"
          style={{ color: "#E74C3C", textShadow: "4px 4px 0px #3498DB" }}
        >
          HAI CILIA
        </h1>
        <h2 className="text-sm md:text-lg mb-12" style={{ color: "#3498DB" }}>
          I'M SNOOPY
        </h2>

        {/* Press Start */}
        <p className="text-xs md:text-sm blink" style={{ color: "#FFFFFF" }}>
          TOUCH YOU SCREEN TO START
        </p>

        {/* Insert Coin Text */}
        <p className="text-xs mt-4 opacity-60" style={{ color: "#F1C40F" }}>
          - PLEASE PRESS ANYWHERE -
        </p>

        {/* Bottom Border */}
        <div className="absolute bottom-8 left-8 right-8 h-2 flex gap-2">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="flex-1 h-2"
              style={{ background: i % 2 === 0 ? "#3498DB" : "#E74C3C" }}
            />
          ))}
        </div>

        {/* Background Music */}
        <audio ref={audioRef} loop autoPlay>
          <source src={MUSIC_URL} type="audio/mpeg" />
        </audio>
      </main>
    );
  }

  return (
    <main
      className="min-h-screen overflow-hidden relative"
      style={{
        background: "#F8F4E3",
        fontFamily: "'Press Start 2P', cursive",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap"
        rel="stylesheet"
      />
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0) rotate(0deg); }
          25% { transform: translateX(-5px) rotate(-2deg); }
          75% { transform: translateX(5px) rotate(2deg); }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @keyframes pop {
          0% { transform: scale(0); opacity: 0; }
          50% { transform: scale(1.2); }
          100% { transform: scale(1); opacity: 1; }
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes particleFall {
          0% { transform: translateY(-100px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(360deg); opacity: 0.3; }
        }

        @keyframes explode {
          0% { transform: translate(0, 0) scale(1); opacity: 1; }
          100% { transform: translate(var(--x), var(--y)) scale(0); opacity: 0; }
        }

        @keyframes dance {
          0%, 100% { transform: translateY(0) rotate(-5deg); }
          25% { transform: translateY(-10px) rotate(5deg); }
          50% { transform: translateY(0) rotate(-5deg); }
          75% { transform: translateY(-10px) rotate(5deg); }
        }

        @keyframes sparkle {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.8); }
        }

        .gift-shake {
          animation: shake 0.5s ease-in-out infinite;
        }

        .snoopy-dance {
          animation: pop 0.8s ease-out forwards, dance 1s ease-in-out infinite 0.8s;
        }

        .message-fade {
          animation: fadeIn 1s ease-out forwards;
        }

        .particle-fall {
          animation: particleFall linear infinite;
        }

        .explode-particle {
          animation: explode 0.8s ease-out forwards;
        }

        .sparkle {
          animation: sparkle 1.5s ease-in-out infinite;
        }

        .float {
          animation: float 2s ease-in-out infinite;
        }
        
        .pixel-render {
          image-rendering: pixelated;
          image-rendering: crisp-edges;
        }
      `}</style>

      {/* Background Music */}
      <audio ref={audioRef} loop autoPlay>
        <source src={MUSIC_URL} type="audio/mpeg" />
      </audio>

      {/* Pixel Particle Rain (Hearts & Squares) */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute particle-fall"
            style={{
              left: `${particle.left}%`,
              animationDelay: `${particle.delay}s`,
              animationDuration: `${10 + Math.random() * 5}s`,
            }}
          >
            {particle.type === "heart" ? (
              <PixelHeart size={particle.size} />
            ) : (
              <PixelSquare size={particle.size} />
            )}
          </div>
        ))}
      </div>

      {/* Decorative Pixel Border Top */}
      <div className="absolute top-0 left-0 right-0 h-4 flex">
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="flex-1 h-4"
            style={{ background: i % 2 === 0 ? "#E74C3C" : "#3498DB" }}
          />
        ))}
      </div>

      {/* Woodstock Decoration */}
      <div className="absolute top-20 left-10 hidden md:block float">
        <PixelWoodstock />
      </div>
      <div
        className="absolute top-32 right-16 hidden md:block float"
        style={{ animationDelay: "0.5s" }}
      >
        <PixelWoodstock />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4 pt-12">
        {/* Title */}
        <div className="text-center mb-8">
          <h1
            className="text-lg md:text-3xl mb-4 sparkle"
            style={{ color: "#E74C3C", textShadow: "3px 3px 0px #3498DB" }}
          >
            HAPPY BIRTHDAY!
          </h1>
          <p className="text-xs md:text-sm" style={{ color: "#3498DB" }}>
            {RECIPIENT_NAME}
          </p>
        </div>

        {/* Gift Box with Explosion */}
        <div className="relative">
          {/* Explosion Particles */}
          {explosionParticles.map((p) => (
            <div
              key={p.id}
              className="absolute explode-particle w-3 h-3"
              style={
                {
                  "--x": `${p.x}px`,
                  "--y": `${p.y}px`,
                  background: p.color,
                  left: "50%",
                  top: "50%",
                } as React.CSSProperties
              }
            />
          ))}

          <div
            className={`relative cursor-pointer transition-all duration-300 ${
              giftOpened ? "" : "gift-shake hover:scale-110"
            }`}
            onClick={handleGiftClick}
            role="button"
            aria-label="Click to open gift"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && handleGiftClick()}
          >
            {!giftOpened ? (
              <div className="relative">
                <PixelGiftBox />
                <p
                  className="text-center mt-4 text-xs animate-pulse"
                  style={{ color: "#E74C3C" }}
                >
                  TAP TO OPEN!
                </p>
              </div>
            ) : (
              <div className="relative">
                <PixelGiftBoxOpen />

                {/* Dancing Snoopy with Balloons */}
                <div className="absolute -top-56 left-1/2 -translate-x-1/2 snoopy-dance">
                  <div className="relative">
                    {/* Balloons */}
                    <div className="absolute -top-24 left-1/2 -translate-x-1/2 flex gap-1">
                      <PixelBalloon color="#E74C3C" />
                      <PixelBalloon color="#3498DB" />
                      <PixelBalloon color="#F1C40F" />
                    </div>
                    {/* Snoopy */}
                    <PixelSnoopyDancing />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RPG Style Message Box */}
        {showMessage && (
          <div className="mt-20 max-w-md w-full message-fade px-4">
            {/* Message Box Frame */}
            <div
              className="relative"
              style={{
                background: "#1a1a2e",
                border: "4px solid #F8F4E3",
                boxShadow:
                  "inset 0 0 0 4px #3498DB, 8px 8px 0px rgba(0,0,0,0.3)",
                padding: "20px",
              }}
            >
              {/* Corner Decorations */}
              <div
                className="absolute -top-2 -left-2 w-4 h-4"
                style={{ background: "#E74C3C" }}
              />
              <div
                className="absolute -top-2 -right-2 w-4 h-4"
                style={{ background: "#E74C3C" }}
              />
              <div
                className="absolute -bottom-2 -left-2 w-4 h-4"
                style={{ background: "#E74C3C" }}
              />
              <div
                className="absolute -bottom-2 -right-2 w-4 h-4"
                style={{ background: "#E74C3C" }}
              />

              {/* Speaker Name */}
              <div
                className="absolute -top-4 left-4 px-2"
                style={{ background: "#1a1a2e", color: "#F1C40F" }}
              >
                <span className="text-xs">SNOOPY</span>
              </div>

              {/* Message Text */}
              <p
                className="text-xs leading-loose"
                style={{ color: "#F8F4E3", lineHeight: "2.5" }}
              >
                {displayedText}
                <span
                  className="animate-pulse ml-1"
                  style={{ color: "#E74C3C" }}
                >
                  ▼
                </span>
              </p>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="fixed bottom-8 left-0 right-0 flex justify-center gap-4">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className="sparkle text-lg"
              style={{ animationDelay: `${i * 0.3}s`, color: "#F1C40F" }}
            >
              ★
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Pixel Border */}
      <div className="absolute bottom-0 left-0 right-0 h-4 flex">
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="flex-1 h-4"
            style={{ background: i % 2 === 0 ? "#3498DB" : "#E74C3C" }}
          />
        ))}
      </div>
    </main>
  );
}

// ============================================
// PIXEL ART COMPONENTS
// ============================================

function PixelHeart({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <rect x="3" y="2" width="2" height="2" fill="#E74C3C" />
      <rect x="5" y="1" width="2" height="2" fill="#E74C3C" />
      <rect x="7" y="2" width="2" height="2" fill="#E74C3C" />
      <rect x="9" y="1" width="2" height="2" fill="#E74C3C" />
      <rect x="11" y="2" width="2" height="2" fill="#E74C3C" />
      <rect x="2" y="4" width="12" height="2" fill="#E74C3C" />
      <rect x="3" y="6" width="10" height="2" fill="#E74C3C" />
      <rect x="4" y="8" width="8" height="2" fill="#E74C3C" />
      <rect x="5" y="10" width="6" height="2" fill="#E74C3C" />
      <rect x="6" y="12" width="4" height="2" fill="#E74C3C" />
      <rect x="7" y="14" width="2" height="2" fill="#E74C3C" />
    </svg>
  );
}

function PixelSquare({ size = 10 }: { size?: number }) {
  const colors = ["#E74C3C", "#3498DB", "#F1C40F"];
  const color = colors[Math.floor(Math.random() * colors.length)];
  return (
    <svg width={size} height={size} viewBox="0 0 10 10" fill="none">
      <rect width="10" height="10" fill={color} />
    </svg>
  );
}

function PixelSnoopySmall() {
  return (
    <svg width="60" height="70" viewBox="0 0 60 70" fill="none">
      {/* Body */}
      <rect x="15" y="35" width="30" height="25" fill="white" />
      {/* Head */}
      <rect x="10" y="10" width="40" height="28" fill="white" />
      <rect x="15" y="5" width="30" height="10" fill="white" />
      {/* Ears */}
      <rect x="5" y="8" width="8" height="18" fill="#2C2C2C" />
      <rect x="47" y="8" width="8" height="18" fill="#2C2C2C" />
      {/* Eyes */}
      <rect x="22" y="15" width="4" height="4" fill="#2C2C2C" />
      <rect x="34" y="15" width="4" height="4" fill="#2C2C2C" />
      {/* Nose */}
      <rect x="42" y="22" width="8" height="6" fill="#2C2C2C" />
      {/* Collar */}
      <rect x="18" y="33" width="24" height="4" fill="#E74C3C" />
      {/* Feet */}
      <rect x="15" y="58" width="12" height="8" fill="white" />
      <rect x="33" y="58" width="12" height="8" fill="white" />
    </svg>
  );
}

function PixelWoodstock() {
  return (
    <svg width="30" height="35" viewBox="0 0 30 35" fill="none">
      {/* Body */}
      <rect x="8" y="15" width="14" height="12" fill="#F1C40F" />
      {/* Head */}
      <rect x="10" y="8" width="10" height="10" fill="#F1C40F" />
      {/* Beak */}
      <rect x="18" y="12" width="6" height="3" fill="#E67E22" />
      {/* Eye */}
      <rect x="14" y="10" width="3" height="3" fill="#2C2C2C" />
      {/* Hair/Feathers */}
      <rect x="12" y="4" width="2" height="5" fill="#F1C40F" />
      <rect x="15" y="3" width="2" height="6" fill="#F1C40F" />
      {/* Feet */}
      <rect x="10" y="27" width="3" height="5" fill="#E67E22" />
      <rect x="17" y="27" width="3" height="5" fill="#E67E22" />
      {/* Wing */}
      <rect x="5" y="17" width="5" height="6" fill="#F39C12" />
    </svg>
  );
}

function PixelGiftBox() {
  return (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
      {/* Lid */}
      <rect x="5" y="5" width="110" height="30" fill="#E74C3C" />
      <rect x="0" y="25" width="120" height="10" fill="#C0392B" />
      {/* Box */}
      <rect x="10" y="35" width="100" height="75" fill="#E74C3C" />
      <rect x="5" y="100" width="110" height="15" fill="#C0392B" />
      {/* Ribbon Horizontal */}
      <rect x="0" y="15" width="120" height="15" fill="#3498DB" />
      {/* Ribbon Vertical */}
      <rect x="50" y="5" width="20" height="110" fill="#3498DB" />
      {/* Bow */}
      <rect x="35" y="0" width="15" height="20" fill="#3498DB" />
      <rect x="70" y="0" width="15" height="20" fill="#3498DB" />
      <rect x="52" y="5" width="16" height="10" fill="#2980B9" />
      {/* Highlight */}
      <rect x="15" y="45" width="25" height="5" fill="#EC7063" opacity="0.6" />
      <rect x="15" y="55" width="15" height="5" fill="#EC7063" opacity="0.4" />
    </svg>
  );
}

function PixelGiftBoxOpen() {
  return (
    <svg width="120" height="80" viewBox="0 0 120 80" fill="none">
      {/* Open box */}
      <rect x="10" y="20" width="100" height="50" fill="#E74C3C" />
      <rect x="5" y="60" width="110" height="15" fill="#C0392B" />
      {/* Inside */}
      <rect x="15" y="25" width="90" height="35" fill="#FADBD8" />
      {/* Ribbon */}
      <rect x="50" y="20" width="20" height="55" fill="#3498DB" />
    </svg>
  );
}

function PixelBalloon({ color }: { color: string }) {
  return (
    <svg width="25" height="45" viewBox="0 0 25 45" fill="none">
      {/* Balloon */}
      <rect x="4" y="4" width="17" height="22" fill={color} />
      <rect x="8" y="0" width="9" height="4" fill={color} />
      <rect x="8" y="26" width="9" height="4" fill={color} />
      {/* Highlight */}
      <rect x="6" y="6" width="4" height="4" fill="white" opacity="0.5" />
      {/* Knot */}
      <rect x="10" y="30" width="5" height="3" fill={color} />
      {/* String */}
      <rect x="11" y="33" width="2" height="12" fill="#5D4E37" />
    </svg>
  );
}

function PixelSnoopyDancing() {
  return (
    <svg width="80" height="100" viewBox="0 0 80 100" fill="none">
      {/* Body */}
      <rect x="20" y="45" width="40" height="40" fill="white" />
      <rect x="25" y="40" width="30" height="10" fill="white" />

      {/* Head */}
      <rect x="15" y="10" width="50" height="32" fill="white" />
      <rect x="20" y="5" width="40" height="10" fill="white" />
      <rect x="25" y="0" width="30" height="8" fill="white" />

      {/* Ears */}
      <rect x="8" y="8" width="10" height="22" fill="#2C2C2C" />
      <rect x="62" y="8" width="10" height="22" fill="#2C2C2C" />

      {/* Eyes (happy/closed) */}
      <rect x="28" y="18" width="8" height="2" fill="#2C2C2C" />
      <rect x="44" y="18" width="8" height="2" fill="#2C2C2C" />

      {/* Nose */}
      <rect x="55" y="25" width="12" height="8" fill="#2C2C2C" />

      {/* Mouth (smile) */}
      <rect x="42" y="33" width="15" height="2" fill="#2C2C2C" />
      <rect x="55" y="30" width="2" height="5" fill="#2C2C2C" />

      {/* Blush */}
      <rect x="25" y="25" width="6" height="4" fill="#FADBD8" />
      <rect x="50" y="25" width="6" height="4" fill="#FADBD8" />

      {/* Collar */}
      <rect x="25" y="43" width="30" height="5" fill="#E74C3C" />

      {/* Arms raised (holding balloons) */}
      <rect x="12" y="45" width="10" height="8" fill="white" />
      <rect x="8" y="38" width="8" height="10" fill="white" />
      <rect x="58" y="45" width="10" height="8" fill="white" />
      <rect x="64" y="38" width="8" height="10" fill="white" />

      {/* Feet (dancing pose) */}
      <rect x="18" y="82" width="15" height="10" fill="white" />
      <rect x="47" y="82" width="15" height="10" fill="white" />

      {/* Belly */}
      <rect x="28" y="55" width="24" height="18" fill="#F5F5F5" />
    </svg>
  );
}
