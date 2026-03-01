// ============================================================
// CUSTOMIZE THIS FILE WITH YOUR OWN CONTENT
// Replace placeholder text with your real memories & feelings
// Add your real image filenames to the images array
// ============================================================

export const PASSCODE = "1234"; // 🔒 CHANGE THIS to your secret passcode

export const seasons = [
  {
    id: 1,
    title: "The Beginning",
    subtitle: "When the world shifted",
    color: "#fce7f3",
    accentColor: "#f43f5e",
    image: "season-1.jpeg", // Place your image in public/images/roadmap/
    text: `I still remember the exact moment I saw you for the first time. Time didn't slow down dramatically like in the movies — it just stopped. Completely. And in that stillness, something in me already knew. I didn't know your name yet, didn't know your laugh, didn't know how you take your tea or what makes you cry at 2am. But I knew, in the quiet way hearts sometimes know things before the mind catches up, that you were going to matter to me more than I could explain.`,
  },
  {
    id: 2,
    title: "Getting to Know You",
    subtitle: "Every conversation, a new world",
    color: "#fff7ed",
    accentColor: "#f97316",
    image: "season-2.jpeg",
    text: `The more I learned about you, the more I wanted to know. You have this way of talking about things you love — your eyes do this thing, this quiet brightening, like someone turned up the light inside you. I found myself asking questions just to see it happen. What is your favorite childhood memory? What do you dream about? I wasn't trying to fall. But there's no trying involved when someone like you is in the room.`,
  },
  {
    id: 3,
    title: "The First Laugh",
    subtitle: "That sound I chase every day",
    color: "#fef9c3",
    accentColor: "#eab308",
    image: "season-3.jpeg",
    text: `Your laugh is the most honest thing I have ever heard. It catches me off guard every single time — like a song I didn't know I was waiting for. The first time I made you laugh, genuinely laugh, I thought: I want to earn that sound every day for as long as I possibly can. I keep a mental archive of every version of your laugh. The surprised one. The quiet giggle. The full, unguarded one. They are all my favorites.`,
  },
  {
    id: 4,
    title: "Falling Quietly",
    subtitle: "Without even realizing it",
    color: "#ede9fe",
    accentColor: "#8b5cf6",
    image: "season-4.jpeg",
    text: `They never tell you that falling in love doesn't feel like falling at all. It feels more like arriving somewhere you didn't know you were headed, and realizing with a quiet shock that this is it. This is where you were going all along. Every small moment with you started to glow at the edges — the way you say my name, the way you reach for my hand without looking, the way you remember things I mentioned once and never thought you'd hold.`,
  },
  {
    id: 5,
    title: "The Hard Days",
    subtitle: "When love showed its depth",
    color: "#e0f2fe",
    accentColor: "#0284c7",
    image: "season-5.jpeg",
    text: `Love isn't only the golden hours. Sometimes it is sitting with someone in their sadness and choosing to stay. Sometimes it is swallowing your own frustration because their peace matters more than being right. I learned something about myself through the hard days with you: I am a better, softer, more patient version of myself when I am loving you. You make me want to be the kind of person you deserve. That is the truest thing I know.`,
  },
  {
    id: 6,
    title: "Ordinary Magic",
    subtitle: "The small things that became everything",
    color: "#dcfce7",
    accentColor: "#16a34a",
    image: "season-6.jpeg",
    text: `The most romantic moments with you have never been the grand ones. They are the small, unhurried ones. Morning light on your face. The way you hum when you're happy without knowing you're doing it. The silence between us that never feels empty. I have realized that with the right person, ordinary Tuesday afternoons become the memories you return to. You have made every ordinary day feel like something worth remembering.`,
  },
  {
    id: 7,
    title: "How You Changed Me",
    subtitle: "The person I am because of you",
    color: "#fce7f3",
    accentColor: "#db2777",
    image: "season-7.jpeg",
    text: `Before you, I kept a wall up that I convinced myself was just being careful. You didn't tear it down. You simply stood outside it so consistently, so warmly, that I eventually opened the door myself. You changed me not by demanding it, but by making me feel safe enough to change on my own. I am more open, more present, more willing to be known. I have you to thank for the best parts of who I am becoming.`,
  },
  {
    id: 8,
    title: "What I Admire",
    subtitle: "The things I notice when no one is watching",
    color: "#fff7ed",
    accentColor: "#ea580c",
    image: "season-8.jpeg",
    text: `I admire the way you carry your kindness so naturally, like it costs you nothing, even when I know it does. I admire how hard you work, even on the days your energy is borrowed. I admire the way you love the people in your life — fiercely and quietly at once. I admire your mind, the unexpected directions it travels. And I admire the way you let yourself feel things fully, without apology. You are one of the most genuinely remarkable people I have ever had the fortune of being near.`,
  },
  {
    id: 9,
    title: "What I Promise",
    subtitle: "Things I mean every single day",
    color: "#ede9fe",
    accentColor: "#7c3aed",
    image: "season-9.jpeg",
    text: `I promise to keep choosing you, especially on the days when choosing feels hard. I promise to listen — not just to the words but to the silences. I promise to never let you feel alone while I am here. I promise to celebrate you the way you deserve to be celebrated: loudly and without condition. I promise to be honest even when it is uncomfortable, because you deserve honesty more than you deserve comfort. And I promise to keep trying — to be better, to show up, to love you in ways you can actually feel.`,
  },
  {
    id: 10,
    title: "Here & Now",
    subtitle: "Everything I feel in this moment",
    color: "#fef3c7",
    accentColor: "#d97706",
    image: "season-10.jpeg",
    text: `If I could give you anything, it would be the ability to see yourself the way I see you. Luminous. Worthy. Deeply, profoundly enough. You don't need to earn my love — you have never needed to. It has simply been here, growing quietly and steadily, the way good things grow. I am grateful every single day that I get to know you, to love you, to be in your orbit. You are my favorite story. And I am so glad we are still in the middle of it.`,
  },
];

// ============================================================
// MEMORY IMAGES
// Place your memory images in: public/images/memories/
// Name them: memory-1.jpg, memory-2.jpg, etc.
// Add as many as you like — the gallery will auto-arrange them
// ============================================================
export const memoryImages = Array.from({ length: 36 }, (_, i) => ({
  id: i + 1,
  src: `memory-${i + 1}.jpeg`,
  caption: "",
}));

// ============================================================
// MUSIC FILES
// Place your music files in: public/music/
// Naming convention: ARTIST_song_name.mp3
// Everything before the first '_' is the artist name,
// everything after is the song title (underscores become spaces).
// ============================================================
function parseTrack(filename) {
  const name = filename.replace(/\.mp3$/i, '');
  const sep = name.indexOf('_');
  const artist = sep > 0 ? name.slice(0, sep).replace(/-/g, ' ') : name;
  const songName = sep > 0
    ? name.slice(sep + 1).replace(/_/g, ' ')
    : name;
  // Title-case helper
  const titleCase = (s) => s.replace(/\b\w/g, (c) => c.toUpperCase());
  return { filename, artist: titleCase(artist), songName: titleCase(songName) };
}

export const musicPlaylist = [
  "OXYGEN-TLB_o_lolu_fe.mp3",
  "JVKE_golden_hour.mp3",
  "BEE-KRIZ_hallelujah.mp3",
  "ANENDLESSOCEAN_make_you_feel_my_love.mp3",
].map(parseTrack);
