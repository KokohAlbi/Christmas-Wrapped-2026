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
// DATA 9 TEMAN (GRID 3x3)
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

  const [activeFriend, setActiveFriend] = useState(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);

  const [wishText, setWishText] = useState("");
  const [wishSent, setWishSent] = useState(false);
  const [wishes, setWishes] = useState([]);

  const [vaultOpen, setVaultOpen] = useState(false);
  const [vaultUnlocked, setVaultUnlocked] = useState(false);
  const [vaultPass, setVaultPass] = useState("");
  const [vaultError, setVaultError] = useState(false);

  const TOTAL_SLIDES = 5;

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

  const closeExperience = () => {
    setActiveFriend(null);
    setSlideIndex(0);
    setEnvelopeOpen(false);
    setWishText("");
    setWishSent(false);
  };

  return (
    <div
      className="min-h-screen relative overflow-x-hidden bg-gradient-to-b from-[#132a24] via-[#1c3d34] to-[#0f211c] text-[#fefae0]"
      style={{ fontFamily: "'Nunito', sans-serif" }}
    >
      <style>{`
        @keyframes snowfall {
          0% { transform: translateY(-10vh) translateX(0); }
          50% { transform: translateY(50vh) translateX(18px); }
          100% { transform: translateY(110vh) translateX(-10px); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-8px); }
          40% { transform: translateX(8px); }
          60% { transform: translateX(-5px); }
          80% { transform: translateX(5px); }
        }
        @keyframes fadeSlide {
          from { opacity: 0; transform: translateY(18px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-shake { animation: shake 0.4s ease-in-out; }
        .animate-fadeSlide { animation: fadeSlide 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .font-display { font-family: 'Fredoka', sans-serif; }
      `}</style>

      <Snowfall />

      {/* ==================================================================== */}
      {/* VIEW 1: HOME / PILIH KARTU TEMAN                                     */}
      {/* ==================================================================== */}
      {!activeFriend && (
        <main className="relative z-10 max-w-4xl mx-auto px-5 py-12 md:py-16">
          <div className="text-center mb-10 md:mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#fefae0]/10 border border-[#fefae0]/20 text-xs font-bold tracking-widest uppercase text-amber-200 mb-4 backdrop-blur-sm">
              <Snowflake className="w-3.5 h-3.5" />
              Christmas Wrapped 2026
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-[#fffaf0] drop-shadow-sm">
              A Little Gift For You
            </h1>
            <p className="mt-3 text-[#d8e6de] text-sm md:text-base max-w-md mx-auto">
              Tap your card and enter your secret passcode to unwrap our 2026 memories and a private letter.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
            {FRIENDS_GRID.map((friend) => {
              const Icon = friend.icon;
              return (
                <button
                  key={friend.id}
                  onClick={() => openModal(friend)}
                  className={`group relative text-left p-5 rounded-3xl bg-gradient-to-br ${friend.cardAccent} border backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:scale-[0.98]`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${friend.iconBg}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <Lock className="w-4 h-4 opacity-40 group-hover:opacity-80 transition-opacity" />
                  </div>
                  <h2 className="font-display text-xl font-bold tracking-tight">{friend.name}</h2>
                  <p className="text-xs font-bold opacity-70 mt-0.5">{friend.badge}</p>
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex justify-center">
            {(() => {
              const Icon = EVELYN_FEATURE.icon;
              return (
                <button
                  onClick={() => openModal(EVELYN_FEATURE)}
                  className={`group w-full sm:w-80 text-left p-5 rounded-3xl bg-gradient-to-br ${EVELYN_FEATURE.cardAccent} border transition-all duration-300 hover:-translate-y-1 active:scale-[0.98]`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${EVELYN_FEATURE.iconBg}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <Lock className="w-4 h-4 opacity-40 group-hover:opacity-80 transition-opacity" />
                  </div>
                  <h2 className="font-display text-xl font-bold tracking-tight">{EVELYN_FEATURE.name}</h2>
                  <p className="text-xs font-bold opacity-75 mt-0.5">{EVELYN_FEATURE.badge}</p>
                </button>
              );
            })()}
          </div>

          <div className="mt-12 flex justify-center">
            <button
              onClick={() => {
                setVaultOpen(true);
                setVaultUnlocked(false);
                setVaultPass("");
                setVaultError(false);
              }}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#d8e6de]/60 hover:text-amber-200 transition-colors"
            >
              <KeyRound className="w-3.5 h-3.5" />
              Owner Vault
            </button>
          </div>
        </main>
      )}

      {/* ==================================================================== */}
      {/* VIEW 2: WRAPPED EXPERIENCE & SURAT                                   */}
      {/* ==================================================================== */}
      {activeFriend && (
        <div
          className={`fixed inset-0 z-20 flex flex-col bg-gradient-to-br ${activeFriend.wrappedBg[slideIndex]} transition-all duration-700`}
        >
          <div className="relative z-10 max-w-2xl w-full mx-auto px-5 pt-5">
            <div className="flex items-center gap-1.5 mb-4">
              {Array.from({ length: TOTAL_SLIDES }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-1 flex-1 rounded-full bg-white/20 overflow-hidden"
                >
                  <div
                    className={`h-full rounded-full bg-amber-200 transition-all duration-500 ${
                      idx <= slideIndex ? "w-full" : "w-0"
                    }`}
                  />
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <button
                onClick={closeExperience}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-white/80 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
              <span className="text-xs font-bold tracking-widest uppercase text-amber-200/90">
                {activeFriend.name}'s Wrapped
              </span>
                            <button
                onClick={() => setSlideIndex(0)}
                className="text-white/70 hover:text-white transition-colors"
                title="Restart"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="relative z-10 flex-1 flex items-center justify-center px-5 py-6 overflow-y-auto">
            <div key={slideIndex} className="w-full max-w-xl animate-fadeSlide">
              {slideIndex === 0 && (
                <div className="text-center py-8">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold tracking-widest uppercase text-amber-200 mb-6">
                    <Sparkles className="w-3.5 h-3.5" />
                    2026 Recap
                  </div>
                  <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight">
                    Hey {activeFriend.name},<br />
                    welcome to your<br />
                    <span className="text-amber-200">Christmas Wrapped.</span>
                  </h2>
                  <p className="mt-5 text-white/75 text-base max-w-sm mx-auto">
                    A quick little recap of our year together—and a private letter waiting at the end.
                  </p>
                </div>
              )}

              {slideIndex === 1 && (
                <div className="text-center py-6 px-4">
                  <p className="text-xs font-bold tracking-widest uppercase text-amber-200/90 mb-3">
                    Your 2026 Aura
                  </p>
                  <div className="w-20 h-20 mx-auto rounded-3xl bg-white/10 border border-white/20 flex items-center justify-center mb-6 shadow-lg">
                    <Heart className="w-10 h-10 text-amber-200" />
                  </div>
                  <h2 className="font-display text-4xl md:text-5xl font-bold text-white">
                    {activeFriend.aura}
                  </h2>
                  <p className="mt-4 text-white/80 text-base md:text-lg max-w-md mx-auto leading-relaxed">
                    {activeFriend.auraDesc}
                  </p>
                </div>
              )}

              {slideIndex === 2 && (
                <div className="py-4">
                  <p className="text-center text-xs font-bold tracking-widest uppercase text-amber-200/90 mb-6">
                    Our 2026 in Numbers
                  </p>
                  <div className="space-y-4">
                    {activeFriend.stats.map((st, idx) => (
                      <div
                        key={idx}
                        className="p-5 rounded-3xl bg-white/10 border border-white/15 backdrop-blur-sm flex items-center justify-between gap-4"
                      >
                        <span className="text-sm font-semibold text-white/80">{st.label}</span>
                        <span className="font-display text-2xl md:text-3xl font-bold text-amber-200 text-right">
                          {st.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {slideIndex === 3 && (
                <div className="text-center py-6 px-4">
                  <p className="text-xs font-bold tracking-widest uppercase text-amber-200/90 mb-4">
                    What I Appreciate Most
                  </p>
                  <div className="p-7 md:p-8 rounded-3xl bg-white/10 border border-white/15 backdrop-blur-sm">
                    <Feather className="w-8 h-8 text-amber-200 mx-auto mb-4" />
                    <p className="font-display text-2xl md:text-3xl font-semibold text-white leading-snug">
                      "{activeFriend.highlight}"
                    </p>
                  </div>
                </div>
              )}

              {slideIndex === 4 && (
                <div className="py-2">
                  {!envelopeOpen ? (
                    <div className="text-center py-10">
                      <button
                        onClick={() => setEnvelopeOpen(true)}
                        className="group mx-auto w-28 h-28 rounded-3xl bg-amber-200 text-[#1c3d34] flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95"
                      >
                        <MailOpen className="w-12 h-12 transition-transform group-hover:scale-110" />
                      </button>
                      <h3 className="font-display text-2xl font-bold text-white mt-6">
                        One Last Thing...
                      </h3>
                      <p className="text-white/75 text-sm mt-2">
                        Tap the envelope to read your private letter.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      <div className="p-6 md:p-7 rounded-3xl bg-[#fffaf0] text-[#1f2f2a] shadow-2xl border border-amber-200/60">
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-xs font-extrabold tracking-widest uppercase text-emerald-800/70">
                            Dear {activeFriend.name},
                          </span>
                          <Snowflake className="w-4 h-4 text-emerald-800/40" />
                        </div>
                        <p className="text-sm md:text-base leading-relaxed font-medium text-[#22352f] whitespace-pre-line">
                          {activeFriend.letter}
                        </p>
                        <div className="mt-5 pt-4 border-t border-emerald-900/10 flex items-center justify-between text-xs font-bold text-emerald-900/70">
                          <span>With warmth,</span>
                          <span>Albi</span>
                        </div>
                      </div>

                      <div className="p-5 rounded-3xl bg-white/10 border border-white/15 backdrop-blur-sm">
                        {wishSent ? (
                          <div className="text-center py-3">
                            <div className="w-10 h-10 mx-auto rounded-full bg-emerald-400/20 text-emerald-200 flex items-center justify-center mb-2">
                              <Check className="w-5 h-5" />
                            </div>
                            <p className="font-display text-lg font-bold text-emerald-200">
                              Message saved secretly!
                            </p>
                            <p className="text-xs text-white/75 mt-1">
                              Thank you for your reply, {activeFriend.name}. Merry Christmas!
                            </p>
                          </div>
                        ) : (
                          <form onSubmit={saveWish} className="space-y-3">
                            <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-200">
                              <MessageSquareHeart className="w-4 h-4" />
                              Leave a secret note or reply
                            </label>
                            <textarea
                              rows={3}
                              value={wishText}
                              onChange={(e) => setWishText(e.target.value)}
                              placeholder={`Write anything for Albi, ${activeFriend.name}...`}
                              className="w-full rounded-2xl bg-black/25 border border-white/20 px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-amber-200 resize-none"
                            />
                            <button
                              type="submit"
                              className="w-full py-3 rounded-2xl bg-amber-200 text-[#132a24] font-bold text-sm flex items-center justify-center gap-2 hover:bg-amber-100 transition-colors active:scale-[0.98]"
                            >
                              <Send className="w-4 h-4" />
                              Send Privately
                            </button>
                          </form>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
          <div className="relative z-10 max-w-2xl w-full mx-auto px-5 pb-6 flex items-center justify-between gap-3">
            <button
              onClick={prevSlide}
              disabled={slideIndex === 0}
              className={`px-5 py-3 rounded-2xl font-bold text-sm flex items-center gap-1.5 transition-all ${
                slideIndex === 0
                  ? "opacity-0 pointer-events-none"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              Prev
            </button>

            {slideIndex < TOTAL_SLIDES - 1 ? (
              <button
                onClick={nextSlide}
                className="px-6 py-3 rounded-2xl bg-amber-200 text-[#132a24] font-bold text-sm flex items-center gap-1.5 hover:bg-amber-100 transition-all shadow-lg active:scale-[0.98]"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={closeExperience}
                className="px-6 py-3 rounded-2xl bg-white/15 text-white font-bold text-sm hover:bg-white/25 transition-all"
              >
                Done
              </button>
            )}
          </div>
        </div>
      )}

      {selectedFriend && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/60 backdrop-blur-sm p-5">
          <div
            className={`w-full max-w-sm rounded-3xl bg-[#18332c] border border-white/15 p-6 shadow-2xl ${
              errorShake ? "animate-shake" : ""
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Lock className="w-5 h-5 text-amber-200" />
                <h3 className="font-display text-xl font-bold text-white">
                  Unlock {selectedFriend.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedFriend(null)}
                className="text-white/60 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-[#d8e6de]/80 mb-5">
              Enter your secret passcode to open your 2026 Christmas Wrapped.
            </p>

            <form onSubmit={handleUnlock} className="space-y-4">
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  autoFocus
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Secret passcode..."
                  className="w-full rounded-2xl bg-black/30 border border-white/20 px-4 py-3 pr-11 text-sm text-white placeholder-white/40 focus:outline-none focus:border-amber-200"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

                            {errorShake && (
                <p className="text-xs font-bold text-rose-300">
                  Wrong passcode! Try again.
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-amber-200 text-[#132a24] font-bold text-sm hover:bg-amber-100 transition-colors"
              >
                Open Gift
              </button>
            </form>
          </div>
        </div>
      )}

      {vaultOpen && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/70 backdrop-blur-sm p-5">
          <div
            className={`w-full max-w-md max-h-[85vh] overflow-y-auto rounded-3xl bg-[#18332c] border border-white/15 p-6 shadow-2xl ${
              vaultError ? "animate-shake" : ""
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <KeyRound className="w-5 h-5 text-amber-200" />
                <h3 className="font-display text-xl font-bold text-white">Owner Vault</h3>
              </div>
              <button
                onClick={() => setVaultOpen(false)}
                className="text-white/60 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {!vaultUnlocked ? (
              <form onSubmit={handleVaultUnlock} className="space-y-4">
                <input
                  type="password"
                  autoFocus
                  value={vaultPass}
                  onChange={(e) => setVaultPass(e.target.value)}
                  placeholder="Admin passcode..."
                  className="w-full rounded-2xl bg-black/30 border border-white/20 px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-amber-200"
                />
                <button
                  type="submit"
                  className="w-full py-3 rounded-2xl bg-amber-200 text-[#132a24] font-bold text-sm hover:bg-amber-100 transition-colors"
                >
                  Unlock Vault
                </button>
              </form>
            ) : (
              <div className="space-y-3">
                <p className="text-xs text-[#d8e6de]/70">
                  Pesan baru sekarang masuk langsung ke dashboard <strong>Formspree</strong>. Ini arsip lokal perangkat ini:
                </p>
                {wishes.length === 0 ? (
                  <p className="text-sm text-white/50 text-center py-6">
                    Belum ada pesan di localStorage perangkat ini.
                  </p>
                ) : (
                  wishes.map((w) => (
                    <div
                      key={w.id}
                      className="p-4 rounded-2xl bg-black/25 border border-white/10"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-amber-200 text-sm">{w.from}</span>
                        <button
                          onClick={() => deleteWish(w.id)}
                          className="text-white/40 hover:text-rose-300"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-sm text-white/90 whitespace-pre-line">{w.message}</p>
                      <p className="text-[11px] text-white/40 mt-2">{w.createdAt}</p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

                  
