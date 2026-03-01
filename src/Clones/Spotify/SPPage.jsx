import { useState, useEffect, useRef, useCallback } from "react";

// ── Data ─────────────────────────────────────────────────────────────────────
const TRACKS = [
  {
    id: 1,
    title: "Blinding Lights",
    artist: "The Weeknd",
    album: "After Hours",
    duration: 200,
    genre: "Pop",
    color1: "#1a0a2e",
    color2: "#6b0f1a",
    accent: "#ff6b9d",
    cover: "⬡",
  },
  {
    id: 2,
    title: "As It Was",
    artist: "Harry Styles",
    album: "Harry's House",
    duration: 167,
    genre: "Indie Pop",
    color1: "#0a1a2e",
    color2: "#0f3a6b",
    accent: "#6bd4ff",
    cover: "◈",
  },
  {
    id: 3,
    title: "Levitating",
    artist: "Dua Lipa",
    album: "Future Nostalgia",
    duration: 203,
    genre: "Dance Pop",
    color1: "#1a1a0a",
    color2: "#3a6b0f",
    accent: "#c6ff6b",
    cover: "✦",
  },
  {
    id: 4,
    title: "Stay",
    artist: "The Kid LAROI",
    album: "F*CK LOVE 3",
    duration: 141,
    genre: "Hip-Hop",
    color1: "#2e0a0a",
    color2: "#6b1a0f",
    accent: "#ffaa6b",
    cover: "⬤",
  },
  {
    id: 5,
    title: "Heat Waves",
    artist: "Glass Animals",
    album: "Dreamland",
    duration: 238,
    genre: "Indie",
    color1: "#0a2e1a",
    color2: "#0f6b3a",
    accent: "#6bffcc",
    cover: "◎",
  },
  {
    id: 6,
    title: "Peaches",
    artist: "Justin Bieber",
    album: "Justice",
    duration: 198,
    genre: "R&B",
    color1: "#2e1a0a",
    color2: "#6b3a0f",
    accent: "#ffd96b",
    cover: "⟡",
  },
  {
    id: 7,
    title: "good 4 u",
    artist: "Olivia Rodrigo",
    album: "SOUR",
    duration: 178,
    genre: "Pop Rock",
    color1: "#1a0a2e",
    color2: "#3a0f6b",
    accent: "#c06bff",
    cover: "▲",
  },
  {
    id: 8,
    title: "Montero",
    artist: "Lil Nas X",
    album: "Montero",
    duration: 137,
    genre: "Pop Rap",
    color1: "#2e0a1a",
    color2: "#6b0f4a",
    accent: "#ff6be8",
    cover: "◆",
  },
  {
    id: 9,
    title: "Bad Habits",
    artist: "Ed Sheeran",
    album: "=",
    duration: 231,
    genre: "Pop",
    color1: "#0a0a2e",
    color2: "#1a1a7a",
    accent: "#6b8fff",
    cover: "★",
  },
  {
    id: 10,
    title: "Industry Baby",
    artist: "Lil Nas X",
    album: "Montero",
    duration: 212,
    genre: "Pop Rap",
    color1: "#2e2a0a",
    color2: "#6b600f",
    accent: "#ffe46b",
    cover: "⬟",
  },
  {
    id: 11,
    title: "Cold Brew Summer",
    artist: "NovaBrew × ChameleonADS",
    album: "☕ AD",
    duration: 30,
    genre: "Ad",
    color1: "#0a2e1a",
    color2: "#1a6b3a",
    accent: "#6EE7B7",
    cover: "✦",
    isAd: true,
  },
  {
    id: 12,
    title: "Save The Night",
    artist: "Doja Cat",
    album: "Planet Her",
    duration: 184,
    genre: "R&B",
    color1: "#2e0a2e",
    color2: "#6b0f6b",
    accent: "#ff6bff",
    cover: "⬡",
  },
];

const PLAYLISTS = [
  {
    id: 1,
    name: "Liked Songs",
    count: 184,
    tracks: [1, 2, 3, 4, 5],
    color: "#4a3fff",
  },
  {
    id: 2,
    name: "Chill Vibes",
    count: 42,
    tracks: [2, 5, 9, 12],
    color: "#3fa87e",
  },
  {
    id: 3,
    name: "Workout Bangers",
    count: 67,
    tracks: [1, 4, 7, 8, 10],
    color: "#ff6b35",
  },
  {
    id: 4,
    name: "Late Night Drive",
    count: 29,
    tracks: [3, 6, 9, 11, 12],
    color: "#9b59b6",
  },
  {
    id: 5,
    name: "Top Hits 2024",
    count: 50,
    tracks: [1, 2, 3, 4, 5, 6, 7],
    color: "#e74c3c",
  },
];

const FEATURED = [
  {
    title: "Today's Top Hits",
    desc: "The hottest tracks right now",
    tracks: [1, 2, 3, 4],
    color: "#1a0a4e",
    accent: "#ff6b9d",
  },
  {
    title: "Chill Hits",
    desc: "Kick back to the best new music",
    tracks: [2, 5, 9],
    color: "#0a2e1a",
    accent: "#6bffcc",
  },
  {
    title: "RapCaviar",
    desc: "Music that defines the moment",
    tracks: [4, 7, 8, 10],
    color: "#2e0a0a",
    accent: "#ffd96b",
  },
];

function fmt(s) {
  const m = Math.floor(s / 60),
    ss = Math.floor(s % 60);
  return `${m}:${ss.toString().padStart(2, "0")}`;
}

// ── Cover Art ─────────────────────────────────────────────────────────────────
function CoverArt({ track, size = 48, radius = 10, spinning = false }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        flexShrink: 0,
        background: `linear-gradient(135deg, ${track.color1}, ${track.color2})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: size * 0.38,
        color: track.accent,
        boxShadow: `0 4px 20px ${track.accent}35`,
        animation: spinning ? "spin 8s linear infinite" : "none",
        transition: "box-shadow 0.3s",
      }}
    >
      {track.cover}
    </div>
  );
}

// ── Sound Bars Visualizer ─────────────────────────────────────────────────────
function SoundBars({ accent, playing }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        gap: "2px",
        height: "14px",
      }}
    >
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          style={{
            width: "3px",
            borderRadius: "2px",
            background: accent,
            animation: playing
              ? `bar${i} ${0.5 + i * 0.15}s ease-in-out infinite alternate`
              : "none",
            height: playing ? `${50 + i * 15}%` : "30%",
            transition: "height 0.3s",
          }}
        />
      ))}
    </div>
  );
}

// ── Ad Overlay ────────────────────────────────────────────────────────────────
function AdOverlay({ track, onSkip, timeLeft }) {
  return (
    <div
      style={{
        position: "fixed",
        bottom: "80px",
        right: "24px",
        zIndex: 200,
        animation: "slideIn 0.4s cubic-bezier(0.23,1,0.32,1) forwards",
      }}
    >
      <div
        style={{
          background: "rgba(8,10,14,0.96)",
          backdropFilter: "blur(24px)",
          border: `1px solid ${track.accent}40`,
          borderRadius: "16px",
          overflow: "hidden",
          width: "300px",
          boxShadow: `0 16px 48px rgba(0,0,0,0.7), 0 0 30px ${track.accent}20`,
        }}
      >
        {/* Ad header */}
        <div
          style={{
            padding: "8px 14px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: `${track.accent}12`,
            borderBottom: `1px solid ${track.accent}20`,
          }}
        >
          <span
            style={{
              fontSize: "10px",
              fontWeight: 700,
              color: track.accent,
              letterSpacing: "0.1em",
            }}
          >
            ✦ ChameleonADS AI — NATIVE AD
          </span>
          <span style={{ fontSize: "10px", color: "rgba(255,255,255,0.35)" }}>
            :{String(timeLeft).padStart(2, "0")}
          </span>
        </div>
        {/* Content */}
        <div
          style={{
            padding: "14px",
            display: "flex",
            gap: "12px",
            alignItems: "center",
          }}
        >
          <CoverArt track={track} size={52} radius={10} />
          <div>
            <div style={{ fontSize: "13px", fontWeight: 700, color: "#fff" }}>
              {track.title}
            </div>
            <div
              style={{
                fontSize: "11px",
                color: track.accent,
                marginTop: "2px",
              }}
            >
              {track.artist}
            </div>
            <div
              style={{
                fontSize: "10px",
                color: "rgba(255,255,255,0.3)",
                marginTop: "2px",
              }}
            >
              Tone-matched to your music ✓
            </div>
          </div>
        </div>
        <div style={{ padding: "0 14px 14px", display: "flex", gap: "8px" }}>
          <button
            style={{
              flex: 1,
              padding: "8px",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "11px",
              fontWeight: 600,
              background: `linear-gradient(135deg, ${track.accent}, #3B82F6)`,
              border: "none",
              color: "#000",
            }}
          >
            Shop NovaBrew →
          </button>
          <button
            onClick={onSkip}
            style={{
              padding: "8px 12px",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "11px",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "rgba(255,255,255,0.45)",
            }}
          >
            Skip
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Track Row ─────────────────────────────────────────────────────────────────
function TrackRow({ track, index, isPlaying, isCurrent, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "14px",
        padding: "8px 16px",
        borderRadius: "8px",
        cursor: "pointer",
        background: isCurrent
          ? "rgba(255,255,255,0.06)"
          : hov
            ? "rgba(255,255,255,0.04)"
            : "transparent",
        transition: "background 0.15s",
      }}
    >
      <div style={{ width: "20px", textAlign: "center", flexShrink: 0 }}>
        {isCurrent && isPlaying ? (
          <SoundBars accent={track.accent} playing={true} />
        ) : (
          <span
            style={{
              fontSize: "13px",
              color: isCurrent
                ? track.accent
                : hov
                  ? "#fff"
                  : "rgba(255,255,255,0.4)",
              fontWeight: isCurrent ? 700 : 400,
            }}
          >
            {hov && !isCurrent ? "▶" : index + 1}
          </span>
        )}
      </div>
      <CoverArt track={track} size={40} radius={6} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontSize: "14px",
            fontWeight: isCurrent ? 600 : 400,
            color: isCurrent ? track.accent : "#fff",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          {track.title}
          {track.isAd && (
            <span
              style={{
                fontSize: "9px",
                background: `${track.accent}20`,
                color: track.accent,
                border: `1px solid ${track.accent}30`,
                padding: "1px 6px",
                borderRadius: "99px",
                fontWeight: 700,
              }}
            >
              AD
            </span>
          )}
        </div>
        <div
          style={{
            fontSize: "12px",
            color: "rgba(255,255,255,0.4)",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {track.artist}
        </div>
      </div>
      <div
        style={{
          fontSize: "12px",
          color: "rgba(255,255,255,0.35)",
          flexShrink: 0,
        }}
      >
        {fmt(track.duration)}
      </div>
    </div>
  );
}

// ── Progress Bar with Ad Marker ───────────────────────────────────────────────
function ProgressBarWithAd({
  progress,
  duration,
  adPosition,
  accent,
  onChange,
  compact = false,
}) {
  const [hov, setHov] = useState(false);
  const pct = duration > 0 ? (progress / duration) * 100 : 0;
  const adPct =
    adPosition !== null && duration > 0 ? (adPosition / duration) * 100 : null;
  const isPast = adPosition !== null && progress >= adPosition;

  // label position: clamp so it never overflows
  const labelLeft = adPct !== null ? Math.min(Math.max(adPct, 4), 92) : null;

  return (
    <div style={{ width: "100%" }}>
      <div
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          position: "relative",
          height: compact ? "14px" : "18px",
          display: "flex",
          alignItems: "center",
          cursor: "pointer",
        }}
      >
        {/* Track */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            height: compact ? "3px" : "4px",
            borderRadius: "99px",
            background: "rgba(255,255,255,0.15)",
            overflow: "visible",
          }}
        >
          {/* Played */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              bottom: 0,
              width: `${pct}%`,
              background: hov
                ? "#fff"
                : compact
                  ? "rgba(255,255,255,0.8)"
                  : accent,
              borderRadius: "99px",
              transition: "background 0.2s",
            }}
          />

          {/* Ad region highlight — from adPosition to end (faint tint) */}
          {adPct !== null && !isPast && (
            <div
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                left: `${adPct}%`,
                right: 0,
                background: "rgba(110,231,183,0.18)",
                borderRadius: "0 99px 99px 0",
              }}
            />
          )}

          {/* Ad marker line */}
          {adPct !== null && (
            <div
              style={{
                position: "absolute",
                left: `${adPct}%`,
                top: compact ? "-3px" : "-4px",
                bottom: compact ? "-3px" : "-4px",
                width: "2px",
                transform: "translateX(-50%)",
                background: isPast ? "rgba(110,231,183,0.35)" : "#6EE7B7",
                borderRadius: "99px",
                boxShadow: isPast
                  ? "none"
                  : "0 0 6px rgba(110,231,183,0.8), 0 0 12px rgba(110,231,183,0.4)",
                transition: "background 0.4s, box-shadow 0.4s",
              }}
            />
          )}

          {/* Ad diamond marker head */}
          {adPct !== null && (
            <div
              style={{
                position: "absolute",
                left: `${adPct}%`,
                top: "50%",
                transform: "translate(-50%, -50%) rotate(45deg)",
                width: compact ? "7px" : "8px",
                height: compact ? "7px" : "8px",
                background: isPast ? "rgba(110,231,183,0.3)" : "#6EE7B7",
                boxShadow: isPast ? "none" : "0 0 8px rgba(110,231,183,0.9)",
                borderRadius: "2px",
                transition: "background 0.4s, box-shadow 0.4s",
                zIndex: 2,
              }}
            />
          )}

          {/* Playhead dot */}
          <div
            style={{
              position: "absolute",
              left: `${pct}%`,
              top: "50%",
              transform: "translate(-50%, -50%)",
              width: compact ? "10px" : "12px",
              height: compact ? "10px" : "12px",
              borderRadius: "50%",
              background: "#fff",
              boxShadow: "0 0 6px rgba(0,0,0,0.5)",
              opacity: hov ? 1 : 0,
              transition: "opacity 0.15s",
              zIndex: 3,
            }}
          />
        </div>

        {/* Invisible range input on top */}
        <input
          type="range"
          min={0}
          max={duration}
          value={progress}
          onChange={(e) => onChange(Number(e.target.value))}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            opacity: 0,
            cursor: "pointer",
            zIndex: 4,
            margin: 0,
          }}
        />
      </div>

      {/* Ad label below bar */}
      {adPct !== null && !compact && (
        <div
          style={{
            position: "relative",
            height: "16px",
            marginTop: "2px",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: `${labelLeft}%`,
              transform: "translateX(-50%)",
              display: "flex",
              alignItems: "center",
              gap: "3px",
              fontSize: "9px",
              fontWeight: 700,
              letterSpacing: "0.06em",
              color: isPast ? "rgba(110,231,183,0.35)" : "#6EE7B7",
              whiteSpace: "nowrap",
              transition: "color 0.4s",
            }}
          >
            <span
              style={{
                width: "5px",
                height: "5px",
                borderRadius: "1px",
                background: isPast ? "rgba(110,231,183,0.35)" : "#6EE7B7",
                display: "inline-block",
                transform: "rotate(45deg)",
                transition: "background 0.4s",
              }}
            />
            {isPast ? "Ad played" : `Ad · ${fmt(adPosition)}`}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Main App ──────────────────────────────────────────────────────────────────
export default function SpotifyClone() {
  const [currentTrack, setCurrentTrack] = useState(TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(80);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [liked, setLiked] = useState(new Set([1, 3, 5]));
  const [activePlaylist, setActivePlaylist] = useState(null);
  const [activeNav, setActiveNav] = useState("home");
  const [showAd, setShowAd] = useState(false);
  const [adTimeLeft, setAdTimeLeft] = useState(30);
  const [queue, setQueue] = useState(TRACKS.slice(0, 8));
  const [search, setSearch] = useState("");

  const intervalRef = useRef(null);
  const adRef = useRef(null);
  const adTriggeredRef = useRef(false);
  const adTrack = TRACKS.find((t) => t.isAd);

  // assign a random ad break position when a new track starts
  // "middle" = 40–60% through, "end" = 82–92% through
  const getAdPosition = (track) => {
    if (track.isAd) return null;
    const type = Math.random() > 0.5 ? "middle" : "end";
    const pct =
      type === "middle"
        ? 0.4 + Math.random() * 0.2 // 40–60%
        : 0.82 + Math.random() * 0.1; // 82–92%
    return Math.floor(track.duration * pct);
  };

  const [adPosition, setAdPosition] = useState(() => getAdPosition(TRACKS[0]));

  // Progress tick
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setProgress((p) => {
          const next = p + 1;
          // trigger ad when we hit the marker position
          if (
            adPosition !== null &&
            !adTriggeredRef.current &&
            next >= adPosition &&
            p < adPosition
          ) {
            adTriggeredRef.current = true;
            setTimeout(() => {
              setShowAd(true);
              setAdTimeLeft(30);
            }, 0);
          }
          if (next >= currentTrack.duration) {
            handleNext();
            return 0;
          }
          return next;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isPlaying, currentTrack, adPosition]);

  // Ad countdown
  useEffect(() => {
    if (showAd) {
      adRef.current = setInterval(() => {
        setAdTimeLeft((t) => {
          if (t <= 1) {
            setShowAd(false);
            return 30;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => clearInterval(adRef.current);
  }, [showAd]);

  const playTrack = (track) => {
    setCurrentTrack(track);
    setProgress(0);
    setIsPlaying(true);
    const pos = getAdPosition(track);
    setAdPosition(pos);
    adTriggeredRef.current = false;
  };

  const handleNext = useCallback(() => {
    const idx = queue.findIndex((t) => t.id === currentTrack.id);
    const nextIdx = shuffle
      ? Math.floor(Math.random() * queue.length)
      : (idx + 1) % queue.length;
    playTrack(queue[nextIdx]);
  }, [currentTrack, queue, shuffle]);

  const handlePrev = () => {
    if (progress > 3) {
      setProgress(0);
      return;
    }
    const idx = queue.findIndex((t) => t.id === currentTrack.id);
    const prevIdx = (idx - 1 + queue.length) % queue.length;
    playTrack(queue[prevIdx]);
  };

  const toggleLike = (id) => {
    setLiked((s) => {
      const n = new Set(s);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  };

  const openPlaylist = (pl) => {
    setActivePlaylist(pl);
    setActiveNav("playlist");
    setQueue(
      pl.tracks.map((id) => TRACKS.find((t) => t.id === id)).filter(Boolean),
    );
  };

  const displayTracks =
    activeNav === "playlist" && activePlaylist
      ? activePlaylist.tracks
          .map((id) => TRACKS.find((t) => t.id === id))
          .filter(Boolean)
      : activeNav === "search" && search
        ? TRACKS.filter(
            (t) =>
              t.title.toLowerCase().includes(search.toLowerCase()) ||
              t.artist.toLowerCase().includes(search.toLowerCase()),
          )
        : TRACKS.filter((t) => !t.isAd);

  const bgColor1 = currentTrack.color1;
  const bgColor2 = currentTrack.color2;

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "#0a0a0a",
        color: "#fff",
        fontFamily: "'DM Sans', sans-serif",
        overflow: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes bar1 { from{height:20%} to{height:90%} }
        @keyframes bar2 { from{height:50%} to{height:30%} }
        @keyframes bar3 { from{height:30%} to{height:100%} }
        @keyframes bar4 { from{height:70%} to{height:20%} }
        @keyframes fadeIn { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
        @keyframes slideIn { from{opacity:0;transform:translateX(20px)} to{opacity:1;transform:translateX(0)} }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 99px; }
        input[type=range] { -webkit-appearance:none; appearance:none; height:4px; border-radius:99px; outline:none; cursor:pointer; }
        input[type=range]::-webkit-slider-thumb { -webkit-appearance:none; width:12px; height:12px; border-radius:50%; background:#fff; cursor:pointer; opacity:0; transition:opacity 0.15s; }
        .range-wrap:hover input[type=range]::-webkit-slider-thumb { opacity:1; }
        button { outline:none; font-family:'DM Sans',sans-serif; border:none; cursor:pointer; }
      `}</style>

      {/* ── Body: Sidebar + Main ── */}
      <div
        style={{
          flex: 1,
          display: "flex",
          overflow: "hidden",
          gap: "8px",
          padding: "8px 8px 0",
        }}
      >
        {/* ── LEFT SIDEBAR ── */}
        <div
          style={{
            width: "260px",
            flexShrink: 0,
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          {/* Logo + Nav */}
          <div
            style={{
              background: "#111",
              borderRadius: "10px",
              padding: "16px",
            }}
          >
            {/* Logo */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginBottom: "20px",
              }}
            >
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #1DB954, #0a8c3a)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "16px",
                }}
              >
                ♫
              </div>
              <span
                style={{
                  fontSize: "16px",
                  fontWeight: 800,
                  color: "#fff",
                  fontFamily: "'Sora', sans-serif",
                  letterSpacing: "-0.02em",
                }}
              >
                Streamify
              </span>
            </div>

            {/* Nav */}
            {[
              { id: "home", icon: "⌂", label: "Home" },
              { id: "search", icon: "⌕", label: "Search" },
            ].map((n) => (
              <button
                key={n.id}
                onClick={() => setActiveNav(n.id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "8px",
                  marginBottom: "2px",
                  background:
                    activeNav === n.id
                      ? "rgba(255,255,255,0.1)"
                      : "transparent",
                  color: activeNav === n.id ? "#fff" : "rgba(255,255,255,0.55)",
                  fontSize: "14px",
                  fontWeight: activeNav === n.id ? 600 : 400,
                  transition: "all 0.15s",
                }}
                onMouseEnter={(e) => {
                  if (activeNav !== n.id) e.currentTarget.style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  if (activeNav !== n.id)
                    e.currentTarget.style.color = "rgba(255,255,255,0.55)";
                }}
              >
                <span
                  style={{
                    fontSize: "18px",
                    width: "22px",
                    textAlign: "center",
                  }}
                >
                  {n.icon}
                </span>
                {n.label}
              </button>
            ))}
          </div>

          {/* Library */}
          <div
            style={{
              flex: 1,
              background: "#111",
              borderRadius: "10px",
              padding: "16px",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "16px",
              }}
            >
              <span
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "rgba(255,255,255,0.6)",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <span style={{ fontSize: "17px" }}>▤</span> Your Library
              </span>
              <button
                style={{
                  width: "28px",
                  height: "28px",
                  borderRadius: "50%",
                  background: "transparent",
                  color: "rgba(255,255,255,0.5)",
                  fontSize: "20px",
                  lineHeight: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.1)";
                  e.currentTarget.style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "rgba(255,255,255,0.5)";
                }}
              >
                +
              </button>
            </div>
            <div style={{ flex: 1, overflowY: "auto" }}>
              {PLAYLISTS.map((pl) => (
                <div
                  key={pl.id}
                  onClick={() => openPlaylist(pl)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "8px 10px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    transition: "background 0.15s",
                    background:
                      activePlaylist?.id === pl.id
                        ? "rgba(255,255,255,0.08)"
                        : "transparent",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background =
                      "rgba(255,255,255,0.06)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background =
                      activePlaylist?.id === pl.id
                        ? "rgba(255,255,255,0.08)"
                        : "transparent")
                  }
                >
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "6px",
                      flexShrink: 0,
                      background: `${pl.color}30`,
                      border: `1px solid ${pl.color}50`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "18px",
                      color: pl.color,
                    }}
                  >
                    ♫
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: "13.5px",
                        fontWeight: 500,
                        color: "#fff",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {pl.name}
                    </div>
                    <div
                      style={{
                        fontSize: "11px",
                        color: "rgba(255,255,255,0.4)",
                        marginTop: "1px",
                      }}
                    >
                      Playlist · {pl.count} songs
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── MAIN CONTENT ── */}
        <div
          style={{
            flex: 1,
            borderRadius: "10px",
            overflow: "hidden",
            position: "relative",
            background: `linear-gradient(180deg, ${bgColor1} 0%, ${bgColor2} 30%, #111 60%)`,
            transition: "background 0.8s ease",
          }}
        >
          <div style={{ height: "100%", overflowY: "auto", padding: "24px" }}>
            {/* Search bar */}
            {activeNav === "search" && (
              <div style={{ marginBottom: "24px" }}>
                <div style={{ position: "relative" }}>
                  <span
                    style={{
                      position: "absolute",
                      left: "14px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "rgba(255,255,255,0.4)",
                      fontSize: "16px",
                    }}
                  >
                    ⌕
                  </span>
                  <input
                    autoFocus
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="What do you want to listen to?"
                    style={{
                      width: "100%",
                      background: "rgba(255,255,255,0.1)",
                      border: "1px solid rgba(255,255,255,0.15)",
                      borderRadius: "10px",
                      padding: "12px 16px 12px 40px",
                      color: "#fff",
                      fontSize: "15px",
                      outline: "none",
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                  />
                </div>
              </div>
            )}

            {/* Featured (home only) */}
            {activeNav === "home" && (
              <>
                <div
                  style={{ display: "flex", gap: "14px", marginBottom: "32px" }}
                >
                  {["Good morning", "Good afternoon", "Good evening"]
                    .slice(0, 3)
                    .map(
                      (g, i) =>
                        i === 0 && (
                          <div
                            key={i}
                            style={{
                              flex: 1,
                              padding: "12px 16px",
                              borderRadius: "8px",
                              cursor: "pointer",
                              background: "rgba(255,255,255,0.1)",
                              display: "flex",
                              alignItems: "center",
                              gap: "12px",
                              transition: "background 0.2s",
                            }}
                            onMouseEnter={(e) =>
                              (e.currentTarget.style.background =
                                "rgba(255,255,255,0.18)")
                            }
                            onMouseLeave={(e) =>
                              (e.currentTarget.style.background =
                                "rgba(255,255,255,0.1)")
                            }
                          >
                            <div
                              style={{
                                width: "48px",
                                height: "48px",
                                borderRadius: "6px",
                                background:
                                  "linear-gradient(135deg,#4a3fff,#9b59b6)",
                                flexShrink: 0,
                              }}
                            />
                            <span style={{ fontSize: "14px", fontWeight: 700 }}>
                              Liked Songs
                            </span>
                          </div>
                        ),
                    )}
                  {FEATURED.map((f, i) => (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        padding: "12px 16px",
                        borderRadius: "8px",
                        cursor: "pointer",
                        background: "rgba(255,255,255,0.08)",
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        transition: "background 0.2s",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.background =
                          "rgba(255,255,255,0.15)")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.background =
                          "rgba(255,255,255,0.08)")
                      }
                    >
                      <div
                        style={{
                          width: "48px",
                          height: "48px",
                          borderRadius: "6px",
                          background: `${f.accent}30`,
                          flexShrink: 0,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "20px",
                          color: f.accent,
                        }}
                      >
                        ♫
                      </div>
                      <span style={{ fontSize: "13px", fontWeight: 600 }}>
                        {f.title}
                      </span>
                    </div>
                  ))}
                </div>

                <h2
                  style={{
                    fontSize: "22px",
                    fontWeight: 800,
                    color: "#fff",
                    fontFamily: "'Sora',sans-serif",
                    marginBottom: "18px",
                  }}
                >
                  Trending Now
                </h2>
              </>
            )}

            {/* Playlist header */}
            {activeNav === "playlist" && activePlaylist && (
              <div
                style={{
                  display: "flex",
                  gap: "24px",
                  alignItems: "flex-end",
                  marginBottom: "32px",
                  animation: "fadeIn 0.4s ease forwards",
                }}
              >
                <div
                  style={{
                    width: "180px",
                    height: "180px",
                    borderRadius: "10px",
                    flexShrink: 0,
                    background: `${activePlaylist.color}30`,
                    border: `1px solid ${activePlaylist.color}40`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "72px",
                    color: activePlaylist.color,
                    boxShadow: `0 16px 48px ${activePlaylist.color}35`,
                  }}
                >
                  ♫
                </div>
                <div>
                  <div
                    style={{
                      fontSize: "11px",
                      fontWeight: 700,
                      color: "rgba(255,255,255,0.5)",
                      letterSpacing: "0.12em",
                      marginBottom: "6px",
                    }}
                  >
                    PLAYLIST
                  </div>
                  <h1
                    style={{
                      fontSize: "44px",
                      fontWeight: 800,
                      color: "#fff",
                      fontFamily: "'Sora',sans-serif",
                      lineHeight: 1.1,
                      marginBottom: "12px",
                    }}
                  >
                    {activePlaylist.name}
                  </h1>
                  <div
                    style={{ fontSize: "13px", color: "rgba(255,255,255,0.5)" }}
                  >
                    {activePlaylist.count} songs
                  </div>
                  <div
                    style={{ display: "flex", gap: "12px", marginTop: "20px" }}
                  >
                    <button
                      onClick={() => {
                        setQueue(
                          activePlaylist.tracks
                            .map((id) => TRACKS.find((t) => t.id === id))
                            .filter(Boolean),
                        );
                        playTrack(
                          TRACKS.find((t) => t.id === activePlaylist.tracks[0]),
                        );
                      }}
                      style={{
                        width: "54px",
                        height: "54px",
                        borderRadius: "50%",
                        background: "#1DB954",
                        color: "#000",
                        fontSize: "22px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 4px 20px rgba(29,185,84,0.5)",
                        transition: "transform 0.15s, box-shadow 0.15s",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "scale(1.06)";
                        e.currentTarget.style.boxShadow =
                          "0 6px 28px rgba(29,185,84,0.6)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "scale(1)";
                        e.currentTarget.style.boxShadow =
                          "0 4px 20px rgba(29,185,84,0.5)";
                      }}
                    >
                      ▶
                    </button>
                    <button
                      onClick={() => setShuffle((s) => !s)}
                      style={{
                        width: "54px",
                        height: "54px",
                        borderRadius: "50%",
                        fontSize: "20px",
                        background: shuffle
                          ? "rgba(29,185,84,0.2)"
                          : "rgba(255,255,255,0.08)",
                        color: shuffle ? "#1DB954" : "rgba(255,255,255,0.6)",
                        transition: "all 0.2s",
                      }}
                    >
                      ⇄
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Track list */}
            <div style={{ animation: "fadeIn 0.4s ease forwards" }}>
              {/* Header row */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  padding: "8px 16px",
                  borderBottom: "1px solid rgba(255,255,255,0.07)",
                  marginBottom: "8px",
                }}
              >
                <span
                  style={{
                    width: "20px",
                    textAlign: "center",
                    fontSize: "12px",
                    color: "rgba(255,255,255,0.4)",
                  }}
                >
                  #
                </span>
                <div style={{ width: "40px", flexShrink: 0 }} />
                <span
                  style={{
                    flex: 1,
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    color: "rgba(255,255,255,0.4)",
                    textTransform: "uppercase",
                  }}
                >
                  Title
                </span>
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    color: "rgba(255,255,255,0.4)",
                    textTransform: "uppercase",
                  }}
                >
                  ⏱
                </span>
              </div>

              {displayTracks.map((track, i) => (
                <TrackRow
                  key={track.id}
                  track={track}
                  index={i}
                  isPlaying={isPlaying}
                  isCurrent={currentTrack.id === track.id}
                  onClick={() => playTrack(track)}
                />
              ))}

              {displayTracks.length === 0 && (
                <div
                  style={{
                    textAlign: "center",
                    padding: "60px 0",
                    color: "rgba(255,255,255,0.3)",
                    fontSize: "14px",
                  }}
                >
                  No results found for "{search}"
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ── RIGHT PANEL: Now Playing ── */}
        <div
          style={{
            width: "280px",
            flexShrink: 0,
            background: "#111",
            borderRadius: "10px",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            gap: "0",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.1em",
              color: "rgba(255,255,255,0.4)",
              textTransform: "uppercase",
              marginBottom: "20px",
            }}
          >
            Now Playing
          </div>

          {/* Big album art */}
          <div style={{ position: "relative", marginBottom: "20px" }}>
            <div
              style={{
                width: "100%",
                aspectRatio: "1",
                borderRadius: "14px",
                background: `linear-gradient(135deg, ${currentTrack.color1}, ${currentTrack.color2})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "80px",
                color: currentTrack.accent,
                boxShadow: `0 12px 40px ${currentTrack.accent}40`,
                transition: "all 0.5s ease",
                animation: isPlaying ? "none" : "none",
              }}
            >
              {currentTrack.cover}
            </div>
            {/* Vinyl glow */}
            <div
              style={{
                position: "absolute",
                inset: "-6px",
                borderRadius: "20px",
                background: `radial-gradient(circle, ${currentTrack.accent}20 0%, transparent 70%)`,
                pointerEvents: "none",
                opacity: isPlaying ? 1 : 0,
                transition: "opacity 0.5s",
              }}
            />
          </div>

          {/* Track info */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "18px",
            }}
          >
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  fontSize: "16px",
                  fontWeight: 700,
                  color: "#fff",
                  fontFamily: "'Sora',sans-serif",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {currentTrack.title}
              </div>
              <div
                style={{
                  fontSize: "13px",
                  color: "rgba(255,255,255,0.5)",
                  marginTop: "2px",
                }}
              >
                {currentTrack.artist}
              </div>
            </div>
            <button
              onClick={() => toggleLike(currentTrack.id)}
              style={{
                fontSize: "20px",
                background: "none",
                color: liked.has(currentTrack.id)
                  ? "#1DB954"
                  : "rgba(255,255,255,0.3)",
                transition: "all 0.2s",
                transform: liked.has(currentTrack.id)
                  ? "scale(1.1)"
                  : "scale(1)",
                flexShrink: 0,
                marginLeft: "8px",
              }}
            >
              {liked.has(currentTrack.id) ? "♥" : "♡"}
            </button>
          </div>

          {/* Progress bar */}
          <div style={{ marginBottom: "18px" }}>
            <ProgressBarWithAd
              progress={progress}
              duration={currentTrack.duration}
              adPosition={adPosition}
              accent={currentTrack.accent}
              onChange={setProgress}
              compact={false}
            />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: "6px",
              }}
            >
              <span
                style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)" }}
              >
                {fmt(progress)}
              </span>
              <span
                style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)" }}
              >
                {fmt(currentTrack.duration)}
              </span>
            </div>
          </div>

          {/* Controls */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px",
            }}
          >
            <button
              onClick={() => setShuffle((s) => !s)}
              style={{
                fontSize: "17px",
                background: "none",
                color: shuffle ? currentTrack.accent : "rgba(255,255,255,0.4)",
                transition: "color 0.2s",
              }}
            >
              ⇄
            </button>

            <button
              onClick={handlePrev}
              style={{
                fontSize: "22px",
                background: "none",
                color: "rgba(255,255,255,0.7)",
                transition: "color 0.15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "rgba(255,255,255,0.7)")
              }
            >
              ⏮
            </button>

            <button
              onClick={() => setIsPlaying((p) => !p)}
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "50%",
                background: `linear-gradient(135deg, ${currentTrack.accent}, ${currentTrack.accent}cc)`,
                color: "#000",
                fontSize: "20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: `0 4px 20px ${currentTrack.accent}55`,
                transition: "transform 0.15s, box-shadow 0.15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.06)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
              }}
            >
              {isPlaying ? "⏸" : "▶"}
            </button>

            <button
              onClick={handleNext}
              style={{
                fontSize: "22px",
                background: "none",
                color: "rgba(255,255,255,0.7)",
                transition: "color 0.15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "rgba(255,255,255,0.7)")
              }
            >
              ⏭
            </button>

            <button
              onClick={() => setRepeat((r) => !r)}
              style={{
                fontSize: "17px",
                background: "none",
                color: repeat ? currentTrack.accent : "rgba(255,255,255,0.4)",
                transition: "color 0.2s",
              }}
            >
              ↺
            </button>
          </div>

          {/* Volume */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.4)" }}>
              {volume === 0 ? "🔇" : volume < 50 ? "🔉" : "🔊"}
            </span>
            <div className="range-wrap" style={{ flex: 1 }}>
              <input
                type="range"
                min={0}
                max={100}
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                style={{
                  width: "100%",
                  background: `linear-gradient(to right, rgba(255,255,255,0.7) ${volume}%, rgba(255,255,255,0.15) ${volume}%)`,
                }}
              />
            </div>
          </div>

          {/* Queue preview */}
          <div
            style={{
              marginTop: "24px",
              paddingTop: "16px",
              borderTop: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            <div
              style={{
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: "rgba(255,255,255,0.35)",
                textTransform: "uppercase",
                marginBottom: "12px",
              }}
            >
              Up Next
            </div>
            {queue
              .slice(0, 3)
              .filter((t) => t.id !== currentTrack.id)
              .slice(0, 2)
              .map((t) => (
                <div
                  key={t.id}
                  onClick={() => playTrack(t)}
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "center",
                    padding: "6px 0",
                    cursor: "pointer",
                    borderRadius: "6px",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background =
                      "rgba(255,255,255,0.05)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "transparent")
                  }
                >
                  <CoverArt track={t} size={36} radius={6} />
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: "12px",
                        fontWeight: 500,
                        color: "rgba(255,255,255,0.8)",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {t.title}
                    </div>
                    <div
                      style={{
                        fontSize: "11px",
                        color: "rgba(255,255,255,0.35)",
                      }}
                    >
                      {t.artist}
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* ── BOTTOM PLAYER BAR ── */}
      <div
        style={{
          height: "76px",
          background: "#111",
          borderTop: "1px solid rgba(255,255,255,0.07)",
          display: "flex",
          alignItems: "center",
          padding: "0 24px",
          gap: "16px",
          margin: "8px",
          borderRadius: "10px",
        }}
      >
        {/* Left: current track */}
        <div
          style={{
            flex: "0 0 220px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <CoverArt
            track={currentTrack}
            size={48}
            radius={8}
            spinning={isPlaying}
          />
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                fontSize: "13.5px",
                fontWeight: 600,
                color: "#fff",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {currentTrack.title}
              {currentTrack.isAd && (
                <span
                  style={{
                    marginLeft: "6px",
                    fontSize: "9px",
                    background: `${currentTrack.accent}20`,
                    color: currentTrack.accent,
                    padding: "1px 6px",
                    borderRadius: "99px",
                    border: `1px solid ${currentTrack.accent}30`,
                  }}
                >
                  AD
                </span>
              )}
            </div>
            <div
              style={{ fontSize: "11.5px", color: "rgba(255,255,255,0.45)" }}
            >
              {currentTrack.artist}
            </div>
          </div>
          <button
            onClick={() => toggleLike(currentTrack.id)}
            style={{
              fontSize: "17px",
              background: "none",
              marginLeft: "4px",
              color: liked.has(currentTrack.id)
                ? "#1DB954"
                : "rgba(255,255,255,0.3)",
              transition: "all 0.2s",
            }}
          >
            {liked.has(currentTrack.id) ? "♥" : "♡"}
          </button>
        </div>

        {/* Center: controls + progress */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "6px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <button
              onClick={() => setShuffle((s) => !s)}
              style={{
                fontSize: "16px",
                background: "none",
                color: shuffle ? "#1DB954" : "rgba(255,255,255,0.5)",
                transition: "color 0.2s",
              }}
            >
              ⇄
            </button>
            <button
              onClick={handlePrev}
              style={{
                fontSize: "24px",
                background: "none",
                color: "rgba(255,255,255,0.8)",
                transition: "color 0.15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "rgba(255,255,255,0.8)")
              }
            >
              ⏮
            </button>
            <button
              onClick={() => setIsPlaying((p) => !p)}
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "50%",
                background: "#fff",
                color: "#000",
                fontSize: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "transform 0.15s",
                boxShadow: "0 2px 12px rgba(0,0,0,0.4)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.07)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              {isPlaying ? "⏸" : "▶"}
            </button>
            <button
              onClick={handleNext}
              style={{
                fontSize: "24px",
                background: "none",
                color: "rgba(255,255,255,0.8)",
                transition: "color 0.15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "rgba(255,255,255,0.8)")
              }
            >
              ⏭
            </button>
            <button
              onClick={() => setRepeat((r) => !r)}
              style={{
                fontSize: "16px",
                background: "none",
                color: repeat ? "#1DB954" : "rgba(255,255,255,0.5)",
                transition: "color 0.2s",
              }}
            >
              ↺
            </button>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              width: "100%",
              maxWidth: "500px",
            }}
          >
            <span
              style={{
                fontSize: "11px",
                color: "rgba(255,255,255,0.4)",
                width: "32px",
                textAlign: "right",
              }}
            >
              {fmt(progress)}
            </span>
            <div style={{ flex: 1 }}>
              <ProgressBarWithAd
                progress={progress}
                duration={currentTrack.duration}
                adPosition={adPosition}
                accent="#fff"
                onChange={setProgress}
                compact={true}
              />
            </div>
            <span
              style={{
                fontSize: "11px",
                color: "rgba(255,255,255,0.4)",
                width: "32px",
              }}
            >
              {fmt(currentTrack.duration)}
            </span>
          </div>
        </div>

        {/* Right: volume + extra */}
        <div
          style={{
            flex: "0 0 220px",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            gap: "10px",
          }}
        >
          <button
            onClick={() => {
              setShowAd(true);
              setAdTimeLeft(30);
            }}
            style={{
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "0.06em",
              background: "rgba(110,231,183,0.1)",
              border: "1px solid rgba(110,231,183,0.25)",
              borderRadius: "99px",
              padding: "4px 10px",
              color: "#6EE7B7",
              cursor: "pointer",
              title: adPosition ? `Ad at ${fmt(adPosition)}` : "",
            }}
          >
            ✦ Test Ad{" "}
            {adPosition
              ? `· ${adPosition <= currentTrack.duration * 0.65 ? "mid" : "end"}`
              : ""}
          </button>
          <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.4)" }}>
            🔊
          </span>
          <div className="range-wrap" style={{ width: "80px" }}>
            <input
              type="range"
              min={0}
              max={100}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              style={{
                width: "100%",
                background: `linear-gradient(to right, rgba(255,255,255,0.8) ${volume}%, rgba(255,255,255,0.15) ${volume}%)`,
              }}
            />
          </div>
        </div>
      </div>

      {/* ── AD OVERLAY ── */}
      {showAd && (
        <AdOverlay
          track={adTrack}
          timeLeft={adTimeLeft}
          onSkip={() => setShowAd(false)}
        />
      )}
    </div>
  );
}
