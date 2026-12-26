/* ============================================================
   ✿  EDIT EVERYTHING PERSONAL IN THIS ONE FILE  ✿
   ------------------------------------------------------------
   • Text: just change the words between the quotes.
   • Photos: put image files in  images/photos/  and list them
     in the `photos` section below (see the example).
   • Anything left empty ("") is simply hidden on the live site.
     When you preview on your own computer, empty spots show a
     little dashed "✎ add this" reminder so you know what's left.
   • Keep the commas and quotes — if the page goes blank after an
     edit, a missing comma or quote is almost always the reason.
   ============================================================ */

window.BIRTHDAY = {

  /* ---------- The basics ---------- */
  name: "My Soul Sister",                       // her name, shown big on the welcome page
  from: "your homegirl",             // how you sign the letter
  date: "January 11, 2027",          // her birthday
  years: 8,                          // years of friendship
  candles: 5,                        // number of candles on the cakes

  /* ---------- Page 1: Welcome ---------- */
  welcome: {
    eyebrow: "a little something made with love",
    intro: "Eight years of friendship, a million little memories, and still so much more to come.",
  },

  /* ---------- Background music ----------
     Leave file as "" to use the built-in music-box "Happy Birthday".
     To use your own song instead: put an .mp3 in the audio/ folder
     and write its path, e.g.  file: "audio/our-song.mp3"           */
  music: {
    file: "",
  },

  /* ---------- Page 2: Our Memories (photo gallery) ----------
     One line per photo. Only `src` is required.
       src     : path to the photo
       caption : a short caption (optional)
       date    : any text, e.g. "Summer 2021" (optional)
       layout  : "polaroid", "scrapbook" or "collage" (optional —
                 if you leave it out, photos are spread across all
                 three styles automatically)

     Example:
       { src: "images/photos/beach.jpg", caption: "our beach day", date: "July 2022" },
  */
  /* Videos work too: use `video` + `poster` instead of `src`
     (see the video lines below). Captions and dates are optional. */
  photos: [
    { src: "images/photos/img-0014.jpg", thumb: "images/photos/img-0014-sm.jpg", caption: "", date: "", layout: "polaroid" },
    { src: "images/photos/img-0158.jpg", thumb: "images/photos/img-0158-sm.jpg", caption: "", date: "", layout: "polaroid" },
    { src: "images/photos/img-0450.jpg", thumb: "images/photos/img-0450-sm.jpg", caption: "", date: "", layout: "polaroid" },
    { src: "images/photos/img-3508.jpg", thumb: "images/photos/img-3508-sm.jpg", caption: "", date: "", layout: "polaroid" },
    { src: "images/photos/img-0895.jpg", thumb: "images/photos/img-0895-sm.jpg", caption: "", date: "", layout: "scrapbook" },
    { video: "videos/video-1373.mp4", poster: "videos/video-1373-poster.jpg",   caption: "", date: "", layout: "scrapbook" },
    { src: "images/photos/img-0931.jpg", thumb: "images/photos/img-0931-sm.jpg", caption: "", date: "", layout: "scrapbook" },
    { src: "images/photos/img-1427.jpg", thumb: "images/photos/img-1427-sm.jpg", caption: "", date: "", layout: "scrapbook" },
    { src: "images/photos/img-0770.jpg", thumb: "images/photos/img-0770-sm.jpg", caption: "", date: "", layout: "collage" },
    { video: "videos/video-0707.mp4", poster: "videos/video-0707-poster.jpg",   caption: "", date: "", layout: "collage" },
    { src: "images/photos/img-2207.jpg", thumb: "images/photos/img-2207-sm.jpg", caption: "", date: "", layout: "collage" },
    { video: "videos/video-0706.mp4", poster: "videos/video-0706-poster.jpg",   caption: "", date: "", layout: "collage" },
  ],

  /* ---------- Page 3: Eight Years of Friendship (timeline) ----------
     One block per moment, in order. Fill in what you like:
       when  : "2019", "Freshman year", "That one summer"...
       kind  : "milestone", "funny", "adventure" or "memory"
       title : a short headline
       story : the story, in your own words
       photo : optional, e.g. "images/photos/first-trip.jpg"
     Empty blocks are hidden on the live site. Add or delete blocks freely. */
  timeline: [
    { when: "01", kind: "milestone", title: "The Unexpected Beginning 🌷", photo: "",
      story: "It all started in junior high school. And honestly, we didn't even like each other when we first met. 😂 Little did we know that life had something completely different planned for us. Back then, we were just two girls who had no idea that one day we'd become such an important part of each other's lives. Who would've thought that the person I didn't like at first would become one of my favorite people? 💗" },
    { when: "02", kind: "funny", title: "Plot Twist: We Became Besties 😂", photo: "",
      story: "Somewhere in 8th grade, things started changing. Between random conversations, sitting together, laughing, spending time at school, and all the little things in between, we slowly became close. There wasn't one particular moment when we decided to become best friends. It just happened naturally, without either of us realizing it. And honestly, I'm so glad it did. Sometimes the best friendships are the ones you never see coming. 🥹" },
    { when: "03", kind: "funny", title: "Our Unlimited Laughs 🤣", photo: "",
      story: "If there's one thing I know, it's that we can turn the smallest, most ridiculous things into the funniest memories. From our silly jokes and random conversations to laughing over things nobody else would understand, there's never a shortage of laughter with you. Some of my favorite memories aren't even big moments; they're just the little silly moments we shared. And I wouldn't trade them for anything. 😂💕" },
    { when: "04", kind: "memory", title: "Our Little Secrets 🤫", photo: "",
      story: "From sharing secrets and gossip to telling each other every little detail, you've become someone I can share almost everything with. The random updates, the serious talks, the unnecessary details, and the things that probably nobody else needs to know. 😂 I love that we can talk about literally anything and never run out of things to say. Thank you for being my person to share all the little things with. 💗" },
    { when: "05", kind: "memory", title: "Through Thick and Thin 🫂", photo: "",
      story: "We've shared so many different chapters of life, the happy moments, the difficult ones, the unexpected changes, and everything in between. Thank you for being someone I can laugh with, talk to, and share my life with. I'm grateful for all the times we've been there for each other. Life isn't always perfect, but having a friendship like ours makes the journey a little more beautiful. 🥹" },
    { when: "06", kind: "adventure", title: "Adventures & Memories 🦋", photo: "",
      story: "Every picture, every outing, every random plan, every little adventure, and every moment we've shared has become a part of our story. We've made memories that will always make me smile whenever I look back at them. And the best part? There are still so many more memories waiting for us. I hope we never stop finding little reasons to laugh, explore, and make beautiful memories together. 📸💕" },
    { when: "07", kind: "memory", title: "Distance Changed Nothing 🌍", photo: "",
      story: "Life took us in different directions, and there were times when we couldn't be together like before. But somehow, nothing ever changed between us. Whenever we got the time to talk, we'd catch up on everything happening in our lives, sharing every little detail, every happy moment, every struggle, and all the random things in between. It never mattered how much time had passed or how far apart we were. Talking to you always felt just like old times. That's when I realized that real friendship isn't about talking every single day or being physically together. It's about knowing that no matter where life takes us, we'll always have each other. 🥹💗" },
    { when: "08", kind: "milestone", title: "Forever My Soul Sister 💌", photo: "",
      story: "From two girls who didn't even like each other in junior high to eight years of friendship that I wouldn't trade for anything. If someone had told us back then that we'd become this close, I probably wouldn't have believed them. 😂\n\nThank you for being part of my childhood, my memories, my laughter, my secrets, and so many chapters of my life.\n\nI hope we get to witness each other's dreams come true, celebrate countless birthdays, make more memories, and keep telling each other every little detail of our lives.\n\nNo matter how much life changes, how far apart we are, or how busy we get, I hope one thing never does: US.\n\nHappy Birthday, my soul sister. I love you endlessly. Here's to forever. 💗\n\nLove you, from your bridesmaid 💗" },
  ],

  /* ---------- Page 4: The Letter ---------- */
  letter: {
    greeting: "my dearest soul sister,",
    paragraphs: [
      "Happy birthday to one of my favorite people. Eight years — that's eight years of laughs, little moments, growing up, and memories I wouldn't trade for anything.",
      "Thank you for being part of my story. I hope this new chapter brings you the kind of happiness that stays, the kind of love that feels safe, and all the little things your heart has been wishing for.",
      "No matter how busy life gets or how much things change, I hope you always know how loved and appreciated you are. Here's to more memories, more laughter, and many more years of us.",
      "May each year be better than the last, not in numbers but in how it feels.",
    ],
    signoff: "Love you always ♡",
  },

  /* ---------- Page 5: Reasons Why You're Special ----------
     ✎ These are STARTER reasons — rewrite any that don't sound like
     you, and add your own inside jokes. Each card:
       emoji, title (shown on the front), message (revealed on flip),
       mood: "funny", "sweet" or "deep" (just changes the card color) */
  reasons: [
    { emoji: "🏆", mood: "funny", title: "Eight whole years of me",   message: "You've put up with me for eight whole years. Honestly, someone should give you an award." },
    { emoji: "🏡", mood: "sweet", title: "You feel like home",        message: "Being around you never feels like effort. With you, I get to be completely, unapologetically me." },
    { emoji: "🤫", mood: "funny", title: "You know too much",         message: "You know way too many of my secrets — so technically, I have to keep you forever." },
    { emoji: "🌷", mood: "deep",  title: "We grew up together",       message: "So much has changed over the years, and somehow we kept choosing each other. That's rare, and I never take it for granted." },
    { emoji: "📱", mood: "funny", title: "Our conversations",         message: "We can talk for hours about absolutely nothing and it's still the best part of my day." },
    { emoji: "✨", mood: "sweet", title: "Ordinary days, but better", message: "Even the most boring plans turn into memories when you're there." },
    { emoji: "🫶", mood: "deep",  title: "You show up",               message: "On the good days and the hard ones, you've been there. I hope you know I'll always show up for you too." },
    { emoji: "🙃", mood: "funny", title: "You get my weird",          message: "My humor, my moods, my chaos — you understand all of it, no translation needed." },
    { emoji: "🌙", mood: "sweet", title: "Your heart",                message: "You care so deeply about the people you love. The world is softer because you're in it." },
    { emoji: "🌱", mood: "deep",  title: "You inspire me",            message: "Watching you grow into who you are makes me so proud to call you my best friend." },
    { emoji: "🎀", mood: "sweet", title: "You're my person",          message: "Out of everyone in the whole world, I'm so lucky I got you." },
    { emoji: "🥂", mood: "deep",  title: "Everything still ahead",    message: "Eight years down, and I truly believe the best memories are still waiting for us." },
  ],

  /* ---------- Page 6: Final Surprise ---------- */
  finale: {
    headline: "No matter where life takes us, you'll always have a special place in my heart.",
    message: "Thank you for eight years of friendship. I hope this year is gentle with you, full of beautiful surprises, and everything you deserve. Never forget how special you are. Here's to us and all the memories still waiting to happen. ♡",
    closing: "Happy birthday, homegirl! 🎀",
  },
};
