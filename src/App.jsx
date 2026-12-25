import React, { useState, useEffect, useMemo } from "react";
import {
  Lock,
  Sparkles,
  Heart,
  X,
  Eye,
  EyeOff,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  MailOpen,
  Snowflake,
  ArrowLeft,
  Music,
  Gamepad2,
  Terminal,
  Brain,
  Cpu,
  Crown,
  Gem,
  Feather,
  ShieldCheck,
  Send,
  KeyRound,
  Check,
  MessageSquareHeart,
  Trash2,
} from "lucide-react";

// ============================================================================
// ADMIN PASSCODE (Buat buka Vault & baca semua wish/pesan yang masuk)
// ============================================================================
const ADMIN_PASSCODE = "adel2026";
const STORAGE_KEY = "christmas_wrapped_2026_wishes";

// ============================================================================
// DATA 9 TEMAN (GRID 3x3 SESUAI URUTAN LO)
// ============================================================================
const FRIENDS_GRID = [
  {
    id: "ricardo",
    name: "Ricardo",
    passcode: "oranghitam",
    badge: "Choir Singer",
    icon: Music,
    iconBg: "bg-amber-900/10 text-amber-800",
    cardAccent: "from-amber-200/90 to-orange-100/90 border-amber-300/70 text-amber-950",
    wrappedBg: [
      "from-[#1d3b32] via-[#285244] to-[#132620]",
      "from-[#3d2b1f] via-[#7c4d25] to-[#261a12]",
      "from-[#1a3038] via-[#2a5463] to-[#112026]",
      "from-[#2d2438] via-[#513d66] to-[#1a1421]",
      "from-[#1d3b32] via-[#24473c] to-[#12241e]",
    ],
    aura: "The Dynamic Duo",
    auraDesc: "Always matching the energy, always real, and easily the best partner-in-crime this year.",
    stats: [
      { label: "Days since we got close", value: "490" },
      { label: "Top 2026 Vibe", value: "Day-one duo" },
      { label: "Friendship Rating", value: "98/100" },
    ],
    highlight: "The mature and honest way you always respond whenever I tell you something.",
    letter:
      "Merry Christmas, my N-word! It's been such a great year spending time with you, and I'm really grateful for it. Even though we've had our differences before, we always managed to work things out with ease. Anyway, I really hope you get to enjoy a proper Christmas this year despite being super busy with all your stuff. Merry Christmas, Mr. Pres!",
  },
  {
    id: "tutu",
    name: "Tutu",
    passcode: "pemboy",
    badge: "Good Vibes Gamer",
    icon: Gamepad2,
    iconBg: "bg-emerald-900/10 text-emerald-800",
    cardAccent: "from-emerald-200/90 to-teal-100/90 border-emerald-300/70 text-emerald-950",
    wrappedBg: [
      "from-[#18382f] via-[#235446] to-[#10241e]",
      "from-[#1e3247] via-[#2e5275] to-[#13202e]",
      "from-[#3b2e1e] via-[#6e522f] to-[#241c12]",
      "from-[#1c3631] via-[#2d5c52] to-[#11211e]",
      "from-[#1d3b32] via-[#24473c] to-[#12241e]",
    ],
    aura: "Ride-or-Die Loyal",
    auraDesc: "The kind of friend who sticks around through thick and thin without ever switching up.",
    stats: [
      { label: "Days since we got close", value: "442" },
      { label: "Top 2026 Vibe", value: "Always solid" },
      { label: "Friendship Rating", value: "95/100" },
    ],
    highlight: "How many interests we have in common—and how reliable and dependable you always are.",
    letter:
      "Merry Christmas, Tutu! Thanks for always being part of my journey this past year. A lot has happened, and I'm really grateful you played such a big part in it. Honestly surprised by how much we have in common, too. I really hope there's still a lot more for us—and the others—to explore in the years to come. Wishing you a Christmas filled with joy. Byeee!",
  },
  {
    id: "felix",
    name: "Felix",
    passcode: "budi",
    badge: "Cyber & CTF",
    icon: Terminal,
    iconBg: "bg-cyan-900/15 text-cyan-900",
    cardAccent: "from-cyan-200/90 to-emerald-100/90 border-cyan-300/70 text-slate-900",
    wrappedBg: [
      "from-[#0f2622] via-[#173d36] to-[#0a1a17]",
      "from-[#112936] via-[#1b465c] to-[#0a1820]",
      "from-[#162925] via-[#23473f] to-[#0c1715]",
      "from-[#1b2238] via-[#2c385e] to-[#101421]",
      "from-[#1d3b32] via-[#24473c] to-[#12241e]",
    ],
    aura: "Big Heart Energy",
    auraDesc: "Acts annoying sometimes, sure—but secretly the most kind and caring soul in the room.",
    stats: [
      { label: "Days since we got close", value: "442" },
      { label: "Top 2026 Vibe", value: "Softie in disguise" },
      { label: "Friendship Rating", value: "93/100" },
    ],
    highlight: "The way you genuinely care about me and everyone in The Sinister SEX.",
    letter:
      "Merry Christmas, Fel! I know lo gak terlalu jago bahasa Inggris, so gw campur Indo aja just for you. Anyway, banyak banget hal yang terjadi setahun ke belakang—ada yang asik, ada juga yang ngeselin. Tapi honestly, I feel lo selalu ada buat gw dan yang lainnya. Ya walaupun kadang kelakuan lo suka bikin gw kesel, deep down I know lo orang paling caring di antara kita semua. Hope tahun depan banyak big opportunities yang nungguin lo. Have a wonderful Christmas, bro!",
  },
  {
    id: "nelson",
    name: "Nelson",
    passcode: "opusmaximus",
    badge: "Raja Claude Opus",
    icon: Cpu,
    iconBg: "bg-orange-900/10 text-orange-800",
    cardAccent: "from-orange-200/90 to-amber-100/90 border-orange-300/70 text-orange-950",
    wrappedBg: [
      "from-[#3b2116] via-[#6b3924] to-[#24140d]",
      "from-[#1f3330] via-[#31524d] to-[#121f1d]",
      "from-[#2e2438] via-[#4f3d61] to-[#1c1522]",
      "from-[#382a1a] via-[#63482b] to-[#21180f]",
      "from-[#1d3b32] via-[#24473c] to-[#12241e]",
    ],
    aura: "Always Got Our Back",
    auraDesc: "The kind of friend who genuinely goes above and beyond to do big things for us without hesitation.",
    stats: [
      { label: "Days since we got close", value: "405" },
      { label: "Top 2026 Vibe", value: "Built different" },
      { label: "Friendship Rating", value: "95/100" },
    ],
    highlight: "How you're always ready to step up and do big things for me and the others—no strings attached.",
    letter:
      "Merry Christmas, son! It's honestly crazy to think I could get close to such a really cool and kind man like you, and I'm really grateful for it. You're genuinely one of the most helpful people I know—the kind who would actually go out of his way to do big things for me & the others without expecting anything back. Thank you for always having our backs this past year. Hope you get to enjoy a relaxing Christmas and that 2027 brings you nothing but great things!",
  },
  {
    id: "kentdji",
    name: "Kentdji",
    passcode: "ijo",
    badge: "Mastermind",
    icon: Brain,
    iconBg: "bg-indigo-900/10 text-indigo-800",
    cardAccent: "from-indigo-200/90 to-sky-100/90 border-indigo-300/70 text-indigo-950",
    wrappedBg: [
      "from-[#1c2340] via-[#2b3766] to-[#111526]",
      "from-[#1c3834] via-[#2a5952] to-[#10211f]",
      "from-[#33273b] via-[#574066] to-[#1f1724]",
      "from-[#1a2b3d] via-[#284563] to-[#101b26]",
      "from-[#1d3b32] via-[#24473c] to-[#12241e]",
    ],
    aura: "Big Brain, Humble Heart",
    auraDesc: "Easily the smartest guy in the room, yet always kind, grounded, and never acts superior.",
    stats: [
      { label: "Days since we got close", value: "405" },
      { label: "Top 2026 Vibe", value: "Smart & humble" },
      { label: "Friendship Rating", value: "93/100" },
    ],
    highlight: "How humble and loyal you stay to us—plus all the shared interests we have with Tutu.",
    letter:
      "Merry Christmas, Kent! Thank you so much for always being such a great friend and making this year way more fun. Honestly, I'm really glad we got to know each other and became close. What I appreciate the most is that even though you're crazy smart, you're always so humble and stay close with me and the others without ever acting superior. Hope you have an amazing Christmas break, get plenty of rest, and that 2027 brings even more exciting things and awesome achievements your way!",
  },
  {
    id: "melo",
    name: "Melo",
    passcode: "cyber",
    badge: "Cyber & Chill",
    icon: ShieldCheck,
    iconBg: "bg-emerald-900/10 text-emerald-800",
    cardAccent: "from-emerald-200/90 to-cyan-100/90 border-emerald-300/70 text-emerald-950",
    wrappedBg: [
      "from-[#132e29] via-[#1f4d44] to-[#0b1c19]",
      "from-[#182938] via-[#264259] to-[#0e1921]",
      "from-[#262b38] via-[#3e465c] to-[#161921]",
      "from-[#1a332b] via-[#295245] to-[#0f1f1a]",
      "from-[#1d3b32] via-[#24473c] to-[#12241e]",
    ],
    aura: "Driven & Unbothered",
    auraDesc: "Cool under pressure and relentlessly hardworking—always putting in the effort for what he wants.",
    stats: [
      { label: "Days since we got close", value: "—" },
      { label: "Top 2026 Vibe", value: "Cool & locked in" },
      { label: "Friendship Rating", value: "85/100" },
    ],
    highlight: "Your dedication and effort when chasing the things you truly want.",
    letter:
      "Merry Christmas, Mel! I just wanted to say how grateful I am to have you as a friend this past year. Honestly, our paths may have diverged a bit at times, but I want you to know that you're still one of my best friends. I genuinely admire and appreciate the effort you put into everything you do—whether it's campus stuff, your projects, or just being there with us. Hoping this Christmas and next year bring great things for you, your work, and everything you're building. Have a joyful and wonderful Christmas, Mel!",
  },
  {
    id: "riri",
    name: "Riri",
    passcode: "jomok",
    badge: "Ratu Jomok",
    icon: Crown,
    iconBg: "bg-rose-900/10 text-rose-800",
    cardAccent: "from-pink-200/90 to-rose-100/90 border-pink-300/70 text-rose-950",
    wrappedBg: [
      "from-[#3d1c2e] via-[#6e2e51] to-[#24101b]",
      "from-[#2e213d] via-[#4e3866] to-[#1c1426]",
      "from-[#1d3832] via-[#2c594f] to-[#11211d]",
      "from-[#40281f] via-[#704434] to-[#261712]",
      "from-[#1d3b32] via-[#24473c] to-[#12241e]",
    ],
    aura: "My Go-To Bestie",
    auraDesc: "Easily the best female friend I got—the one person I can be 100% unfiltered with.",
    stats: [
      { label: "Days since we got close", value: "475" },
      { label: "Top 2026 Vibe", value: "Unfiltered & trusted" },
      { label: "Friendship Rating", value: "98/100" },
    ],
    highlight: "The way we trust each other and talk about everything—from weird jokes to serious life stuff.",
    letter:
      "Merry Christmas wir! Gw males pake indo kalo lo ga ngerti translate aja nanti. So another year has passed and lots of things and gossip happened, and I really enjoyed every moment of it. I hope you never change and always stay the weird, genuine, and trustworthy friend that you are. Seriously grateful I can talk to you about literally anything—from the dumbest stuff to serious life talks. Wishing you a super joyful Christmas, lots of rest, and an even better 2027 ahead. Don't forget to share more tea next year!",
  },
  {
    id: "dhannya",
    name: "Dhannya",
    passcode: "onty",
    badge: "Rich Onty",
    icon: Sparkles,
    iconBg: "bg-amber-900/10 text-amber-800",
    cardAccent: "from-yellow-200/90 to-amber-100/90 border-yellow-400/70 text-amber-950",
    wrappedBg: [
      "from-[#3b2f14] via-[#695220] to-[#241c0c]",
      "from-[#2e2038] via-[#4f3661] to-[#1c1321]",
      "from-[#1b362e] via-[#295749] to-[#10211c]",
      "from-[#3d251d] via-[#693e30] to-[#241510]",
      "from-[#1d3b32] via-[#24473c] to-[#12241e]",
    ],
    aura: "Graceful & Wise",
    auraDesc: "Carries herself with effortless grace, maturity, and a calm presence that grounds everyone around her.",
    stats: [
      { label: "Days since we got close", value: "475" },
      { label: "Top 2026 Vibe", value: "Classy & grounded" },
      { label: "Friendship Rating", value: "90/100" },
    ],
    highlight: "Your mature, thoughtful advice whenever I come to you to curhat.",
    letter:
      "Merry Christmas, Onty! I'm really grateful to have someone as mature and graceful as you in my corner. Thank you for always listening whenever I need to curhat and for giving the kind of thoughtful, level-headed advice that actually helps me sort things out. Hope you get to have a peaceful, joyful Christmas and that 2027 brings you nothing but blessings and good things!",
  },
  {
    id: "sindhi",
    name: "Sindhi",
    passcode: "burgundy",
    badge: "Classy & Bright",
    icon: Gem,
    iconBg: "bg-violet-900/10 text-violet-800",
    cardAccent: "from-violet-200/90 to-purple-100/90 border-violet-300/70 text-violet-950",
    wrappedBg: [
      "from-[#2a1f3d] via-[#483469] to-[#191224]",
      "from-[#1c3338] via-[#2b5159] to-[#101e21]",
      "from-[#3b2633] via-[#663f57] to-[#24161f]",
      "from-[#1e362f] via-[#2f574b] to-[#11211c]",
      "from-[#1d3b32] via-[#24473c] to-[#12241e]",
    ],
    aura: "Smart, Kind & Funny",
    auraDesc: "Brilliant in her own right, yet always down-to-earth, kind, and genuinely funny to be around.",
    stats: [
      { label: "Days since we got close", value: "475" },
      { label: "Top 2026 Vibe", value: "Humble & sharp" },
      { label: "Friendship Rating", value: "90/100" },
    ],
    highlight: "How humble and grounded you stay despite being so smart—plus your top-tier humor.",
    letter:
      "Merry Christmas, Sindhi! It's crazy to think it's been 475 days since we got close, and I'm really grateful for all the memories we've shared this past year. You're genuinely one of the smartest people I know, yet you're always so humble, kind, and never make anyone feel small. Plus, your sense of humor always makes hanging out way more fun. Hope you have a relaxing Christmas, get plenty of rest, and that 2027 brings lots of good things your way!",
  },
];

// ============================================================================
// EVELYN (TENGAH BAWAH)
// ============================================================================
const EVELYN_FEATURE = {
  id: "evelyn",
  name: "Evelyn",
  passcode: "14106",
  badge: "Plot Twist of 2026",
  icon: Sparkles,
  iconBg: "bg-rose-500/15 text-rose-700",
  cardAccent:
    "from-rose-200/95 via-pink-100/95 to-amber-100/95 border-rose-300/90 text-rose-950 shadow-[0_0_28px_rgba(244,114,182,0.28)] hover:shadow-[0_0_38px_rgba(244,114,182,0.45)]",
  wrappedBg: [
    "from-[#2b1e28] via-[#4a2f40] to-[#1a1118]",
    "from-[#38202c] via-[#5c3245] to-[#1f1218]",
    "from-[#241f36] via-[#3d335c] to-[#141121]",
    "from-[#3b2621] via-[#613d34] to-[#211512]",
    "from-[#241926] via-[#3d293f] to-[#140e16]",
  ],
  aura: "Favorite Notification",
  auraDesc:
    "Somehow turned 'just chatting online' into the easiest, funniest, and best part of the day.",
  stats: [
    { label: "Days since we got close", value: "446" },
    { label: "Top 2026 Vibe", value: "Always worth replying to" },
    { label: "Friendship Rating", value: "99/100" },
  ],
  highlight:
    "How effortlessly comfortable it feels talking to you—like there's never a dull moment, even from a screen away.",
  letter:
    "Merry Christmas, Eve! Can you believe we've known each other for over 446 days without ever actually meeting in person? Honestly though, even from behind a screen, it feels surprisingly easy and comfortable talking to you. I know I can be a little annoying sometimes (sorry if I ever crossed a line or made things weird!), but I'm genuinely really grateful I got to know you this past year. Here's to another great year for both of us—and maybe who knows, we'll finally cross paths for real someday. Have a wonderful and joyful Christmas, Eve! Byee <3",
};

// ============================================================================
// KOMPONEN SALJU HALUS
// ============================================================================
function Snowfall() {
  const flakes = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        size: 3 + Math.random() * 5,
        duration: 8 + Math.random() * 12,
        delay: Math.random() * 10,
        opacity: 0.25 + Math.random() * 0.45,
      })),
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {flakes.map((f) => (
        <div
          key={f.id}
          className="absolute -top-4 rounded-full bg-[#fffaf0]"
          style={{
            left: f.left,
            width: `${f.size}px`,
            height: `${f.size}px`,
            opacity: f.opacity,
            animation: `snowfall ${f.duration}s linear ${f.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

// ============================================================================
// MAIN APP
// ============================================================================
export default function App() {
  const [selectedFriend, setSelectedFriend] = useState(null);
  const [passwordInput, setPasswordInput] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorShake, setErrorShake] = useState(false);

  // State Wrapped & Surat
  const [activeFriend, setActiveFriend] = useState(null);
  const [slideIndex, setSlideIndex] = useState(0); // 0..4
  const [envelopeOpen, setEnvelopeOpen] = useState(false);

  // State Wish / Reply dari temen
  const [wishText, setWishText] = useState("");
  const [wishSent, setWishSent] = useState(false);
  const [wishes, setWishes] = useState([]);

  // State Admin Vault (Hanya lo yang bisa baca)
  const [vaultOpen, setVaultOpen] = useState(false);
  const [vaultUnlocked, setVaultUnlocked] = useState(false);
  const [vaultPass, setVaultPass] = useState("");
  const [vaultError, setVaultError] = useState(false);

  const TOTAL_SLIDES = 5;

  // Load Google Fonts & Wishes dari localStorage
  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Nunito:wght@400;500;600;700;800&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);

    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      setWishes(saved);
    } catch {
      setWishes([]);
    }
  }, []);

    const saveWish = async (e) => {
    e.preventDefault();
    if (!wishText.trim() || !activeFriend) return;

    try {
      const response = await fetch("https://formspree.io/f/xljnaddr", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          from: activeFriend.name,
          message: wishText.trim(),
          sentAt: new Date().toLocaleString("id-ID"),
        }),
      });

      if (response.ok) {
        setWishSent(true);
      } else {
        alert("Gagal mengirim pesan, coba lagi sebentar ya!");
      }
    } catch {
      alert("Koneksi bermasalah, gagal mengirim pesan.");
    }
  };


    const newEntry = {
      id: Date.now(),
      from: activeFriend.name,
      message: wishText.trim(),
      createdAt: new Date().toLocaleString("id-ID", {
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    const updated = [newEntry, ...wishes];
    setWishes(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setWishSent(true);
  };

  const deleteWish = (id) => {
    const updated = wishes.filter((w) => w.id !== id);
    setWishes(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const openModal = (friend) => {
    setSelectedFriend(friend);
    setPasswordInput("");
    setShowPassword(false);
    setErrorShake(false);
  };

  const handleUnlock = (e) => {
    e.preventDefault();
    if (!selectedFriend) return;
    if (passwordInput.trim().toLowerCase() === selectedFriend.passcode.toLowerCase()) {
      setActiveFriend(selectedFriend);
      setSelectedFriend(null);
      setSlideIndex(0);
      setEnvelopeOpen(false);
      setWishText("");
      setWishSent(false);
    } else {
      setErrorShake(true);
      setTimeout(() => setErrorShake(false), 500);
    }
  };

  const handleVaultUnlock = (e) => {
    e.preventDefault();
    if (vaultPass.trim().toLowerCase() === ADMIN_PASSCODE.toLowerCase()) {
      setVaultUnlocked(true);
      setVaultError(false);
    } else {
      setVaultError(true);
      setTimeout(() => setVaultError(false), 500);
    }
  };

  const nextSlide = () => {
    if (slideIndex < TOTAL_SLIDES - 1) setSlideIndex((s) => s + 1);
  };

  const prevSlide = () => {
    if (slideIndex > 0) setSlideIndex((s) => s - 1);
  };

  const closeWrapped = () => {
    setActiveFriend(null);
    setSlideIndex(0);
    setEnvelopeOpen(false);
    setWishText("");
    setWishSent(false);
  };

  // ==========================================================================
  // TAMPILAN WRAPPED STORY (SETELAH PASSWORD BENAR)
  // ==========================================================================
  if (activeFriend) {
    const bgClass = activeFriend.wrappedBg[slideIndex];
    const FriendIcon = activeFriend.icon;

    return (
      <div
        className={`relative min-h-screen w-full bg-gradient-to-br ${bgClass} text-[#fffaf0] transition-all duration-700 flex flex-col overflow-x-hidden`}
        style={{ fontFamily: "'Nunito', sans-serif" }}
      >
        <style>{`
          @keyframes snowfall {
            0% { transform: translateY(-10vh) translateX(0); }
            100% { transform: translateY(110vh) translateX(25px); }
          }
          @keyframes popIn {
            0% { opacity: 0; transform: translateY(18px) scale(0.96); }
            100% { opacity: 1; transform: translateY(0) scale(1); }
          }
          @keyframes floatSoft {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-6px); }
          }
        `}</style>
        <Snowfall />

        {/* Top Progress Bars + Close */}
        <div className="relative z-20 w-full max-w-lg mx-auto px-5 pt-5">
          <div className="flex gap-1.5 mb-3">
            {Array.from({ length: TOTAL_SLIDES }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setSlideIndex(idx)}
                className="h-1.5 flex-1 rounded-full bg-white/25 overflow-hidden cursor-pointer"
                aria-label={`Slide ${idx + 1}`}
              >
                <div
                  className={`h-full rounded-full bg-[#fffaf0] transition-all duration-500 ${
                    idx <= slideIndex ? "w-full" : "w-0"
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <button
              onClick={closeWrapped}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-white transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            <span
              className="text-xs font-bold uppercase tracking-widest text-white/75"
              style={{ fontFamily: "'Fredoka', sans-serif" }}
            >
              {activeFriend.name}'s 2026 Wrapped
            </span>
          </div>
        </div>

        {/* Slide Content */}
        <div className="relative z-10 flex-1 flex items-center justify-center px-5 py-6">
          <div
            key={`${activeFriend.id}-${slideIndex}`}
            className="w-full max-w-md text-center"
            style={{ animation: "popIn 0.55s cubic-bezier(0.22, 1, 0.36, 1)" }}
          >
            {/* SLIDE 0: INTRO */}
            {slideIndex === 0 && (
              <div className="space-y-6">
                <div
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-sm text-sm font-bold"
                  style={{ fontFamily: "'Fredoka', sans-serif" }}
                >
                  <FriendIcon className="w-4 h-4 text-amber-300" />
                  {activeFriend.badge} • 2026
                </div>

                <h1
                  className="text-4xl sm:text-5xl font-bold leading-tight tracking-tight"
                  style={{ fontFamily: "'Fredoka', sans-serif" }}
                >
                  Hey, {activeFriend.name}!
                </h1>

                <p className="text-lg sm:text-xl text-white/85 leading-relaxed max-w-sm mx-auto">
                  Sebelum tahun ini selesai, gw bikin rangkuman kecil &amp; surat
                  spesial buat lo. Siap?
                </p>

                <button
                  onClick={nextSlide}
                  className="mt-4 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#fffaf0] text-[#1d3b32] font-bold text-base shadow-xl hover:scale-105 active:scale-95 transition cursor-pointer"
                  style={{ fontFamily: "'Fredoka', sans-serif" }}
                >
                  Buka Wrapped-ku <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}

            {/* SLIDE 1: YOUR 2026 AURA */}
            {slideIndex === 1 && (
              <div className="space-y-6">
                <p className="text-sm font-bold uppercase tracking-widest text-amber-200/90">
                  Your 2026 Aura
                </p>

                <div
                  className="mx-auto w-24 h-24 rounded-3xl bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/25 shadow-2xl"
                  style={{ animation: "floatSoft 3.5s ease-in-out infinite" }}
                >
                  <FriendIcon className="w-11 h-11 text-amber-300" />
                </div>

                <h2
                  className="text-3xl sm:text-4xl font-bold leading-tight"
                  style={{ fontFamily: "'Fredoka', sans-serif" }}
                >
                  {activeFriend.aura}
                </h2>

                <p className="text-lg text-white/85 leading-relaxed max-w-sm mx-auto">
                  {activeFriend.auraDesc}
                </p>
              </div>
            )}

            {/* SLIDE 2: FUN STATS */}
            {slideIndex === 2 && (
              <div className="space-y-6">
                <p className="text-sm font-bold uppercase tracking-widest text-emerald-200/90">
                  Your 2026 Stats
                </p>
                <h2
                  className="text-3xl font-bold"
                  style={{ fontFamily: "'Fredoka', sans-serif" }}
                >
                  By the numbers
                </h2>

                <div className="space-y-3.5 text-left">
                  {activeFriend.stats.map((st, i) => (
                    <div
                      key={i}
                      className="rounded-3xl bg-white/12 backdrop-blur-md border border-white/20 px-6 py-4 flex items-center justify-between gap-3 shadow-lg"
                    >
                      <span className="text-sm sm:text-base font-semibold text-white/85">
                        {st.label}
                      </span>
                      <span
                        className="text-lg sm:text-xl font-bold text-amber-200 text-right"
                        style={{ fontFamily: "'Fredoka', sans-serif" }}
                      >
                        {st.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SLIDE 3: WHAT I APPRECIATE MOST */}
            {slideIndex === 3 && (
              <div className="space-y-6">
                <div className="mx-auto w-16 h-16 rounded-full bg-rose-400/20 border border-rose-300/40 flex items-center justify-center">
                  <Heart className="w-8 h-8 text-rose-200 fill-rose-200/70" />
                </div>

                <p className="text-sm font-bold uppercase tracking-widest text-rose-200/90">
                  What I Appreciate Most
                </p>

                <blockquote
                  className="text-2xl sm:text-3xl font-semibold leading-snug text-[#fffaf0]"
                  style={{ fontFamily: "'Fredoka', sans-serif" }}
                >
                  &ldquo;{activeFriend.highlight}&rdquo;
                </blockquote>

                <p className="text-sm text-white/75 pt-2">
                  Geser sekali lagi buat buka suratnya →
                </p>
              </div>
            )}

            {/* SLIDE 4: GRAND FINALE — ENVELOPE, LETTER & PRIVATE WISH BOX */}
            {slideIndex === 4 && (
              <div className="space-y-5">
                {!envelopeOpen ? (
                  <div className="space-y-6">
                    <p
                      className="text-2xl sm:text-3xl font-bold"
                      style={{ fontFamily: "'Fredoka', sans-serif" }}
                    >
                      One last thing...
                    </p>
                    <p className="text-base text-white/80">
                      Tap segel lilin merahnya buat buka surat Natal lo!
                    </p>

                    <button
                      onClick={() => setEnvelopeOpen(true)}
                      className="group relative mx-auto block w-72 h-48 rounded-2xl bg-[#f5ead6] shadow-2xl border-2 border-[#e3d2b3] overflow-hidden hover:scale-105 active:scale-95 transition duration-300 cursor-pointer"
                    >
                      <div
                        className="absolute inset-x-0 top-0 h-28 bg-[#ebd9ba] border-b border-[#d9c4a0]"
                        style={{
                          clipPath: "polygon(0 0, 50% 88%, 100% 0)",
                        }}
                      />
                      <div className="absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-gradient-to-br from-[#a62626] to-[#6e1515] border-2 border-[#c94a4a] shadow-lg flex items-center justify-center group-hover:scale-110 transition">
                        <MailOpen className="w-6 h-6 text-[#ffebce]" />
                      </div>
                      <span
                        className="absolute bottom-4 inset-x-0 text-center text-sm font-bold text-[#6e5235]"
                        style={{ fontFamily: "'Fredoka', sans-serif" }}
                      >
                        For: {activeFriend.name}
                      </span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* KARTU SURAT */}
                    <div className="rounded-3xl bg-[#fffaf0] text-[#2c251d] p-7 sm:p-8 shadow-2xl border-2 border-[#e8dcc5] text-left space-y-5">
                      <div className="flex items-center justify-between border-b border-[#e8dcc5] pb-3">
                        <h3
                          className="text-xl font-bold text-[#1d3b32]"
                          style={{ fontFamily: "'Fredoka', sans-serif" }}
                        >
                          Dear {activeFriend.name},
                        </h3>
                        <FriendIcon className="w-5 h-5 text-[#9c2a2a]" />
                      </div>

                      <p className="text-[15.5px] sm:text-base leading-relaxed font-medium text-[#3b3127]">
                        {activeFriend.letter}
                      </p>

                      <div className="pt-2 text-right">
                        <p className="text-sm text-[#6b5d4d] font-semibold">
                          Merry Christmas &amp; Happy 2027,
                        </p>
                        <p
                          className="text-lg font-bold text-[#1d3b32] mt-0.5"
                          style={{ fontFamily: "'Fredoka', sans-serif" }}
                        >
                          From me to you 🎄
                        </p>
                      </div>

                      {/* KOTAK PRIVATE WISH / REPLY */}
                      <div className="pt-4 border-t border-[#e8dcc5] space-y-3">
                        <div className="flex items-center gap-2 text-[#1d3b32]">
                          <MessageSquareHeart className="w-4 h-4 text-[#9c2a2a]" />
                          <span
                            className="text-sm font-bold"
                            style={{ fontFamily: "'Fredoka', sans-serif" }}
                          >
                            Leave a wish or message for me (private)
                          </span>
                        </div>

                        {wishSent ? (
                          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-center space-y-1">
                            <div className="mx-auto w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center mb-1">
                              <Check className="w-4 h-4" />
                            </div>
                            <p className="text-sm font-bold text-emerald-900">
                              Message saved secretly!
                            </p>
                            <p className="text-xs text-emerald-700">
                              Hanya gw yang bisa baca ini di Admin Vault. Makasih
                              banyak, {activeFriend.name}!
                            </p>
                          </div>
                        ) : (
                          <form onSubmit={saveWish} className="space-y-2.5">
                            <textarea
                              rows={3}
                              value={wishText}
                              onChange={(e) => setWishText(e.target.value)}
                              placeholder="Write your Christmas wish or reply here..."
                              className="w-full rounded-2xl border-2 border-[#dfd1b7] bg-white px-4 py-2.5 text-sm font-medium text-[#2c251d] outline-none focus:border-[#1d3b32] transition resize-none"
                            />
                            <button
                              type="submit"
                              disabled={!wishText.trim()}
                              className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#9c2a2a] py-2.5 text-[#fffaf0] text-sm font-bold shadow hover:bg-[#822222] disabled:opacity-40 transition cursor-pointer"
                              style={{ fontFamily: "'Fredoka', sans-serif" }}
                            >
                              <Send className="w-4 h-4" /> Send Privately
                            </button>
                          </form>
                        )}
                      </div>

                      <div className="pt-3 flex items-center justify-center gap-3 border-t border-[#e8dcc5]">
                        <button
                          onClick={() => {
                            setSlideIndex(0);
                            setEnvelopeOpen(false);
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1d3b32]/10 text-[#1d3b32] text-sm font-bold hover:bg-[#1d3b32]/20 transition cursor-pointer"
                        >
                          <RotateCcw className="w-4 h-4" /> Replay
                        </button>
                        <button
                          onClick={closeWrapped}
                          className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#1d3b32] text-[#fffaf0] text-sm font-bold hover:bg-[#285245] transition cursor-pointer"
                        >
                          Selesai
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Navigation Controls */}
        <div className="relative z-20 w-full max-w-lg mx-auto px-5 pb-7 flex items-center justify-between">
          <button
            onClick={prevSlide}
            disabled={slideIndex === 0}
            className={`inline-flex items-center gap-1 px-4 py-2 rounded-full text-sm font-bold transition ${
              slideIndex === 0
                ? "opacity-0 pointer-events-none"
                : "bg-white/15 hover:bg-white/25 text-white cursor-pointer"
            }`}
          >
            <ChevronLeft className="w-4 h-4" /> Prev
          </button>

          <span className="text-xs font-bold text-white/60">
            {slideIndex + 1} / {TOTAL_SLIDES}
          </span>

          <button
            onClick={nextSlide}
            disabled={slideIndex === TOTAL_SLIDES - 1}
            className={`inline-flex items-center gap-1 px-4 py-2 rounded-full text-sm font-bold transition ${
              slideIndex === TOTAL_SLIDES - 1
                ? "opacity-0 pointer-events-none"
                : "bg-[#fffaf0] text-[#1d3b32] hover:scale-105 cursor-pointer"
            }`}
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // BERANDA: GRID 3x3 + EVELYN DI TENGAH BAWAH
  // ==========================================================================
  return (
    <div
      className="relative min-h-screen w-full bg-gradient-to-b from-[#132922] via-[#1c3b31] to-[#10211c] text-[#fffaf0] px-4 py-12 sm:py-16 overflow-x-hidden"
      style={{ fontFamily: "'Nunito', sans-serif" }}
    >
      <style>{`
        @keyframes snowfall {
          0% { transform: translateY(-10vh) translateX(0); }
          100% { transform: translateY(110vh) translateX(25px); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-8px); }
          40%, 80% { transform: translateX(8px); }
        }
      `}</style>

      <Snowfall />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12 space-y-3">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs sm:text-sm font-bold text-amber-200"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            <Snowflake className="w-4 h-4" />
            Christmas Wrapped • 2026
          </div>

          <h1
            className="text-4xl sm:text-5xl font-bold tracking-tight text-[#fffaf0]"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            Pick Your Name, Friend!
          </h1>

          <p className="text-base sm:text-lg text-[#e3dfd3]/85 max-w-md mx-auto">
            Pilih nama lo di bawah, masukin passcode yang udah gw kasih, terus
            nikmatin 2026 Wrapped &amp; surat Natal spesial buat lo.
          </p>
        </header>

        {/* Grid 3x3 (9 Teman) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          {FRIENDS_GRID.map((friend) => {
            const CardIcon = friend.icon;
            return (
              <button
                key={friend.id}
                onClick={() => openModal(friend)}
                className={`group relative rounded-3xl bg-gradient-to-br ${friend.cardAccent} border-2 p-5 sm:p-6 text-left shadow-lg hover:-translate-y-1.5 hover:shadow-2xl active:scale-95 transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[144px]`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div
                    className={`w-10 h-10 rounded-2xl ${friend.iconBg} flex items-center justify-center shrink-0`}
                  >
                    <CardIcon className="w-5 h-5" />
                  </div>
                  <Lock className="w-4 h-4 opacity-50 group-hover:opacity-90 transition shrink-0 mt-1" />
                </div>

                <div className="mt-4">
                  <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/60 mb-1.5">
                    {friend.badge}
                  </span>
                  <h2
                    className="text-2xl font-bold tracking-tight leading-none"
                    style={{ fontFamily: "'Fredoka', sans-serif" }}
                  >
                    {friend.name}
                  </h2>
                  <p className="text-xs font-bold opacity-65 mt-1">
                    Tap to unlock →
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* EVELYN — TENGAH BAWAH */}
        <div className="mt-5 flex justify-center">
          <button
            onClick={() => openModal(EVELYN_FEATURE)}
            className={`group relative w-full sm:w-[calc(33.333%-0.85rem)] rounded-3xl bg-gradient-to-br ${EVELYN_FEATURE.cardAccent} border-2 p-5 sm:p-6 text-left shadow-xl hover:-translate-y-1.5 hover:shadow-2xl active:scale-95 transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[144px]`}
          >
            <div className="flex items-start justify-between gap-2">
              <div
                className={`w-10 h-10 rounded-2xl ${EVELYN_FEATURE.iconBg} flex items-center justify-center shrink-0`}
              >
                <EVELYN_FEATURE.icon className="w-5 h-5" />
              </div>
              <Lock className="w-4 h-4 opacity-50 group-hover:opacity-90 transition shrink-0 mt-1" />
            </div>

            <div className="mt-4">
              <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/70 mb-1.5">
                {EVELYN_FEATURE.badge}
              </span>
              <h2
                className="text-2xl font-bold tracking-tight leading-none"
                style={{ fontFamily: "'Fredoka', sans-serif" }}
              >
                {EVELYN_FEATURE.name}
              </h2>
              <p className="text-xs font-bold opacity-65 mt-1">
                Tap to unlock →
              </p>
            </div>
          </button>
        </div>

        {/* Footer + Tombol Admin Vault Kecil */}
        <footer className="text-center mt-14 space-y-3">
          <p className="text-sm text-white/50 font-semibold">
            Made with warmth for Christmas 2026 🎄
          </p>
          <button
            onClick={() => {
              setVaultOpen(true);
              setVaultUnlocked(false);
              setVaultPass("");
              setVaultError(false);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-[11px] font-semibold text-white/45 hover:text-white/80 transition cursor-pointer"
          >
            <KeyRound className="w-3 h-3" /> Owner Vault ({wishes.length})
          </button>
        </footer>
      </div>

      {/* Modal Password Teman */}
      {selectedFriend && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div
            className="relative w-full max-w-sm rounded-3xl bg-[#fffaf0] text-[#2c251d] p-7 shadow-2xl border-2 border-[#e6d9c1]"
            style={errorShake ? { animation: "shake 0.4s ease-in-out" } : undefined}
          >
            <button
              onClick={() => setSelectedFriend(null)}
              className="absolute right-4 top-4 p-1.5 rounded-full text-[#6e5d4a] hover:bg-[#e6d9c1]/60 transition cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-2 mb-6">
              <div className="mx-auto w-12 h-12 rounded-2xl bg-[#1d3b32]/10 flex items-center justify-center text-[#1d3b32]">
                <selectedFriend.icon className="w-6 h-6" />
              </div>
              <h3
                className="text-2xl font-bold text-[#1d3b32]"
                style={{ fontFamily: "'Fredoka', sans-serif" }}
              >
                Hi, {selectedFriend.name}!
              </h3>
              <p className="text-sm text-[#6b5d4d]">
                Masukin passcode buat buka 2026 Wrapped lo.
              </p>
            </div>

            <form onSubmit={handleUnlock} className="space-y-4">
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Enter passcode..."
                  autoFocus
                  className="w-full rounded-2xl border-2 border-[#dfd1b7] bg-white px-4 py-3 pr-11 text-base font-bold text-[#2c251d] outline-none focus:border-[#1d3b32] transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7a6b58] hover:text-[#1d3b32] cursor-pointer"
                  aria-label="Toggle password"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>

              {errorShake && (
                <p className="text-xs font-bold text-[#a62626] text-center">
                  Passcode-nya belum pas nih, coba lagi ya!
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-2xl bg-[#1d3b32] py-3 text-[#fffaf0] font-bold text-base shadow-lg hover:bg-[#275245] active:scale-95 transition cursor-pointer"
                style={{ fontFamily: "'Fredoka', sans-serif" }}
              >
                Unlock My Wrapped
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal Owner Vault (Hanya lo yang bisa baca semua wishes) */}
      {vaultOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div
            className="relative w-full max-w-md max-h-[85vh] overflow-y-auto rounded-3xl bg-[#fffaf0] text-[#2c251d] p-7 shadow-2xl border-2 border-[#e6d9c1]"
            style={vaultError ? { animation: "shake 0.4s ease-in-out" } : undefined}
          >
            <button
              onClick={() => setVaultOpen(false)}
              className="absolute right-4 top-4 p-1.5 rounded-full text-[#6e5d4a] hover:bg-[#e6d9c1]/60 transition cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            {!vaultUnlocked ? (
              <form onSubmit={handleVaultUnlock} className="space-y-4 text-center">
                <div className="mx-auto w-12 h-12 rounded-2xl bg-[#9c2a2a]/10 flex items-center justify-center text-[#9c2a2a]">
                  <KeyRound className="w-6 h-6" />
                </div>
                <h3
                  className="text-2xl font-bold text-[#1d3b32]"
                  style={{ fontFamily: "'Fredoka', sans-serif" }}
                >
                  Owner Vault
                </h3>
                <p className="text-sm text-[#6b5d4d]">
                  Masukin admin passcode buat baca semua wish &amp; pesan masuk.
                </p>
                <input
                  type="password"
                  value={vaultPass}
                  onChange={(e) => setVaultPass(e.target.value)}
                  placeholder="Admin passcode..."
                  autoFocus
                  className="w-full rounded-2xl border-2 border-[#dfd1b7] bg-white px-4 py-3 text-base font-bold text-[#2c251d] outline-none focus:border-[#1d3b32] transition"
                />
                {vaultError && (
                  <p className="text-xs font-bold text-[#a62626]">
                    Passcode salah!
                  </p>
                )}
                <button
                  type="submit"
                  className="w-full rounded-2xl bg-[#1d3b32] py-3 text-[#fffaf0] font-bold text-base shadow-lg hover:bg-[#275245] transition cursor-pointer"
                  style={{ fontFamily: "'Fredoka', sans-serif" }}
                >
                  Open Vault
                </button>
              </form>
            ) : (
              <div className="space-y-4">
                <h3
                  className="text-2xl font-bold text-[#1d3b32]"
                  style={{ fontFamily: "'Fredoka', sans-serif" }}
                >
                  Private Wishes ({wishes.length})
                </h3>
                {wishes.length === 0 ? (
                  <p className="text-sm text-[#6b5d4d] py-6 text-center">
                    Belum ada pesan yang masuk.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {wishes.map((w) => (
                      <div
                        key={w.id}
                        className="rounded-2xl bg-white border border-[#e6d9c1] p-4 space-y-1.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-extrabold text-[#1d3b32]">
                            From: {w.from}
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] text-[#8a7a68]">
                              {w.createdAt}
                            </span>
                            <button
                              onClick={() => deleteWish(w.id)}
                              className="text-[#a62626]/60 hover:text-[#a62626] cursor-pointer"
                              title="Hapus"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                        <p className="text-sm text-[#3b3127] whitespace-pre-wrap">
                          {w.message}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
