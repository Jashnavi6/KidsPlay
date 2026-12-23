/* ==========================================================================
   KidPlay - Video Catalog & Categories (js/videos.js)
   ========================================================================== */
(function () {
  "use strict";

  function getRootPrefix() {
    if (document.body && document.body.dataset.root) {
      return document.body.dataset.root;
    }
    return window.location.pathname.includes("/pages/") ? "../" : "./";
  }

  function assetPath(relPath) {
    return getRootPrefix() + relPath.replace(/^\.?\//, "");
  }

  function pagePath(pageFile) {
    const clean = pageFile.replace(/^\.?\//, "");
    if (clean === "index.html") return getRootPrefix() + "index.html";
    return getRootPrefix() + "pages/" + clean;
  }

  const categories = [
    { id: "cocomelon", name: "CoComelon Rhymes", emoji: "🍉", color: "linear-gradient(135deg, #22c55e, #16a34a)", description: "Sing along with JJ, buses, bath time, and bright ABCs!" },
    { id: "telugu", name: "Telugu Rhymes", emoji: "🦜", color: "linear-gradient(135deg, #f97316, #ea580c)", description: "Classic Telugu nursery rhymes like Chitti Chilakamma & Vaana Vaana!" },
    { id: "english", name: "English Rhymes", emoji: "🎶", color: "linear-gradient(135deg, #8b5cf6, #ec4899)", description: "Timeless English songs—Twinkle Twinkle, Old MacDonald & Phonics!" },
    { id: "science", name: "Science & Space", emoji: "🚀", color: "linear-gradient(135deg, #4f46e5, #7b61ff)", description: "Blast off into rockets, planets, and cool dino discoveries!" },
    { id: "stories", name: "Bedtime Stories", emoji: "🌙", color: "linear-gradient(135deg, #312e81, #6d28d9)", description: "Gentle illustrated tales for cozy evenings and sweet dreams." },
    { id: "art", name: "Art & Crafts", emoji: "🎨", color: "linear-gradient(135deg, #ff6b6b, #ff9f43)", description: "Paint rainbows, fold origami, and make colorful creations." },
    { id: "music", name: "Music & Dance", emoji: "🎵", color: "linear-gradient(135deg, #06d6a0, #2ec4b6)", description: "Clap, wiggle, and sing along to cheerful kid-safe beats." },
    { id: "animals", name: "Animals & Nature", emoji: "🐳", color: "linear-gradient(135deg, #0284c7, #06b6d4)", description: "Meet friendly whales, forest critters, and ocean wonders." },
    { id: "math", name: "Math & Puzzles", emoji: "🧩", color: "linear-gradient(135deg, #db2777, #7b61ff)", description: "Playful numbers, pizza fractions, and castle brain teasers!" }
  ];

  const videos = [
    // -------- CoComelon Rhymes (Verified YouTube IDs) --------
    {
      id: "cm-01",
      title: "Wheels on the Bus — CoComelon Nursery Rhyme",
      channel: "CoComelon",
      categoryId: "cocomelon",
      category: "CoComelon Rhymes",
      ageGroup: "3-5",
      duration: "03:48",
      durationSeconds: 228,
      views: "6.8B",
      rating: "5.0",
      publishedAt: "2026-12-22",
      youtubeId: "e_04ZrNroTo",
      altYoutubeId: "9UasekNr8KI",
      mp4Url: "https://archive.org/download/wheels-on-the-bus-nursery-rhymes-pbs-kids/Wheels%20on%20the%20Bus%20_%20Nursery%20Rhymes%20_%20PBS%20KIDS.mp4",
      thumbnail: "assets/thumbnails/cocomelon-bus.svg",
      animationTheme: "music",
      accent: "#22c55e",
      tags: ["cocomelon", "wheels on the bus", "bus", "rhyme", "kids song", "english"],
      description: "Ride along with JJ and family as the wheels on the bus go round and round, the wipers go swish, and the horn goes beep beep beep!",
      chapters: [
        { time: 0, label: "Wheels Go Round & Round" },
        { time: 58, label: "Wipers Swish & Horn Beeps" },
        { time: 132, label: "Doors Open & Shut" },
        { time: 185, label: "All Through the Town" }
      ],
      funFact: "Wheels on the Bus is one of the most-watched children's songs ever—sung in dozens of languages around the world!",
      quiz: { question: "What sound does the horn on the bus make?", options: ["Beep, beep, beep!", "Meow, meow!", "Quack, quack!"], answerIndex: 0 }
    },
    {
      id: "cm-02",
      title: "Bath Song — Scrub-a-Dub-Dub! | CoComelon",
      channel: "CoComelon",
      categoryId: "cocomelon",
      category: "CoComelon Rhymes",
      ageGroup: "3-5",
      duration: "02:51",
      durationSeconds: 171,
      views: "7.0B",
      rating: "5.0",
      publishedAt: "2026-12-21",
      youtubeId: "WRVsOCh907o",
      thumbnail: "assets/thumbnails/cocomelon-bath.svg",
      animationTheme: "ocean",
      accent: "#06b6d4",
      tags: ["cocomelon", "bath song", "bubbles", "wash", "hygiene", "rhyme"],
      description: "Splash into bubbly bath time fun with JJ and learn how to wash hair, ears, hands, and toes—doo doo doo doo doo doo!",
      chapters: [
        { time: 0, label: "Bubble Tub Ready!" },
        { time: 46, label: "Wash Your Hands & Face" },
        { time: 102, label: "Shampoo Hair Time" },
        { time: 140, label: "Squeaky Clean!" }
      ],
      funFact: "Soap bubbles are round because a sphere holds the most air inside using the smallest possible amount of soapy film!",
      quiz: { question: "What helps wash away dirt during bath time?", options: ["Sand", "Soap and warm water", "Glitter"], answerIndex: 1 }
    },
    {
      id: "cm-03",
      title: "Baby Shark — CoComelon Sing-Along",
      channel: "CoComelon",
      categoryId: "cocomelon",
      category: "CoComelon Rhymes",
      ageGroup: "3-5",
      duration: "02:45",
      durationSeconds: 165,
      views: "2.3B",
      rating: "4.9",
      publishedAt: "2026-12-20",
      youtubeId: "020g-0hhCAU",
      thumbnail: "assets/thumbnails/cocomelon-shark.svg",
      animationTheme: "ocean",
      accent: "#0284c7",
      tags: ["cocomelon", "baby shark", "shark", "ocean", "song", "dance"],
      description: "Swim with Baby Shark, Mommy Shark, Daddy Shark, Grandma, and Grandpa Shark in this super-catchy underwater family dance!",
      chapters: [
        { time: 0, label: "Baby Shark Swim" },
        { time: 48, label: "Mommy & Daddy Shark" },
        { time: 96, label: "Grandma & Grandpa Shark" },
        { time: 132, label: "Safe at Last!" }
      ],
      funFact: "Baby sharks are called 'pups' and can swim all by themselves the moment they are born!",
      quiz: { question: "What is a baby shark called?", options: ["A pup", "A kitten", "A chick"], answerIndex: 0 }
    },
    {
      id: "cm-04",
      title: "The ABC Song — Alphabet Fun | CoComelon",
      channel: "CoComelon",
      categoryId: "cocomelon",
      category: "CoComelon Rhymes",
      ageGroup: "3-5",
      duration: "03:05",
      durationSeconds: 185,
      views: "420M",
      rating: "4.9",
      publishedAt: "2026-12-19",
      youtubeId: "_UR-l3QI2nE",
      thumbnail: "assets/thumbnails/cocomelon-abc.svg",
      animationTheme: "art",
      accent: "#16a34a",
      tags: ["cocomelon", "abc", "alphabet", "letters", "learning", "rhyme"],
      description: "Clap and sing all 26 letters from A to Z with colorful building blocks and cheerful ABCkidTV / CoComelon animations!",
      chapters: [
        { time: 0, label: "Letters A to G" },
        { time: 48, label: "Letters H to P" },
        { time: 102, label: "Letters Q to Z" },
        { time: 148, label: "Sing It Again!" }
      ],
      funFact: "The tune of the ABC Song is actually the exact same melody as 'Twinkle, Twinkle, Little Star'!",
      quiz: { question: "How many letters are in the English alphabet?", options: ["20", "26", "30"], answerIndex: 1 }
    },

    // -------- Telugu Rhymes (Verified YouTube IDs) --------
    {
      id: "tl-01",
      title: "Chitti Chilakamma Amma Kottinda — Telugu Rhyme",
      channel: "Infobells Telugu",
      categoryId: "telugu",
      category: "Telugu Rhymes",
      ageGroup: "3-5",
      duration: "02:32",
      durationSeconds: 152,
      views: "380M",
      rating: "5.0",
      publishedAt: "2026-12-22",
      youtubeId: "4TpW-Qfjd-0",
      thumbnail: "assets/thumbnails/telugu-chilakamma.svg",
      animationTheme: "nature",
      accent: "#ea580c",
      tags: ["telugu", "telugu rhymes", "chitti chilakamma", "infobells", "parrot", "చిట్టి చిలకమ్మ"],
      description: "చిట్టి చిలకమ్మ అమ్మ కొట్టిందా? Sing along to Andhra and Telangana's most beloved green parrot rhyme with colorful Infobells animation!",
      chapters: [
        { time: 0, label: "Chitti Chilakamma" },
        { time: 42, label: "Thotaki Vellava?" },
        { time: 88, label: "Pandu Techava?" },
        { time: 120, label: "Gutilo Pettava?" }
      ],
      funFact: "Parrots can mimic human voices and love munching on sweet mangoes, guavas, and crunchy seeds!",
      quiz: { question: "In Telugu, what does 'Chilakamma' mean?", options: ["Little parrot", "Yellow bus", "Rain cloud"], answerIndex: 0 }
    },
    {
      id: "tl-02",
      title: "Vaana Vaana Vallappa — Telugu Rain Rhyme",
      channel: "Infobells Telugu",
      categoryId: "telugu",
      category: "Telugu Rhymes",
      ageGroup: "3-5",
      duration: "02:18",
      durationSeconds: 138,
      views: "195M",
      rating: "4.9",
      publishedAt: "2026-12-20",
      youtubeId: "oulJGy9GoTc",
      thumbnail: "assets/thumbnails/telugu-vaana.svg",
      animationTheme: "ocean",
      accent: "#0284c7",
      tags: ["telugu", "telugu rhymes", "vaana vaana vallappa", "rain", "infobells", "వాన వాన వల్లప్పా"],
      description: "వాన వాన వల్లప్పా, వాకిలి తిరుగు చెల్లెప్పా! Dance under the rain clouds with playful umbrellas and paper boats!",
      chapters: [
        { time: 0, label: "Vaana Vaana Vallappa" },
        { time: 38, label: "Paper Boats in Puddles" },
        { time: 80, label: "Rainbow Appears" },
        { time: 112, label: "Happy Rain Song" }
      ],
      funFact: "When sunlight shines through falling raindrops, it splits into a 7-color rainbow in the sky!",
      quiz: { question: "What does 'Vaana' mean in Telugu?", options: ["Rain", "Moon", "Train"], answerIndex: 0 }
    },
    {
      id: "tl-03",
      title: "Chal Chal Gurram — Classic Telugu Rhyme",
      channel: "Infobells Telugu",
      categoryId: "telugu",
      category: "Telugu Rhymes",
      ageGroup: "3-5",
      duration: "02:24",
      durationSeconds: 144,
      views: "148M",
      rating: "4.9",
      publishedAt: "2026-12-18",
      youtubeId: "VMXHQRLRywY",
      thumbnail: "assets/thumbnails/telugu-gurram.svg",
      animationTheme: "music",
      accent: "#d97706",
      tags: ["telugu", "telugu rhymes", "chal chal gurram", "horse", "infobells", "చల్ చల్ గుర్రం"],
      description: "చల్ చల్ గుర్రం చలాకి గుర్రం! Bounce along to this joyful Telugu galloping horse rhyme for toddlers and kids.",
      chapters: [
        { time: 0, label: "Chal Chal Gurram!" },
        { time: 40, label: "Gallop Across the Meadow" },
        { time: 84, label: "Jump & Clap Rhythm" },
        { time: 116, label: "Finale Cheer" }
      ],
      funFact: "Horses can sleep while standing up because their strong leg joints lock safely in place!",
      quiz: { question: "Which animal is 'Gurram' in Telugu?", options: ["Horse", "Elephant", "Duck"], answerIndex: 0 }
    },
    {
      id: "tl-04",
      title: "Chitti Chilakamma 3D — Telugu Kids Song",
      channel: "Kinder Network",
      categoryId: "telugu",
      category: "Telugu Rhymes",
      ageGroup: "3-5",
      duration: "02:10",
      durationSeconds: 130,
      views: "82M",
      rating: "4.8",
      publishedAt: "2026-12-16",
      youtubeId: "w8X41Aom9JM",
      thumbnail: "assets/thumbnails/telugu-chilakamma-3d.svg",
      animationTheme: "nature",
      accent: "#16a34a",
      tags: ["telugu", "telugu rhymes", "chitti chilakamma 3d", "mango", "parrot", "kids"],
      description: "A bright 3D animated version of the timeless Chitti Chilakamma Telugu rhyme with golden mangoes and cheerful forest friends!",
      chapters: [
        { time: 0, label: "Meet the 3D Parrot" },
        { time: 36, label: "Mango Garden Visit" },
        { time: 76, label: "Sweet Fruit Surprise" },
        { time: 105, label: "Sing Along Again" }
      ],
      funFact: "India is famous for growing more than 1,000 delicious varieties of mangoes—called the 'King of Fruits'!",
      quiz: { question: "Which sweet yellow fruit does the parrot pick in the garden?", options: ["Mango", "Broccoli", "Onion"], answerIndex: 0 }
    },

    // -------- English Rhymes (Verified YouTube IDs) --------
    {
      id: "en-01",
      title: "Twinkle Twinkle Little Star — English Rhyme",
      channel: "Super Simple Songs",
      categoryId: "english",
      category: "English Rhymes",
      ageGroup: "3-5",
      duration: "02:35",
      durationSeconds: 155,
      views: "2.2B",
      rating: "5.0",
      publishedAt: "2026-12-22",
      youtubeId: "yCjJyiqpAuU",
      mp4Url: "https://archive.org/download/pkvideocollection/Twinkle%20Twinkle%20Little%20Star%20_%20I%20Love%20to%20Learn%20with%20PlayKids%20_%20Kids%20songs.mp4",
      thumbnail: "assets/thumbnails/english-twinkle.svg",
      animationTheme: "night",
      accent: "#7c3aed",
      tags: ["english", "english rhymes", "twinkle twinkle", "star", "lullaby", "super simple"],
      description: "Twinkle, twinkle, little star, how I wonder what you are! A calm, glowing nighttime classic for bedtime and sing-along time.",
      chapters: [
        { time: 0, label: "Twinkle Little Star" },
        { time: 42, label: "Up Above the World" },
        { time: 88, label: "Like a Diamond in the Sky" },
        { time: 122, label: "Goodnight Lullaby" }
      ],
      funFact: "Stars appear to twinkle because Earth's moving air bends their light slightly on the way to our eyes!",
      quiz: { question: "What is the little star compared to in the rhyme?", options: ["A diamond in the sky", "A pizza slice", "A bicycle wheel"], answerIndex: 0 }
    },
    {
      id: "en-02",
      title: "Old MacDonald Had a Farm — English Rhyme",
      channel: "Super Simple Songs",
      categoryId: "english",
      category: "English Rhymes",
      ageGroup: "3-5",
      duration: "03:32",
      durationSeconds: 212,
      views: "1.1B",
      rating: "4.9",
      publishedAt: "2026-12-20",
      youtubeId: "_6HzoUcx3eo",
      thumbnail: "assets/thumbnails/english-macdonald.svg",
      animationTheme: "nature",
      accent: "#dc2626",
      tags: ["english", "english rhymes", "old macdonald", "farm", "animals", "e-i-e-i-o"],
      description: "Visit Old MacDonald's sunny red barn and sing along with cows, ducks, sheep, pigs, and horses—E-I-E-I-O!",
      chapters: [
        { time: 0, label: "Welcome to the Farm" },
        { time: 54, label: "Moo Cow & Oink Pig" },
        { time: 118, label: "Quack Duck & Neigh Horse" },
        { time: 170, label: "Big Barnyard Chorus" }
      ],
      funFact: "Cows make best friends in their herd and can recognize over 50 other cow faces!",
      quiz: { question: "What sound does a cow make on Old MacDonald's farm?", options: ["Moo, moo!", "Roar!", "Chirp!"], answerIndex: 0 }
    },
    {
      id: "en-03",
      title: "Johny Johny Yes Papa — LooLoo Kids",
      channel: "LooLoo Kids",
      categoryId: "english",
      category: "English Rhymes",
      ageGroup: "3-5",
      duration: "01:41",
      durationSeconds: 101,
      views: "6.9B",
      rating: "4.9",
      publishedAt: "2026-12-19",
      youtubeId: "F4tHL8reNCs",
      thumbnail: "assets/thumbnails/english-johny.svg",
      animationTheme: "art",
      accent: "#ec4899",
      tags: ["english", "english rhymes", "johny johny yes papa", "looloo kids", "sugar", "nursery rhyme"],
      description: "Johny, Johny? Yes, Papa! Eating sugar? No, Papa! A giggly classic rhyme that reminds little ones about honesty.",
      chapters: [
        { time: 0, label: "Johny in the Kitchen" },
        { time: 28, label: "Eating Sugar?" },
        { time: 56, label: "Open Your Mouth!" },
        { time: 80, label: "Ha Ha Ha!" }
      ],
      funFact: "Eating too much sugar can tickle tiny bugs on your teeth—brushing twice a day keeps your smile sparkly!",
      quiz: { question: "How many times a day should kids brush their teeth?", options: ["Twice a day", "Once a month", "Never"], answerIndex: 0 }
    },
    {
      id: "en-04",
      title: "Phonics Song with TWO Words (A–Z) — ChuChu TV",
      channel: "ChuChu TV",
      categoryId: "english",
      category: "English Rhymes",
      ageGroup: "3-5",
      duration: "03:58",
      durationSeconds: 238,
      views: "6.1B",
      rating: "5.0",
      publishedAt: "2026-12-17",
      youtubeId: "hq3yfQnllfQ",
      thumbnail: "assets/thumbnails/english-phonics.svg",
      animationTheme: "music",
      accent: "#2563eb",
      tags: ["english", "english rhymes", "phonics", "abc", "chuchu tv", "alphabet"],
      description: "A is for Apple, A-A-Apple! Learn every letter sound from A to Z with two cheerful picture words for each letter.",
      chapters: [
        { time: 0, label: "A–F Phonics" },
        { time: 62, label: "G–M Phonics" },
        { time: 126, label: "N–T Phonics" },
        { time: 190, label: "U–Z Finale" }
      ],
      funFact: "Learning letter sounds (phonics) helps young readers sound out brand-new words like magic!",
      quiz: { question: "Which word starts with the 'A' sound?", options: ["Apple", "Ball", "Cat"], answerIndex: 0 }
    },
    {
      id: "en-05",
      title: "Baa Baa Black Sheep — ChuChu TV Classic",
      channel: "ChuChu TV",
      categoryId: "english",
      category: "English Rhymes",
      ageGroup: "3-5",
      duration: "02:38",
      durationSeconds: 158,
      views: "485M",
      rating: "4.9",
      publishedAt: "2026-12-16",
      youtubeId: "0FxhksvgHcw",
      thumbnail: "assets/thumbnails/english-baa.svg",
      animationTheme: "nature",
      accent: "#7c3aed",
      tags: ["english", "english rhymes", "baa baa black sheep", "sheep", "wool", "chuchu tv"],
      description: "Baa, baa, black sheep, have you any wool? Yes sir, yes sir, three bags full! Learn about sharing and kindness with fluffy sheep.",
      chapters: [
        { time: 0, label: "Meet Black Sheep" },
        { time: 40, label: "Three Bags of Wool" },
        { time: 88, label: "Sharing With Friends" },
        { time: 124, label: "Happy Meadow Finale" }
      ],
      funFact: "Soft wool sweaters keep us warm in winter because sheep's curly fleece traps cozy air inside!",
      quiz: { question: "How many bags of wool does Baa Baa Black Sheep have?", options: ["Three bags full", "One tiny cup", "Ten hats"], answerIndex: 0 }
    },
    {
      id: "en-06",
      title: "Humpty Dumpty — Super Simple Songs",
      channel: "Super Simple Songs",
      categoryId: "english",
      category: "English Rhymes",
      ageGroup: "3-5",
      duration: "02:14",
      durationSeconds: 134,
      views: "320M",
      rating: "4.9",
      publishedAt: "2026-12-15",
      youtubeId: "nrv495corBc",
      thumbnail: "assets/thumbnails/english-humpty.svg",
      animationTheme: "art",
      accent: "#ef4444",
      tags: ["english", "english rhymes", "humpty dumpty", "wall", "super simple", "nursery rhyme"],
      description: "Humpty Dumpty sat on a wall! Sing along with kings, horses, and happy helpers in this gentle Super Simple Songs classic.",
      chapters: [
        { time: 0, label: "Humpty on the Wall" },
        { time: 36, label: "Uh-Oh! A Tumble" },
        { time: 76, label: "King's Horses Arrive" },
        { time: 108, label: "Teamwork Smile" }
      ],
      funFact: "Even when someone falls down, kind friends working together can always help them feel better!",
      quiz: { question: "Where was Humpty Dumpty sitting?", options: ["On a wall", "Inside a rocket", "Under the sea"], answerIndex: 0 }
    },
    {
      id: "en-07",
      title: "Itsy Bitsy Spider — Sing Along Rhyme",
      channel: "Twinkle Little Songs",
      categoryId: "english",
      category: "English Rhymes",
      ageGroup: "3-5",
      duration: "02:05",
      durationSeconds: 125,
      views: "215M",
      rating: "4.8",
      publishedAt: "2026-12-14",
      youtubeId: "w_lCi8U49mY",
      thumbnail: "assets/thumbnails/english-spider.svg",
      animationTheme: "ocean",
      accent: "#7b61ff",
      tags: ["english", "english rhymes", "itsy bitsy spider", "incy wincy", "rain", "spider"],
      description: "Use your fingers to climb up the water spout! Watch the rain wash down and the bright sun dry up every drop so Spider climbs again.",
      chapters: [
        { time: 0, label: "Up the Water Spout" },
        { time: 34, label: "Down Came the Rain" },
        { time: 70, label: "Out Came the Sun" },
        { time: 98, label: "Try Again!" }
      ],
      funFact: "Real spider silk is stronger than a steel wire of the same thickness—and super stretchy!",
      quiz: { question: "What dried up all the rain for the Itsy Bitsy Spider?", options: ["The bright sun", "A big pillow", "A snowball"], answerIndex: 0 }
    },
    {
      id: "en-08",
      title: "Row Row Row Your Boat — Super Simple Songs",
      channel: "Super Simple Songs",
      categoryId: "english",
      category: "English Rhymes",
      ageGroup: "3-5",
      duration: "02:18",
      durationSeconds: 138,
      views: "410M",
      rating: "4.9",
      publishedAt: "2026-12-13",
      youtubeId: "7otAJa3jui8",
      thumbnail: "assets/thumbnails/english-boat.svg",
      animationTheme: "ocean",
      accent: "#0284c7",
      tags: ["english", "english rhymes", "row row row your boat", "boat", "stream", "super simple"],
      description: "Row, row, row your boat gently down the stream—merrily, merrily, merrily, merrily, life is but a dream!",
      chapters: [
        { time: 0, label: "Push Off the Dock" },
        { time: 38, label: "Gentle Stream Song" },
        { time: 80, label: "Silly Crocodile Surprise!" },
        { time: 112, label: "Sunny Return" }
      ],
      funFact: "Rowing a boat smoothly works both arms together just like a steady musical rhythm!",
      quiz: { question: "Where do you gently row your boat in the rhyme?", options: ["Down the stream", "Up a mountain", "Through outer space"], answerIndex: 0 }
    },
    {
      id: "cm-05",
      title: "The Wheels on the Bus — Super Simple Version",
      channel: "Super Simple Songs",
      categoryId: "cocomelon",
      category: "CoComelon Rhymes",
      ageGroup: "3-5",
      duration: "03:12",
      durationSeconds: 192,
      views: "290M",
      rating: "4.9",
      publishedAt: "2026-12-12",
      youtubeId: "9UasekNr8KI",
      thumbnail: "assets/thumbnails/cocomelon-bus.svg",
      animationTheme: "music",
      accent: "#16a34a",
      tags: ["cocomelon", "wheels on the bus", "super simple", "bus", "rhyme"],
      description: "Another super-fun sing-along version of Wheels on the Bus—great for clapping, steering, and swishing wipers!",
      chapters: [
        { time: 0, label: "Hop on the Bus" },
        { time: 52, label: "Wipers & Doors" },
        { time: 114, label: "Beep Beep Beep" },
        { time: 158, label: "All Through the Town" }
      ],
      funFact: "Yellow school buses are painted bright yellow because human eyes notice yellow faster than almost any other color!",
      quiz: { question: "Why are school buses usually painted bright yellow?", options: ["They are easy to see safely", "They taste like bananas", "They fly at night"], answerIndex: 0 }
    },
    {
      id: "cm-06",
      title: "The ABC Song — KidsTV123 Sing-Along",
      channel: "KidsTV123",
      categoryId: "cocomelon",
      category: "CoComelon Rhymes",
      ageGroup: "3-5",
      duration: "02:55",
      durationSeconds: 175,
      views: "510M",
      rating: "5.0",
      publishedAt: "2026-12-11",
      youtubeId: "75p-N9YKqNo",
      thumbnail: "assets/thumbnails/cocomelon-abc.svg",
      animationTheme: "art",
      accent: "#22c55e",
      tags: ["cocomelon", "abc song", "alphabet", "kidstv123", "english", "rhyme"],
      description: "A calm, clear, easy-to-follow alphabet sing-along from A to Z so young learners can sing every letter with confidence!",
      chapters: [
        { time: 0, label: "A–G Letters" },
        { time: 45, label: "H–P Letters" },
        { time: 96, label: "Q–Z Letters" },
        { time: 140, label: "Full Alphabet Recap" }
      ],
      funFact: "The 5 special vowel letters—A, E, I, O, and U—help glue almost every English word together!",
      quiz: { question: "Which of these letters is a vowel?", options: ["A", "B", "T"], answerIndex: 0 }
    },

    // -------- Original KidPlay Learning Adventures --------
    {
      id: "kp-01",
      title: "Blast Off! Rocket Trip to Saturn's Rings",
      channel: "StarHoppers Kids",
      categoryId: "science",
      category: "Science & Space",
      ageGroup: "6-8",
      duration: "04:20",
      durationSeconds: 260,
      views: "142K",
      rating: "4.9",
      publishedAt: "2026-12-10",
      thumbnail: "assets/thumbnails/space-adventures.svg",
      animationTheme: "space",
      accent: "#7b61ff",
      tags: ["space", "planets", "rocket", "saturn", "science"],
      description: "Join Captain Pip aboard the Zoom-1 rocket to count Saturn's icy rings, dodge friendly space rocks, and learn why astronauts float in zero gravity!",
      chapters: [
        { time: 0, label: "3-2-1 Liftoff!" },
        { time: 65, label: "Cruising Past Mars" },
        { time: 140, label: "Saturn's Icy Rings" },
        { time: 210, label: "Splashdown Home" }
      ],
      funFact: "Saturn is so light that if you had a giant bathtub filled with water, the whole planet would float!",
      quiz: { question: "What are Saturn's famous rings mostly made of?", options: ["Ice and rock chunks", "Cotton candy", "Giant rubber bands"], answerIndex: 0 }
    },
    {
      id: "kp-02",
      title: "Goodnight Sleepy Moon & Cloud Friend",
      channel: "Cozy Pillow Tales",
      categoryId: "stories",
      category: "Bedtime Stories",
      ageGroup: "3-5",
      duration: "03:45",
      durationSeconds: 225,
      views: "218K",
      rating: "5.0",
      publishedAt: "2026-12-14",
      thumbnail: "assets/thumbnails/sleepy-moon.svg",
      animationTheme: "night",
      accent: "#4c1d95",
      tags: ["bedtime", "moon", "clouds", "calm", "story"],
      description: "Drift into dreamland as Fluffy the Cloud tucks every little star into bed and hums a soft lullaby with Sleepy Moon.",
      chapters: [
        { time: 0, label: "Twilight Stretches" },
        { time: 58, label: "Counting Blinking Stars" },
        { time: 130, label: "Cloud Lullaby" },
        { time: 185, label: "Sweet Dreams" }
      ],
      funFact: "The Moon doesn't make its own light—it glows by bouncing sunlight toward Earth like a giant mirror!",
      quiz: { question: "Who helps tuck the little stars into bed?", options: ["Fluffy the Cloud", "A sleepy tractor", "Captain Submarine"], answerIndex: 0 }
    },
    {
      id: "kp-03",
      title: "Rainbow Paint Splash & Color Mixing Magic",
      channel: "Sunny Studio",
      categoryId: "art",
      category: "Art & Crafts",
      ageGroup: "3-5",
      duration: "03:30",
      durationSeconds: 210,
      views: "96K",
      rating: "4.8",
      publishedAt: "2026-12-08",
      thumbnail: "assets/thumbnails/rainbow-crafts.svg",
      animationTheme: "art",
      accent: "#ff6b6b",
      tags: ["art", "rainbow", "painting", "colors", "craft"],
      description: "Red plus yellow makes sunny orange! Grab a brush and watch primary colors swirl together into a giant smiling sky rainbow.",
      chapters: [
        { time: 0, label: "Meet the 3 Paint Friends" },
        { time: 55, label: "Orange & Green Swirl" },
        { time: 120, label: "Purple Cloud Magic" },
        { time: 170, label: "Rainbow Reveal" }
      ],
      funFact: "You can make almost every color of the rainbow by mixing just three primary colors: red, yellow, and blue!",
      quiz: { question: "Which color do you get when you mix yellow and blue?", options: ["Purple", "Green", "Orange"], answerIndex: 1 }
    },
    {
      id: "kp-04",
      title: "Jungle Boogie Freeze Dance!",
      channel: "Wiggle Beats",
      categoryId: "music",
      category: "Music & Dance",
      ageGroup: "3-5",
      duration: "02:50",
      durationSeconds: 170,
      views: "305K",
      rating: "4.9",
      publishedAt: "2026-12-18",
      thumbnail: "assets/thumbnails/jungle-boogie.svg",
      animationTheme: "music",
      accent: "#06d6a0",
      tags: ["music", "dance", "jungle", "freeze", "song"],
      description: "Stomp like an elephant, hop like a frog, and FREEZE when the drums stop! A silly movement song to shake out the wiggles.",
      chapters: [
        { time: 0, label: "Warm-Up Wiggles" },
        { time: 45, label: "Elephant Stomp" },
        { time: 98, label: "Monkey Bounce & Freeze" },
        { time: 140, label: "Big Jungle Finale" }
      ],
      funFact: "Dancing to music helps your brain practice balance, rhythm, and super-fast listening skills at the same time!",
      quiz: { question: "What do you do when the jungle drums stop?", options: ["Jump on the couch", "FREEZE like a statue!", "Go backwards forever"], answerIndex: 1 }
    },
    {
      id: "kp-05",
      title: "Meet Barnaby the Singing Blue Whale",
      channel: "Splash Planet",
      categoryId: "animals",
      category: "Animals & Nature",
      ageGroup: "6-8",
      duration: "04:10",
      durationSeconds: 250,
      views: "128K",
      rating: "4.9",
      publishedAt: "2026-12-11",
      thumbnail: "assets/thumbnails/ocean-friends.svg",
      animationTheme: "ocean",
      accent: "#0284c7",
      tags: ["animals", "ocean", "whale", "sea", "nature"],
      description: "Dive deep beneath sparkling waves to listen to Barnaby's ocean songs and meet glowing jellyfish and speedy clownfish.",
      chapters: [
        { time: 0, label: "Splash Into the Sea" },
        { time: 60, label: "Whale Song Echoes" },
        { time: 135, label: "Coral Reef Neighbors" },
        { time: 205, label: "Breach & Wave Goodbye" }
      ],
      funFact: "Blue whales are the largest animals that have EVER lived on Earth—their songs can travel hundreds of miles underwater!",
      quiz: { question: "How far can a blue whale's song travel underwater?", options: ["Across one swimming pool", "Hundreds of miles!", "Only two feet"], answerIndex: 1 }
    },
    {
      id: "kp-06",
      title: "Pizza Party Fractions Made Yummy!",
      channel: "Number Munchers",
      categoryId: "math",
      category: "Math & Puzzles",
      ageGroup: "6-8",
      duration: "03:55",
      durationSeconds: 235,
      views: "88K",
      rating: "4.8",
      publishedAt: "2026-12-16",
      thumbnail: "assets/thumbnails/fraction-pizza.svg",
      animationTheme: "math",
      accent: "#db2777",
      tags: ["math", "fractions", "pizza", "numbers", "learning"],
      description: "Slice up a cheesy pizza to discover halves (1/2), quarters (1/4), and thirds (1/3) so every friend gets a fair slice!",
      chapters: [
        { time: 0, label: "One Whole Pizza" },
        { time: 58, label: "Sharing in Halves (1/2)" },
        { time: 128, label: "Four Equal Quarters (1/4)" },
        { time: 190, label: "Chef's Fraction Quiz" }
      ],
      funFact: "The bottom number of a fraction (the denominator) tells you how many equal slices the whole pizza was cut into!",
      quiz: { question: "If you cut a pizza into 4 equal slices and eat 1, how much did you eat?", options: ["1/4", "1/2", "3/4"], answerIndex: 0 }
    },
    {
      id: "kp-07",
      title: "Tiny Paleontologists: Dinosaur Fossil Dig",
      channel: "Dino Discovery Club",
      categoryId: "science",
      category: "Science & Space",
      ageGroup: "6-8",
      duration: "04:40",
      durationSeconds: 280,
      views: "184K",
      rating: "4.9",
      publishedAt: "2026-12-06",
      thumbnail: "assets/thumbnails/dino-dig.svg",
      animationTheme: "nature",
      accent: "#d97706",
      tags: ["dinosaurs", "fossils", "science", "history", "dig"],
      description: "Brush away desert sand to uncover giant footprints and learn how gentle long-necked dinosaurs reached the tallest treetops.",
      chapters: [
        { time: 0, label: "Pack Your Brush & Hat" },
        { time: 75, label: "Footprint Mystery" },
        { time: 155, label: "Plant-Eaters vs. Meat-Eaters" },
        { time: 225, label: "Museum Display" }
      ],
      funFact: "The word 'dinosaur' means 'terrible lizard'—though some dinosaurs were actually as small as a modern pigeon!",
      quiz: { question: "What tool helps scientists gently dust sand off fossils?", options: ["A soft brush", "A bowling ball", "A garden hose"], answerIndex: 0 }
    },
    {
      id: "kp-08",
      title: "Easy Paper Origami Boat & Soaring Crane",
      channel: "Fold & Smile",
      categoryId: "art",
      category: "Art & Crafts",
      ageGroup: "9-12",
      duration: "04:05",
      durationSeconds: 245,
      views: "74K",
      rating: "4.7",
      publishedAt: "2026-12-03",
      thumbnail: "assets/thumbnails/paper-origami.svg",
      animationTheme: "art",
      accent: "#7b61ff",
      tags: ["origami", "paper", "craft", "boat", "crane"],
      description: "Turn one flat square of paper into a floating captain's boat and a fluttering crane using simple step-by-step folds.",
      chapters: [
        { time: 0, label: "Pick Your Square Paper" },
        { time: 62, label: "Captain's Boat Folds" },
        { time: 145, label: "Crane Wing Tricks" },
        { time: 205, label: "Float & Fly Showcase" }
      ],
      funFact: "Origami comes from Japanese words meaning 'to fold' (ori) and 'paper' (kami)—no scissors or glue needed!",
      quiz: { question: "What shape of paper do most origami models start with?", options: ["A square", "A zig-zag", "A star"], answerIndex: 0 }
    },
    {
      id: "kp-09",
      title: "Fireflies in the Whispering Campfire Forest",
      channel: "Cozy Pillow Tales",
      categoryId: "stories",
      category: "Bedtime Stories",
      ageGroup: "3-5",
      duration: "04:00",
      durationSeconds: 240,
      views: "163K",
      rating: "5.0",
      publishedAt: "2026-12-12",
      thumbnail: "assets/thumbnails/sleepy-forest.svg",
      animationTheme: "night",
      accent: "#065f46",
      tags: ["forest", "fireflies", "bedtime", "camping", "story"],
      description: "Follow little golden fireflies through tall pine trees as owls hoot softly and campers snuggle inside a glowing orange tent.",
      chapters: [
        { time: 0, label: "Setting Up the Cozy Tent" },
        { time: 65, label: "Firefly Lantern Dance" },
        { time: 142, label: "Owl's Bedtime Song" },
        { time: 198, label: "Goodnight Forest" }
      ],
      funFact: "Fireflies glow using a cool chemical light inside their tummies—their glow never gets hot like a lightbulb!",
      quiz: { question: "What makes a firefly's tail light up at night?", options: ["Tiny flashlights", "Cool natural glow", "Magic batteries"], answerIndex: 1 }
    },
    {
      id: "kp-10",
      title: "Our Amazing Solar System in 4 Minutes!",
      channel: "StarHoppers Kids",
      categoryId: "science",
      category: "Science & Space",
      ageGroup: "9-12",
      duration: "04:15",
      durationSeconds: 255,
      views: "211K",
      rating: "4.9",
      publishedAt: "2026-12-19",
      thumbnail: "assets/thumbnails/solar-system.svg",
      animationTheme: "space",
      accent: "#1e3a8a",
      tags: ["solar system", "planets", "sun", "earth", "space"],
      description: "Zip past scorching Mercury, cloudy Venus, home planet Earth, and the giant gas worlds on a speedy solar system tour!",
      chapters: [
        { time: 0, label: "Hello, Sunny Star!" },
        { time: 68, label: "The 4 Rocky Planets" },
        { time: 148, label: "Gas & Ice Giants" },
        { time: 215, label: "Memory Rhyme Recap" }
      ],
      funFact: "Over one million Earths could fit inside the Sun! Even though it looks small in our sky, it's just very far away.",
      quiz: { question: "Which planet is the third rock from the Sun—our home?", options: ["Mars", "Earth", "Jupiter"], answerIndex: 1 }
    },
    {
      id: "kp-11",
      title: "Clap, Tap & Beatbox Rhythm Game",
      channel: "Wiggle Beats",
      categoryId: "music",
      category: "Music & Dance",
      ageGroup: "6-8",
      duration: "03:15",
      durationSeconds: 195,
      views: "119K",
      rating: "4.8",
      publishedAt: "2026-12-15",
      thumbnail: "assets/thumbnails/rhythm-claps.svg",
      animationTheme: "music",
      accent: "#f472b6",
      tags: ["rhythm", "clapping", "music", "game", "beat"],
      description: "Echo fun clapping patterns from slow-mo to super-turbo! Can you keep the beat when the bars light up gold?",
      chapters: [
        { time: 0, label: "Steady 4-Beat Clap" },
        { time: 48, label: "Tap-Clap Echo" },
        { time: 112, label: "Turbo Rhythm Challenge" },
        { time: 162, label: "Cool-Down Snaps" }
      ],
      funFact: "Your very own heart keeps a steady musical beat inside your chest all day and all night!",
      quiz: { question: "Which body part keeps a natural rhythm all day?", options: ["Your heart", "Your elbow", "Your shoelaces"], answerIndex: 0 }
    },
    {
      id: "kp-12",
      title: "Mystery Number Castle: Crack the Secret Code!",
      channel: "Number Munchers",
      categoryId: "math",
      category: "Math & Puzzles",
      ageGroup: "9-12",
      duration: "04:30",
      durationSeconds: 270,
      views: "102K",
      rating: "4.9",
      publishedAt: "2026-12-17",
      thumbnail: "assets/thumbnails/puzzle-castle.svg",
      animationTheme: "math",
      accent: "#38bdf8",
      tags: ["puzzles", "math", "castle", "logic", "riddles"],
      description: "Help Knight Plus-One solve sneaky missing-number riddles to lower the drawbridge and open the royal treasure chest!",
      chapters: [
        { time: 0, label: "The Locked Drawbridge" },
        { time: 65, label: "Missing Number Door" },
        { time: 150, label: "Pattern Tower Clue" },
        { time: 222, label: "Treasure Unlocked!" }
      ],
      funFact: "To solve '? + 3 = 7', work backwards like a detective: take 3 away from 7 and you find 4!",
      quiz: { question: "What secret number solves ? + 3 = 7?", options: ["3", "4", "5"], answerIndex: 1 }
    }
  ];

  function getCategory(id) {
    return categories.find((c) => c.id === id) || categories[0];
  }
  function getById(id) {
    return videos.find((v) => v.id === id) || null;
  }
  function isAllowed(video, settings) {
    if (!video || !settings) return true;
    if (Array.isArray(settings.allowedAges) && !settings.allowedAges.includes(video.ageGroup)) return false;
    if (Array.isArray(settings.blockedCategories) && settings.blockedCategories.includes(video.categoryId)) return false;
    if (Array.isArray(settings.blockedVideos) && settings.blockedVideos.includes(video.id)) return false;
    return true;
  }
  function getVisibleVideos(settings) {
    return videos.filter((v) => isAllowed(v, settings));
  }
  function parseViews(str) {
    const num = parseFloat(String(str).replace(/[^\d.]/g, "")) || 0;
    if (String(str).toUpperCase().includes("M")) return num * 1000000;
    if (String(str).toUpperCase().includes("K")) return num * 1000;
    return num;
  }

  function thumbUrl(video) {
    if (video && video.youtubeId) {
      return `https://i.ytimg.com/vi/${encodeURIComponent(video.youtubeId)}/hqdefault.jpg`;
    }
    return assetPath(video ? video.thumbnail : "assets/images/hero-banner.svg");
  }

  window.KidPlayVideos = { all: videos, categories, getRootPrefix, assetPath, pagePath, thumbUrl, getCategory, getById, isAllowed, getVisibleVideos, parseViews };
})();
