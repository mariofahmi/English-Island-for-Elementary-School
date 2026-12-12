// English Island Adventure (SD Kelas 1-6)
// Struktur Kurikulum Lengkap Bahasa Inggris SD Kelas 1–6 + Pulau Juara (100 Soal)
// 6 Pulau Kelas (masing-masing 20 soal = 7 + 7 + 6) + 1 Pulau Juara (5 pos x 20 soal = 100 soal)
// Total: 7 Pulau · 23 Pos · 69 Bintang · 220 Soal Interaktif

window.AVATARS = [
  { id: 'explorer', emoji: '🧭', label: 'Penjelajah' },
  { id: 'pirate', emoji: '🏴‍☠️', label: 'Kapten Pulau' },
  { id: 'astronaut', emoji: '👩‍🚀', label: 'Astronot' },
  { id: 'cat', emoji: '🐱', label: 'Kucing Pintar' },
  { id: 'owl', emoji: '🦉', label: 'Burung Hantu' },
  { id: 'dino', emoji: '🦖', label: 'Dino Ceria' }
];

window.ISLANDS = [
  // =========================================================================
  // KELAS 1 — FOUNDATIONAL ENGLISH (PULAU MENTARI · 20 SOAL)
  // =========================================================================
  {
    id: 'mentari',
    grade: 1,
    phase: 'Foundational English',
    name: 'Pulau Mentari',
    icon: '☀️',
    badgeName: 'Stempel Mentari',
    badgeIcon: '🌞',
    modeLabel: 'Santai: tanpa timer',
    allowTimer: false,
    timerSeconds: 0,
    theme: {
      accent: '#f59e0b',
      accentDark: '#d97706',
      bg: '#fffbeb',
      soft: '#fef3c7',
      border: '#fde68a'
    },
    description: 'Mengenal bunyi huruf (phonics), warna, bentuk, angka 1–20, sapaan, dan bahasa kelas!',
    posts: [
      {
        id: 'k1-p1',
        number: 1,
        title: 'Alphabet, Phonics & Numbers',
        enTitle: 'Alphabet A–Z & Numbers 1–20',
        icon: '🔤',
        vocab: [
          { en: 'Apple (A)', id: 'Apel — bunyi huruf A', emoji: '🍎', example: 'A is for Apple.' },
          { en: 'Ball (B)', id: 'Bola — bunyi huruf B', emoji: '⚽', example: 'B is for Ball.' },
          { en: 'Sun (S)', id: 'Matahari — bunyi huruf S', emoji: '☀️', example: 'S is for Sun.' },
          { en: 'Ten', id: 'Sepuluh (10)', emoji: '🔟', example: 'I have ten fingers.' },
          { en: 'Fifteen', id: 'Lima belas (15)', emoji: '🔢', example: 'Count to fifteen!' }
        ],
        questions: [
          {
            type: 'listen-tap',
            prompt: 'Dengarkan bunyi awal (phonics) huruf A! Pilih gambar yang berawalan huruf A:',
            audioText: 'A is for Apple',
            displayWord: 'A — Apple',
            options: [
              { label: 'Apple', emoji: '🍎', correct: true },
              { label: 'Ball', emoji: '⚽', correct: false },
              { label: 'Cat', emoji: '🐱', correct: false },
              { label: 'Sun', emoji: '☀️', correct: false }
            ],
            hint: 'Apple diawali bunyi huruf A.',
            explanation: 'A is for Apple (Apel).'
          },
          {
            type: 'listen-tap',
            prompt: 'Dengarkan bunyi awal huruf B! Manakah yang berawalan huruf B?',
            audioText: 'B is for Ball',
            displayWord: 'B — Ball',
            options: [
              { label: 'Sun', emoji: '☀️', correct: false },
              { label: 'Ball', emoji: '⚽', correct: true },
              { label: 'Apple', emoji: '🍎', correct: false },
              { label: 'Fish', emoji: '🐟', correct: false }
            ],
            hint: 'Ball (bola) diawali huruf B.',
            explanation: 'B is for Ball (Bola).'
          },
          {
            type: 'listen-tap',
            prompt: 'Dengarkan angkanya! Angka berapakah "Twelve"?',
            audioText: 'Twelve',
            displayWord: 'Twelve',
            options: [
              { label: '10', emoji: '🔟', correct: false },
              { label: '12', emoji: '1️⃣2️⃣', correct: true },
              { label: '15', emoji: '1️⃣5️⃣', correct: false },
              { label: '20', emoji: '2️⃣0️⃣', correct: false }
            ],
            hint: 'Setelah eleven (11) adalah twelve (12).',
            explanation: 'Twelve = 12 (Dua belas).'
          },
          {
            type: 'match-pair',
            prompt: 'Pasangkan angka bahasa Inggris dengan bilangannya!',
            pairs: [
              { left: 'Seven', leftAudio: 'Seven', right: '7️⃣ Tujuh' },
              { left: 'Ten', leftAudio: 'Ten', right: '🔟 Sepuluh' },
              { left: 'Twenty', leftAudio: 'Twenty', right: '2️⃣0️⃣ Dua puluh' }
            ],
            hint: 'Ketuk kata bahasa Inggris dulu, lalu pilih angkanya.',
            explanation: 'Seven (7), Ten (10), Twenty (20).'
          },
          {
            type: 'spell-fill',
            prompt: 'Lengkapi huruf yang hilang untuk kata "Matahari" (awalan S)!',
            emoji: '☀️',
            meaning: 'Matahari',
            word: 'SUN',
            masked: ['_', 'U', 'N'],
            missingIndex: 0,
            answer: 'S',
            choices: ['S', 'B', 'M', 'T'],
            audioText: 'Sun',
            hint: 'Sun dimulai dengan huruf S.',
            explanation: 'S-U-N = Sun (Matahari).'
          },
          {
            type: 'listen-tap',
            prompt: 'Angka berapakah "Fifteen"?',
            audioText: 'Fifteen',
            displayWord: 'Fifteen',
            options: [
              { label: '5', emoji: '5️⃣', correct: false },
              { label: '14', emoji: '1️⃣4️⃣', correct: false },
              { label: '15', emoji: '1️⃣5️⃣', correct: true },
              { label: '19', emoji: '1️⃣9️⃣', correct: false }
            ],
            hint: 'Fifteen = 15.',
            explanation: 'Fifteen = 15 (Lima belas).'
          },
          {
            type: 'spell-fill',
            prompt: 'Lengkapi huruf vokal untuk angka "Sepuluh"!',
            emoji: '🔟',
            meaning: 'Sepuluh',
            word: 'TEN',
            masked: ['T', '_', 'N'],
            missingIndex: 1,
            answer: 'E',
            choices: ['E', 'A', 'I', 'O'],
            audioText: 'Ten',
            hint: 'T - E - N.',
            explanation: 'T-E-N = Ten (10).'
          }
        ]
      },
      {
        id: 'k1-p2',
        number: 2,
        title: 'Colors & Shapes',
        enTitle: 'Colors & Basic Shapes',
        icon: '🎨',
        vocab: [
          { en: 'Red', id: 'Merah', emoji: '🔴', example: 'The ball is red.' },
          { en: 'Blue', id: 'Biru', emoji: '🔵', example: 'The sky is blue.' },
          { en: 'Yellow', id: 'Kuning', emoji: '🟡', example: 'The sun is yellow.' },
          { en: 'Circle', id: 'Lingkaran', emoji: '⭕', example: 'A clock is a circle.' },
          { en: 'Square', id: 'Persegi', emoji: '🟦', example: 'A box has a square side.' },
          { en: 'Triangle', id: 'Segitiga', emoji: '🔺', example: 'A roof looks like a triangle.' }
        ],
        questions: [
          {
            type: 'listen-tap',
            prompt: 'Dengarkan dan pilih warna yang benar!',
            audioText: 'Yellow',
            displayWord: 'Yellow',
            options: [
              { label: 'Merah', emoji: '🔴', correct: false },
              { label: 'Kuning', emoji: '🟡', correct: true },
              { label: 'Biru', emoji: '🔵', correct: false },
              { label: 'Hijau', emoji: '🟢', correct: false }
            ],
            hint: 'Yellow adalah warna matahari.',
            explanation: 'Yellow = Kuning.'
          },
          {
            type: 'listen-tap',
            prompt: 'Pilih bentuk yang disebut "Circle"!',
            audioText: 'Circle',
            displayWord: 'Circle',
            options: [
              { label: 'Lingkaran', emoji: '⭕', correct: true },
              { label: 'Persegi', emoji: '🟦', correct: false },
              { label: 'Segitiga', emoji: '🔺', correct: false },
              { label: 'Bintang', emoji: '⭐', correct: false }
            ],
            hint: 'Circle berbentuk bulat seperti roda.',
            explanation: 'Circle = Lingkaran.'
          },
          {
            type: 'match-pair',
            prompt: 'Pasangkan warna dengan bahasa Inggrisnya!',
            pairs: [
              { left: 'Red', leftAudio: 'Red', right: '🔴 Merah' },
              { left: 'Blue', leftAudio: 'Blue', right: '🔵 Biru' },
              { left: 'Green', leftAudio: 'Green', right: '🟢 Hijau' }
            ],
            hint: 'Red (Merah), Blue (Biru), Green (Hijau).',
            explanation: 'Hebat! Kamu mengenal warna dasar.'
          },
          {
            type: 'listen-tap',
            prompt: 'Bentuk manakah yang disebut "Triangle"?',
            audioText: 'Triangle',
            displayWord: 'Triangle',
            options: [
              { label: 'Lingkaran', emoji: '⭕', correct: false },
              { label: 'Persegi', emoji: '🟦', correct: false },
              { label: 'Segitiga', emoji: '🔺', correct: true },
              { label: 'Bintang', emoji: '⭐', correct: false }
            ],
            hint: 'Tri berarti tiga — bentuk dengan 3 sisi.',
            explanation: 'Triangle = Segitiga.'
          },
          {
            type: 'match-pair',
            prompt: 'Pasangkan bentuk (shapes) berikut!',
            pairs: [
              { left: 'Circle', leftAudio: 'Circle', right: '⭕ Lingkaran' },
              { left: 'Square', leftAudio: 'Square', right: '🟦 Persegi' },
              { left: 'Star', leftAudio: 'Star', right: '⭐ Bintang' }
            ],
            hint: 'Square = Persegi, Circle = Lingkaran, Star = Bintang.',
            explanation: 'Keren! Semua bentuk cocok.'
          },
          {
            type: 'spell-fill',
            prompt: 'Lengkapi huruf untuk warna "Merah"!',
            emoji: '🔴',
            meaning: 'Merah',
            word: 'RED',
            masked: ['R', '_', 'D'],
            missingIndex: 1,
            answer: 'E',
            choices: ['E', 'A', 'I', 'O'],
            audioText: 'Red',
            hint: 'R - E - D.',
            explanation: 'R-E-D = Red (Merah).'
          },
          {
            type: 'spell-fill',
            prompt: 'Lengkapi huruf untuk warna "Biru"!',
            emoji: '🔵',
            meaning: 'Biru',
            word: 'BLUE',
            masked: ['B', 'L', '_', 'E'],
            missingIndex: 2,
            answer: 'U',
            choices: ['U', 'A', 'O', 'I'],
            audioText: 'Blue',
            hint: 'B - L - U - E.',
            explanation: 'B-L-U-E = Blue (Biru).'
          }
        ]
      },
      {
        id: 'k1-p3',
        number: 3,
        title: 'Greetings, Classroom & School Objects',
        enTitle: 'Greetings & Classroom Language',
        icon: '🎒',
        vocab: [
          { en: 'Hello', id: 'Halo', emoji: '👋', example: 'Hello, my friend!' },
          { en: 'Goodbye', id: 'Selamat tinggal', emoji: '🙋', example: 'Goodbye, Teacher!' },
          { en: 'Sit down', id: 'Duduk', emoji: '🪑', example: 'Please sit down.' },
          { en: 'Stand up', id: 'Berdiri', emoji: '🧍', example: 'Please stand up.' },
          { en: 'Book', id: 'Buku', emoji: '📘', example: 'Open your book.' },
          { en: 'Pencil', id: 'Pensil', emoji: '✏️', example: 'This is a pencil.' }
        ],
        questions: [
          {
            type: 'listen-tap',
            prompt: 'Guru berkata "Sit down!" Apa yang harus kamu lakukan?',
            audioText: 'Sit down, please!',
            displayWord: 'Sit down',
            options: [
              { label: 'Duduk', emoji: '🪑', correct: true },
              { label: 'Berdiri', emoji: '🧍', correct: false },
              { label: 'Membuka buku', emoji: '📖', correct: false },
              { label: 'Melambaikan tangan', emoji: '👋', correct: false }
            ],
            hint: 'Sit down artinya duduk.',
            explanation: 'Sit down = Duduk.'
          },
          {
            type: 'listen-tap',
            prompt: 'Dengarkan instruksi guru: "Stand up!"',
            audioText: 'Stand up, please!',
            displayWord: 'Stand up',
            options: [
              { label: 'Duduk', emoji: '🪑', correct: false },
              { label: 'Berdiri', emoji: '🧍', correct: true },
              { label: 'Tidur', emoji: '😴', correct: false },
              { label: 'Menulis', emoji: '✏️', correct: false }
            ],
            hint: 'Stand up artinya berdiri.',
            explanation: 'Stand up = Berdiri.'
          },
          {
            type: 'match-pair',
            prompt: 'Pasangkan benda di sekolah (School Objects)!',
            pairs: [
              { left: 'Book', leftAudio: 'Book', right: '📘 Buku' },
              { left: 'Pencil', leftAudio: 'Pencil', right: '✏️ Pensil' },
              { left: 'Bag', leftAudio: 'Bag', right: '🎒 Tas' }
            ],
            hint: 'Book = Buku, Pencil = Pensil, Bag = Tas.',
            explanation: 'Hebat! Kamu hafal benda di kelas.'
          },
          {
            type: 'fill-blank',
            prompt: 'Saat pulang sekolah dan berpisah dengan guru, kita mengucapkan...',
            emoji: '🙋',
            sentence: '___, Teacher! See you tomorrow.',
            audioText: 'Goodbye, Teacher! See you tomorrow.',
            choices: ['Goodbye', 'Sit down', 'Pencil', 'Circle'],
            answer: 'Goodbye',
            hint: 'Ucapan perpisahan = Goodbye.',
            explanation: 'Goodbye = Selamat tinggal / Sampai jumpa.'
          },
          {
            type: 'spell-fill',
            prompt: 'Lengkapi huruf untuk kata "Buku"!',
            emoji: '📘',
            meaning: 'Buku',
            word: 'BOOK',
            masked: ['B', 'O', '_', 'K'],
            missingIndex: 2,
            answer: 'O',
            choices: ['O', 'A', 'E', 'U'],
            audioText: 'Book',
            hint: 'B - O - O - K.',
            explanation: 'B-O-O-K = Book (Buku).'
          },
          {
            type: 'listen-tap',
            prompt: 'Pilih sapaan saat bertemu teman baru!',
            audioText: 'Hello!',
            displayWord: 'Hello',
            options: [
              { label: 'Halo (Sapaan)', emoji: '👋', correct: true },
              { label: 'Penggaris', emoji: '📏', correct: false },
              { label: 'Penghapus', emoji: '🧽', correct: false },
              { label: 'Duduk', emoji: '🪑', correct: false }
            ],
            hint: 'Hello digunakan untuk menyapa.',
            explanation: 'Hello = Halo.'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // KELAS 2 — BASIC VOCABULARY & SIMPLE SENTENCES (PULAU PELANGI · 20 SOAL)
  // =========================================================================
  {
    id: 'pelangi',
    grade: 2,
    phase: 'Basic Vocabulary & Simple Sentences',
    name: 'Pulau Pelangi',
    icon: '🌈',
    badgeName: 'Stempel Pelangi',
    badgeIcon: '🎨',
    modeLabel: 'Santai: tanpa timer',
    allowTimer: false,
    timerSeconds: 0,
    theme: {
      accent: '#ec4899',
      accentDark: '#db2777',
      bg: '#fdf2f8',
      soft: '#fce7f3',
      border: '#fbcfe8'
    },
    description: 'Kenali keluarga, tubuh, hewan, buah, kata kerja dasar, dan kalimat sederhana!',
    posts: [
      {
        id: 'k2-p1',
        number: 1,
        title: 'Family & Body Parts',
        enTitle: 'Family Members & Body Parts',
        icon: '👨‍👩‍👧‍👦',
        vocab: [
          { en: 'Mother', id: 'Ibu', emoji: '👩', example: 'This is my mother.' },
          { en: 'Father', id: 'Ayah', emoji: '👨', example: 'My father is kind.' },
          { en: 'Sister', id: 'Saudara perempuan', emoji: '👧', example: 'I have one sister.' },
          { en: 'Eye', id: 'Mata', emoji: '👁️', example: 'I have two eyes.' },
          { en: 'Hand', id: 'Tangan', emoji: '✋', example: 'Wash your hands.' },
          { en: 'Nose', id: 'Hidung', emoji: '👃', example: 'Touch your nose.' }
        ],
        questions: [
          {
            type: 'listen-tap',
            prompt: 'Dengarkan dan pilih anggota keluarga yang tepat!',
            audioText: 'Mother',
            displayWord: 'Mother',
            options: [
              { label: 'Ibu', emoji: '👩', correct: true },
              { label: 'Ayah', emoji: '👨', correct: false },
              { label: 'Saudara laki-laki', emoji: '👦', correct: false },
              { label: 'Bayi', emoji: '👶', correct: false }
            ],
            hint: 'Mother artinya Ibu.',
            explanation: 'Mother = Ibu.'
          },
          {
            type: 'match-pair',
            prompt: 'Pasangkan anggota keluarga dengan artinya!',
            pairs: [
              { left: 'Father', leftAudio: 'Father', right: '👨 Ayah' },
              { left: 'Sister', leftAudio: 'Sister', right: '👧 Saudara perempuan' },
              { left: 'Brother', leftAudio: 'Brother', right: '👦 Saudara laki-laki' }
            ],
            hint: 'Father (Ayah), Sister (Saudara perempuan), Brother (Saudara laki-laki).',
            explanation: 'Benar semua!'
          },
          {
            type: 'listen-tap',
            prompt: 'Bagian tubuh manakah yang disebut "Eye"?',
            audioText: 'Eye',
            displayWord: 'Eye',
            options: [
              { label: 'Mata', emoji: '👁️', correct: true },
              { label: 'Hidung', emoji: '👃', correct: false },
              { label: 'Telinga', emoji: '👂', correct: false },
              { label: 'Mulut', emoji: '👄', correct: false }
            ],
            hint: 'Eye dipakai untuk melihat.',
            explanation: 'Eye = Mata.'
          },
          {
            type: 'match-pair',
            prompt: 'Pasangkan bagian tubuh berikut!',
            pairs: [
              { left: 'Nose', leftAudio: 'Nose', right: '👃 Hidung' },
              { left: 'Ear', leftAudio: 'Ear', right: '👂 Telinga' },
              { left: 'Hand', leftAudio: 'Hand', right: '✋ Tangan' }
            ],
            hint: 'Nose = Hidung, Ear = Telinga, Hand = Tangan.',
            explanation: 'Hebat! Bagian tubuhmu tepat semua.'
          },
          {
            type: 'word-scramble',
            prompt: 'Susun kalimat: "Ini adalah ibu saya."',
            emoji: '👩',
            target: ['This', 'is', 'my', 'mother'],
            audioText: 'This is my mother.',
            hint: 'Mulai dengan "This is..."',
            explanation: 'This is my mother = Ini adalah ibu saya.'
          },
          {
            type: 'fill-blank',
            prompt: 'Jawab pertanyaan dasar: "What is this?" (menunjuk hidung 👃)',
            emoji: '👃',
            sentence: 'What is this? — This is my ___.',
            audioText: 'This is my nose.',
            choices: ['nose', 'book', 'apple', 'cat'],
            answer: 'nose',
            hint: 'Bahasa Inggris hidung adalah nose.',
            explanation: 'This is my nose = Ini hidung saya.'
          },
          {
            type: 'spell-fill',
            prompt: 'Lengkapi huruf untuk kata "Tangan"!',
            emoji: '✋',
            meaning: 'Tangan',
            word: 'HAND',
            masked: ['H', '_', 'N', 'D'],
            missingIndex: 1,
            answer: 'A',
            choices: ['A', 'E', 'O', 'U'],
            audioText: 'Hand',
            hint: 'H - A - N - D.',
            explanation: 'H-A-N-D = Hand (Tangan).'
          }
        ]
      },
      {
        id: 'k2-p2',
        number: 2,
        title: 'Animals & Fruits',
        enTitle: 'Guess the Animal & Fruits',
        icon: '🦁',
        vocab: [
          { en: 'Elephant', id: 'Gajah', emoji: '🐘', example: 'An elephant is big.' },
          { en: 'Cat', id: 'Kucing', emoji: '🐱', example: 'The cat says meow.' },
          { en: 'Bird', id: 'Burung', emoji: '🐦', example: 'A bird can fly.' },
          { en: 'Banana', id: 'Pisang', emoji: '🍌', example: 'Monkeys eat bananas.' },
          { en: 'Watermelon', id: 'Semangka', emoji: '🍉', example: 'Watermelon is sweet.' }
        ],
        questions: [
          {
            type: 'fill-blank',
            prompt: 'Tebak Hewan! Aku bertubuh besar dan punya belalai panjang. Siapakah aku?',
            emoji: '🐘',
            sentence: 'I am big and have a long trunk. I am an ___.',
            audioText: 'I am an elephant.',
            choices: ['elephant', 'cat', 'bird', 'fish'],
            answer: 'elephant',
            hint: 'Hewan besar berbelalai = gajah (elephant).',
            explanation: 'Elephant = Gajah.'
          },
          {
            type: 'fill-blank',
            prompt: 'Tebak Hewan! Aku bisa terbang di langit dan punya sayap.',
            emoji: '🐦',
            sentence: 'I have wings and I can fly. I am a ___.',
            audioText: 'I am a bird.',
            choices: ['bird', 'elephant', 'cow', 'turtle'],
            answer: 'bird',
            hint: 'Hewan bersayap yang terbang = bird.',
            explanation: 'Bird = Burung.'
          },
          {
            type: 'listen-tap',
            prompt: 'Dengarkan dan pilih buah yang disebutkan!',
            audioText: 'Watermelon',
            displayWord: 'Watermelon',
            options: [
              { label: 'Semangka', emoji: '🍉', correct: true },
              { label: 'Pisang', emoji: '🍌', correct: false },
              { label: 'Apel', emoji: '🍎', correct: false },
              { label: 'Anggur', emoji: '🍇', correct: false }
            ],
            hint: 'Watermelon berwarna hijau di luar dan merah di dalam.',
            explanation: 'Watermelon = Semangka.'
          },
          {
            type: 'match-pair',
            prompt: 'Pasangkan buah dan hewan berikut!',
            pairs: [
              { left: 'Banana', leftAudio: 'Banana', right: '🍌 Pisang' },
              { left: 'Cat', leftAudio: 'Cat', right: '🐱 Kucing' },
              { left: 'Grape', leftAudio: 'Grape', right: '🍇 Anggur' }
            ],
            hint: 'Banana (Pisang), Cat (Kucing), Grape (Anggur).',
            explanation: 'Hebat! Semua pasangan benar.'
          },
          {
            type: 'fill-blank',
            prompt: 'Jawab pertanyaan dasar tentang gambar buah ini!',
            emoji: '🍎',
            sentence: 'What is this? — It is an ___.',
            audioText: 'What is this? It is an apple.',
            choices: ['apple', 'banana', 'orange', 'mango'],
            answer: 'apple',
            hint: 'Buah merah ini adalah apple.',
            explanation: 'It is an apple = Ini adalah sebuah apel.'
          },
          {
            type: 'word-scramble',
            prompt: 'Susun kalimat sederhana: "Ini adalah seekor kucing."',
            emoji: '🐱',
            target: ['It', 'is', 'a', 'cat'],
            audioText: 'It is a cat.',
            hint: 'Mulai dengan "It is..."',
            explanation: 'It is a cat = Ini adalah seekor kucing.'
          },
          {
            type: 'spell-fill',
            prompt: 'Lengkapi huruf untuk kata "Kucing"!',
            emoji: '🐱',
            meaning: 'Kucing',
            word: 'CAT',
            masked: ['C', '_', 'T'],
            missingIndex: 1,
            answer: 'A',
            choices: ['A', 'E', 'O', 'U'],
            audioText: 'Cat',
            hint: 'C - A - T.',
            explanation: 'C-A-T = Cat (Kucing).'
          }
        ]
      },
      {
        id: 'k2-p3',
        number: 3,
        title: 'Basic Verbs & Simple Present',
        enTitle: 'Action Verbs & Simple Sentences',
        icon: '🏃',
        vocab: [
          { en: 'Eat', id: 'Makan', emoji: '🍽️', example: 'I eat rice.' },
          { en: 'Drink', id: 'Minum', emoji: '🥛', example: 'She drinks milk.' },
          { en: 'Run', id: 'Berlari', emoji: '🏃', example: 'They run fast.' },
          { en: 'Read', id: 'Membaca', emoji: '📖', example: 'I read a book.' },
          { en: 'Jump', id: 'Melompat', emoji: '🦘', example: 'Rabbits jump high.' }
        ],
        questions: [
          {
            type: 'fill-blank',
            prompt: 'Pilih kata kerja sesuai gambar! 🥛',
            emoji: '🥛',
            sentence: 'I ___ milk every morning.',
            audioText: 'I drink milk every morning.',
            choices: ['drink', 'run', 'jump', 'sleep'],
            answer: 'drink',
            hint: 'Susu itu diminum (drink).',
            explanation: 'Drink = Minum.'
          },
          {
            type: 'fill-blank',
            prompt: 'Pilih kata kerja sesuai gambar! 🍎',
            emoji: '🍎',
            sentence: 'I ___ an apple.',
            audioText: 'I eat an apple.',
            choices: ['eat', 'drink', 'fly', 'swim'],
            answer: 'eat',
            hint: 'Apel itu dimakan (eat).',
            explanation: 'Eat = Makan.'
          },
          {
            type: 'match-pair',
            prompt: 'Pasangkan kata kerja dasar (Basic Verbs) dengan gambarnya!',
            pairs: [
              { left: 'Run', leftAudio: 'Run', right: '🏃 Berlari' },
              { left: 'Read', leftAudio: 'Read', right: '📖 Membaca' },
              { left: 'Jump', leftAudio: 'Jump', right: '🦘 Melompat' }
            ],
            hint: 'Run (Berlari), Read (Membaca), Jump (Melompat).',
            explanation: 'Mantap! Kata kerjamu tepat semua.'
          },
          {
            type: 'word-scramble',
            prompt: 'Susun kalimat Simple Present: "Saya membaca sebuah buku."',
            emoji: '📖',
            target: ['I', 'read', 'a', 'book'],
            audioText: 'I read a book.',
            hint: 'Subjek (I) + Kata kerja (read) + Objek (a book).',
            explanation: 'I read a book = Saya membaca sebuah buku.'
          },
          {
            type: 'fill-blank',
            prompt: 'Simple Present Tense: untuk "She", kata kerja ditambah -s!',
            emoji: '🏃‍♀️',
            sentence: 'She ___ in the park every Sunday.',
            audioText: 'She runs in the park every Sunday.',
            choices: ['runs', 'run', 'running', 'ate'],
            answer: 'runs',
            hint: 'Subjek She + kata kerja berakhiran -s → runs.',
            explanation: 'She runs = Dia berlari (Simple Present).'
          },
          {
            type: 'word-scramble',
            prompt: 'Susun pertanyaan dasar: "Apa ini?"',
            emoji: '❓',
            target: ['What', 'is', 'this?'],
            audioText: 'What is this?',
            hint: 'Mulai dengan kata tanya "What".',
            explanation: 'What is this? = Apa ini?'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // KELAS 3 — SHORT COMMUNICATION (PULAU KARANG · 20 SOAL)
  // =========================================================================
  {
    id: 'karang',
    grade: 3,
    phase: 'Short Communication',
    name: 'Pulau Karang',
    icon: '🐠',
    badgeName: 'Stempel Karang',
    badgeIcon: '🐚',
    modeLabel: 'Petualang: timer opsional',
    allowTimer: true,
    timerSeconds: 105,
    theme: {
      accent: '#06b6d4',
      accentDark: '#0891b2',
      bg: '#ecfeff',
      soft: '#cffafe',
      border: '#a5f3fc'
    },
    description: 'Berlatih percakapan pendek, jadwal harian, tempat, kesukaan, dan Present Continuous!',
    posts: [
      {
        id: 'k3-p1',
        number: 1,
        title: 'Daily Routines, Time & Days',
        enTitle: 'Daily Schedule, Time & Days',
        icon: '⏰',
        vocab: [
          { en: 'Wake up', id: 'Bangun tidur', emoji: '⏰', example: 'I wake up at five o\'clock.' },
          { en: 'Take a bath', id: 'Mandi', emoji: '🚿', example: 'I take a bath every morning.' },
          { en: 'Have breakfast', id: 'Sarapan', emoji: '🍳', example: 'I have breakfast at six.' },
          { en: 'Monday', id: 'Senin', emoji: '📅', example: 'We have a flag ceremony on Monday.' },
          { en: 'Sunday', id: 'Minggu', emoji: '🌤️', example: 'Sunday is a holiday.' }
        ],
        questions: [
          {
            type: 'step-order',
            prompt: 'Susun jadwal harian pagi hari dari bangun tidur sampai berangkat sekolah!',
            emoji: '🌅',
            steps: [
              'Wake up at 5 o\'clock',
              'Take a bath',
              'Have breakfast',
              'Go to school'
            ],
            audioText: 'Wake up, take a bath, have breakfast, and go to school.',
            hint: 'Urutkan dari bangun tidur → mandi → sarapan → berangkat sekolah.',
            explanation: 'Urutan jadwal pagi: Wake up → Take a bath → Have breakfast → Go to school.'
          },
          {
            type: 'fill-blank',
            prompt: 'Pukul 07.00 tepat dalam bahasa Inggris adalah...',
            emoji: '🕖',
            sentence: 'It is seven ___.',
            audioText: 'It is seven o\'clock.',
            choices: ['o\'clock', 'Monday', 'night', 'minute'],
            answer: 'o\'clock',
            hint: 'Jam tepat menggunakan o\'clock.',
            explanation: 'Seven o\'clock = pukul 07.00 tepat.'
          },
          {
            type: 'fill-blank',
            prompt: 'Hari setelah Minggu (Sunday) adalah...',
            emoji: '📅',
            sentence: 'The day after Sunday is ___.',
            audioText: 'The day after Sunday is Monday.',
            choices: ['Monday', 'Friday', 'Saturday', 'Wednesday'],
            answer: 'Monday',
            hint: 'Hari Senin = Monday.',
            explanation: 'Monday = Senin.'
          },
          {
            type: 'dialog-chat',
            prompt: 'Pilih respon dialog yang tepat tentang jam!',
            dialogue: [
              { speaker: 'Budi', avatar: '👦', text: 'What time do you go to school?' },
              { speaker: 'Kamu', avatar: '🧭', text: '___' }
            ],
            audioText: 'What time do you go to school?',
            choices: [
              'I go to school at half past six.',
              'My favorite fruit is mango.',
              'It is a red circle.',
              'I like swimming.'
            ],
            answer: 'I go to school at half past six.',
            hint: 'Budi menanyakan pukul berapa kamu berangkat sekolah.',
            explanation: 'I go to school at half past six = Saya berangkat sekolah pukul 06.30.'
          },
          {
            type: 'match-pair',
            prompt: 'Pasangkan nama hari dengan artinya!',
            pairs: [
              { left: 'Monday', leftAudio: 'Monday', right: '📅 Senin' },
              { left: 'Friday', leftAudio: 'Friday', right: '🕌 Jumat' },
              { left: 'Sunday', leftAudio: 'Sunday', right: '🌤️ Minggu' }
            ],
            hint: 'Monday = Senin, Friday = Jumat, Sunday = Minggu.',
            explanation: 'Benar semua!'
          },
          {
            type: 'word-scramble',
            prompt: 'Susun kalimat: "Saya bangun pukul lima tepat."',
            emoji: '⏰',
            target: ['I', 'wake', 'up', 'at', 'five', 'o\'clock'],
            audioText: 'I wake up at five o\'clock.',
            hint: 'Mulai dengan "I wake up..."',
            explanation: 'I wake up at five o\'clock.'
          },
          {
            type: 'fill-blank',
            prompt: 'Sebelum tidur malam, aku menggosok gigi.',
            emoji: '🪥',
            sentence: 'I ___ my teeth before going to bed.',
            audioText: 'I brush my teeth before going to bed.',
            choices: ['brush', 'eat', 'drive', 'play'],
            answer: 'brush',
            hint: 'Menggosok gigi = brush my teeth.',
            explanation: 'Brush my teeth = menggosok gigi.'
          }
        ]
      },
      {
        id: 'k3-p2',
        number: 2,
        title: 'Places & Likes/Dislikes',
        enTitle: 'Public Places & Likes/Dislikes',
        icon: '🏫',
        vocab: [
          { en: 'Library', id: 'Perpustakaan', emoji: '📚', example: 'We read books in the library.' },
          { en: 'Hospital', id: 'Rumah sakit', emoji: '🏥', example: 'Doctors work in a hospital.' },
          { en: 'Park', id: 'Taman', emoji: '🌳', example: 'Children play in the park.' },
          { en: 'I like', id: 'Saya suka', emoji: '❤️', example: 'I like fried rice.' },
          { en: 'I do not like', id: 'Saya tidak suka', emoji: '🙅', example: 'I do not like spicy food.' }
        ],
        questions: [
          {
            type: 'fill-blank',
            prompt: 'Di manakah kita meminjam dan membaca banyak buku?',
            emoji: '📚',
            sentence: 'Students read books in the ___.',
            audioText: 'Students read books in the library.',
            choices: ['library', 'hospital', 'market', 'garage'],
            answer: 'library',
            hint: 'Perpustakaan = library.',
            explanation: 'Library = Perpustakaan.'
          },
          {
            type: 'dialog-chat',
            prompt: 'Pilih respon dialog tentang kesukaan makanan!',
            dialogue: [
              { speaker: 'Lina', avatar: '👧', text: 'Do you like fried rice?' },
              { speaker: 'Kamu', avatar: '🧭', text: '___' }
            ],
            audioText: 'Do you like fried rice?',
            choices: [
              'Yes, I like fried rice very much!',
              'It is Monday today.',
              'I wake up at five.',
              'Go straight and turn left.'
            ],
            answer: 'Yes, I like fried rice very much!',
            hint: 'Pertanyaan "Do you like...?" dijawab dengan Yes/No tentang kesukaan.',
            explanation: 'Yes, I like fried rice very much!'
          },
          {
            type: 'word-scramble',
            prompt: 'Susun kalimat: "Saya tidak suka kopi."',
            emoji: '☕',
            target: ['I', 'do', 'not', 'like', 'coffee'],
            audioText: 'I do not like coffee.',
            hint: 'Tidak suka = do not like.',
            explanation: 'I do not like coffee = Saya tidak suka kopi.'
          },
          {
            type: 'match-pair',
            prompt: 'Pasangkan tempat (Places) dengan artinya!',
            pairs: [
              { left: 'Hospital', leftAudio: 'Hospital', right: '🏥 Rumah sakit' },
              { left: 'Park', leftAudio: 'Park', right: '🌳 Taman' },
              { left: 'Market', leftAudio: 'Market', right: '🛒 Pasar' }
            ],
            hint: 'Hospital (Rumah sakit), Park (Taman), Market (Pasar).',
            explanation: 'Hebat! Kamu hafal nama-nama tempat.'
          },
          {
            type: 'fill-blank',
            prompt: 'Jika kita sakit, kita berobat ke...',
            emoji: '🏥',
            sentence: 'When we are sick, we go to the ___.',
            audioText: 'When we are sick, we go to the hospital.',
            choices: ['hospital', 'playground', 'zoo', 'library'],
            answer: 'hospital',
            hint: 'Rumah sakit = hospital.',
            explanation: 'Hospital = Rumah sakit.'
          },
          {
            type: 'dialog-chat',
            prompt: 'Pilih jawaban untuk menanyakan tempat favorit!',
            dialogue: [
              { speaker: 'Raka', avatar: '👦', text: 'Where do you like to play on Sunday?' },
              { speaker: 'Kamu', avatar: '🧭', text: '___' }
            ],
            audioText: 'Where do you like to play on Sunday?',
            choices: [
              'I like to play at the park.',
              'I am brushing my teeth.',
              'It is seven o\'clock.',
              'I do not like spiders.'
            ],
            answer: 'I like to play at the park.',
            hint: 'Where = di mana, jadi jawab dengan nama tempat.',
            explanation: 'I like to play at the park = Saya suka bermain di taman.'
          },
          {
            type: 'fill-blank',
            prompt: 'Siti suka es krim. Lengkapi kalimatnya!',
            emoji: '🍦',
            sentence: 'Siti ___ ice cream.',
            audioText: 'Siti likes ice cream.',
            choices: ['likes', 'like', 'liking', 'do not'],
            answer: 'likes',
            hint: 'Untuk subjek 1 orang (Siti/She), gunakan likes.',
            explanation: 'Siti likes ice cream.'
          }
        ]
      },
      {
        id: 'k3-p3',
        number: 3,
        title: 'Present Continuous',
        enTitle: 'Actions Happening Now',
        icon: '🎬',
        vocab: [
          { en: 'Reading', id: 'Sedang membaca', emoji: '📖', example: 'She is reading a story.' },
          { en: 'Playing', id: 'Sedang bermain', emoji: '⚽', example: 'They are playing football.' },
          { en: 'Cooking', id: 'Sedang memasak', emoji: '🍳', example: 'Mom is cooking soup.' },
          { en: 'Swimming', id: 'Sedang berenang', emoji: '🏊', example: 'He is swimming now.' },
          { en: 'Right now', id: 'Sekarang ini', emoji: '⏱️', example: 'I am studying right now.' }
        ],
        questions: [
          {
            type: 'fill-blank',
            prompt: 'Identifikasi Present Continuous! Pilih to be yang tepat:',
            emoji: '📖',
            sentence: 'Sinta ___ reading a book right now.',
            audioText: 'Sinta is reading a book right now.',
            choices: ['is', 'are', 'am', 'were'],
            answer: 'is',
            hint: 'Sinta (She) berpasangan dengan "is".',
            explanation: 'Sinta is reading = Sinta sedang membaca.'
          },
          {
            type: 'fill-blank',
            prompt: 'Pilih bentuk kata kerja sedang berlangsung (-ing)!',
            emoji: '🍳',
            sentence: 'My mother is ___ in the kitchen now.',
            audioText: 'My mother is cooking in the kitchen now.',
            choices: ['cooking', 'cook', 'cooks', 'cooked'],
            answer: 'cooking',
            hint: 'Setelah "is" untuk kegiatan sekarang, pakai V-ing.',
            explanation: 'is cooking = sedang memasak.'
          },
          {
            type: 'word-scramble',
            prompt: 'Susun kalimat Present Continuous: "Mereka sedang bermain bola."',
            emoji: '⚽',
            target: ['They', 'are', 'playing', 'football'],
            audioText: 'They are playing football.',
            hint: 'They berpasangan dengan "are".',
            explanation: 'They are playing football.'
          },
          {
            type: 'fill-blank',
            prompt: 'Subjek "I" berpasangan dengan to be apa?',
            emoji: '✍️',
            sentence: 'I ___ studying English right now.',
            audioText: 'I am studying English right now.',
            choices: ['am', 'is', 'are', 'be'],
            answer: 'am',
            hint: 'I selalu berpasangan dengan "am".',
            explanation: 'I am studying = Saya sedang belajar.'
          },
          {
            type: 'dialog-chat',
            prompt: 'Pilih jawaban Present Continuous yang sesuai!',
            dialogue: [
              { speaker: 'Ibu', avatar: '👩', text: 'What are you doing, Andi?' },
              { speaker: 'Kamu', avatar: '🧭', text: '___' }
            ],
            audioText: 'What are you doing, Andi?',
            choices: [
              'I am drawing a picture, Mom.',
              'I went to Bali yesterday.',
              'I like apples.',
              'It is Friday.'
            ],
            answer: 'I am drawing a picture, Mom.',
            hint: 'Pertanyaan "What are you doing?" dijawab dengan "I am + V-ing".',
            explanation: 'I am drawing a picture = Aku sedang menggambar.'
          },
          {
            type: 'fill-blank',
            prompt: 'Manakah kalimat yang menunjukkan Present Continuous (sedang terjadi)?',
            emoji: '🏊',
            sentence: 'Look! Budi ___ in the pool.',
            audioText: 'Look! Budi is swimming in the pool.',
            choices: ['is swimming', 'swims', 'swam', 'swim'],
            answer: 'is swimming',
            hint: 'Kata "Look!" menandakan kejadian sedang berlangsung sekarang.',
            explanation: 'Look! Budi is swimming = Lihat! Budi sedang berenang.'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // KELAS 4 — DESCRIPTIVE SKILLS (PULAU ANGIN · 20 SOAL)
  // =========================================================================
  {
    id: 'angin',
    grade: 4,
    phase: 'Descriptive Skills',
    name: 'Pulau Angin',
    icon: '💨',
    badgeName: 'Stempel Angin',
    badgeIcon: '🪁',
    modeLabel: 'Tantangan Ringan',
    allowTimer: true,
    timerSeconds: 95,
    theme: {
      accent: '#10b981',
      accentDark: '#059669',
      bg: '#ecfdf5',
      soft: '#d1fae5',
      border: '#a7f3d0'
    },
    description: 'Kuasai Prepositions, Descriptive Text (lengkapi paragraf), instruksi, dan tanya-jawab informasi!',
    posts: [
      {
        id: 'k4-p1',
        number: 1,
        title: 'Prepositions Puzzle',
        enTitle: 'In, On, Under, Behind & Next To',
        icon: '📦',
        vocab: [
          { en: 'In', id: 'Di dalam', emoji: '📦', example: 'The pen is in the box.' },
          { en: 'On', id: 'Di atas', emoji: '📘', example: 'The book is on the table.' },
          { en: 'Under', id: 'Di bawah', emoji: '🪑', example: 'The cat is under the chair.' },
          { en: 'Behind', id: 'Di belakang', emoji: '🌳', example: 'The boy is behind the tree.' },
          { en: 'Next to', id: 'Di sebelah', emoji: '🏫', example: 'The library is next to the hall.' },
          { en: 'Between', id: 'Di antara', emoji: '↔️', example: 'The ball is between two boxes.' }
        ],
        questions: [
          {
            type: 'fill-blank',
            prompt: 'Preposition Puzzle: Buku berada DI ATAS meja.',
            emoji: '📘',
            sentence: 'The book is ___ the table.',
            audioText: 'The book is on the table.',
            choices: ['on', 'in', 'under', 'between'],
            answer: 'on',
            hint: 'Di atas permukaan = on.',
            explanation: 'On = di atas (menempel di permukaan).'
          },
          {
            type: 'fill-blank',
            prompt: 'Preposition Puzzle: Kucing bersembunyi DI BAWAH kursi.',
            emoji: '🐱',
            sentence: 'The cat is hiding ___ the chair.',
            audioText: 'The cat is hiding under the chair.',
            choices: ['under', 'on', 'in', 'between'],
            answer: 'under',
            hint: 'Di bawah = under.',
            explanation: 'Under = di bawah.'
          },
          {
            type: 'fill-blank',
            prompt: 'Preposition Puzzle: Pensil berada DI DALAM kotak pensil.',
            emoji: '✏️',
            sentence: 'The pencils are ___ the pencil case.',
            audioText: 'The pencils are in the pencil case.',
            choices: ['in', 'on', 'under', 'behind'],
            answer: 'in',
            hint: 'Di dalam = in.',
            explanation: 'In = di dalam.'
          },
          {
            type: 'match-pair',
            prompt: 'Pasangkan Preposition dengan artinya!',
            pairs: [
              { left: 'Behind', leftAudio: 'Behind', right: '🔙 Di belakang' },
              { left: 'Next to', leftAudio: 'Next to', right: '➡️ Di sebelah' },
              { left: 'Between', leftAudio: 'Between', right: '↔️ Di antara' }
            ],
            hint: 'Behind = di belakang, Next to = di sebelah, Between = di antara.',
            explanation: 'Keren! Semua posisi tepat.'
          },
          {
            type: 'fill-blank',
            prompt: 'Preposition Puzzle: Bola berada DI ANTARA dua kotak.',
            emoji: '⚽',
            sentence: 'The ball is ___ the red box and the blue box.',
            audioText: 'The ball is between the red box and the blue box.',
            choices: ['between', 'in', 'on', 'under'],
            answer: 'between',
            hint: 'Di antara dua benda = between.',
            explanation: 'Between = di antara.'
          },
          {
            type: 'word-scramble',
            prompt: 'Susun kalimat posisi: "Tas itu di sebelah meja."',
            emoji: '🎒',
            target: ['The', 'bag', 'is', 'next', 'to', 'the', 'desk'],
            audioText: 'The bag is next to the desk.',
            hint: 'Mulai dengan "The bag is..."',
            explanation: 'The bag is next to the desk.'
          },
          {
            type: 'fill-blank',
            prompt: 'Preposition Puzzle: Anak itu bersembunyi DI BELAKANG pohon.',
            emoji: '🌳',
            sentence: 'Doni is hiding ___ the big tree.',
            audioText: 'Doni is hiding behind the big tree.',
            choices: ['behind', 'in', 'on', 'under'],
            answer: 'behind',
            hint: 'Di belakang = behind.',
            explanation: 'Behind = di belakang.'
          }
        ]
      },
      {
        id: 'k4-p2',
        number: 2,
        title: 'Descriptive Text',
        enTitle: 'Complete & Read Short Paragraphs',
        icon: '📝',
        vocab: [
          { en: 'Fluffy', id: 'Berbulu lembut', emoji: '🐇', example: 'My rabbit has fluffy fur.' },
          { en: 'Long ears', id: 'Telinga panjang', emoji: '🐰', example: 'It has two long ears.' },
          { en: 'Clean', id: 'Bersih', emoji: '✨', example: 'Our classroom is clean.' },
          { en: 'Spacious', id: 'Luas', emoji: '🏫', example: 'The school yard is spacious.' },
          { en: 'Friendly', id: 'Ramah', emoji: '😊', example: 'My neighbor is friendly.' }
        ],
        questions: [
          {
            type: 'mini-reading',
            prompt: 'Bacalah teks deskriptif pendek tentang kelinci Rani!',
            passageTitle: 'My Cute Rabbit 🐰',
            passage: 'I have a pet rabbit named Snowy. It has white fluffy fur, two long ears, and bright red eyes. Snowy loves eating fresh carrots every morning. It sleeps in a clean cage next to my bedroom.',
            audioText: 'I have a pet rabbit named Snowy. It has white fluffy fur, two long ears, and bright red eyes. Snowy loves eating fresh carrots every morning.',
            question: 'What color is Snowy\'s fur?',
            choices: ['White', 'Black', 'Brown', 'Grey'],
            answer: 'White',
            hint: 'Lihat kalimat kedua pada paragraf.',
            explanation: 'Snowy memiliki bulu putih lembut (white fluffy fur).'
          },
          {
            type: 'mini-reading',
            prompt: 'Lanjutkan membaca teks deskriptif "My Cute Rabbit"!',
            passageTitle: 'My Cute Rabbit 🐰',
            passage: 'I have a pet rabbit named Snowy. It has white fluffy fur, two long ears, and bright red eyes. Snowy loves eating fresh carrots every morning. It sleeps in a clean cage next to my bedroom.',
            audioText: 'It sleeps in a clean cage next to my bedroom.',
            question: 'Where does Snowy sleep?',
            choices: [
              'In a clean cage next to the bedroom',
              'Under the kitchen table',
              'In the school library',
              'On the roof'
            ],
            answer: 'In a clean cage next to the bedroom',
            hint: 'Lihat kalimat terakhir paragraf.',
            explanation: 'Snowy tidur di kandang bersih di sebelah kamar tidur.'
          },
          {
            type: 'fill-blank',
            prompt: 'Lengkapi paragraf deskriptif tentang gajah!',
            emoji: '🐘',
            sentence: 'An elephant is a very ___ animal. It has a long trunk and wide ears.',
            audioText: 'An elephant is a very big animal.',
            choices: ['big', 'tiny', 'thin', 'short'],
            answer: 'big',
            hint: 'Gajah adalah hewan yang sangat besar.',
            explanation: 'Big = besar.'
          },
          {
            type: 'fill-blank',
            prompt: 'Lengkapi paragraf deskriptif tentang ruang kelas!',
            emoji: '🏫',
            sentence: 'My classroom is bright and ___. We sweep the floor every day.',
            audioText: 'My classroom is bright and clean.',
            choices: ['clean', 'dirty', 'dark', 'messy'],
            answer: 'clean',
            hint: 'Karena disapu setiap hari, kelasnya bersih (clean).',
            explanation: 'Clean = bersih.'
          },
          {
            type: 'mini-reading',
            prompt: 'Bacalah deskripsi sekolah berikut!',
            passageTitle: 'My Favorite Place at School 📚',
            passage: 'Our school library is on the second floor. It is quiet, cool, and spacious. There are hundreds of colorful storybooks on the wooden shelves. Students sit on soft chairs to read peacefully.',
            audioText: 'Our school library is on the second floor. It is quiet, cool, and spacious.',
            question: 'Where is the school library located?',
            choices: ['On the second floor', 'In the garden', 'Behind the canteen', 'Under the stairs'],
            answer: 'On the second floor',
            hint: 'Baca kalimat pertama.',
            explanation: 'Perpustakaan berada di lantai dua (on the second floor).'
          },
          {
            type: 'fill-blank',
            prompt: 'Lengkapi kalimat deskripsi tentang jerapah!',
            emoji: '🦒',
            sentence: 'A giraffe has a very ___ neck to reach tall leaves.',
            audioText: 'A giraffe has a very long neck.',
            choices: ['long', 'short', 'round', 'square'],
            answer: 'long',
            hint: 'Leher jerapah sangat panjang (long).',
            explanation: 'Long neck = leher panjang.'
          },
          {
            type: 'word-scramble',
            prompt: 'Susun kalimat deskriptif: "Kelinci itu punya telinga panjang."',
            emoji: '🐰',
            target: ['The', 'rabbit', 'has', 'long', 'ears'],
            audioText: 'The rabbit has long ears.',
            hint: 'Mulai dengan "The rabbit has..."',
            explanation: 'The rabbit has long ears.'
          }
        ]
      },
      {
        id: 'k4-p3',
        number: 3,
        title: 'Instructions & Giving Info',
        enTitle: 'Simple Instructions & Information',
        icon: '🧭',
        vocab: [
          { en: 'Turn left', id: 'Belok kiri', emoji: '⬅️', example: 'Turn left at the corner.' },
          { en: 'Turn right', id: 'Belok kanan', emoji: '➡️', example: 'Turn right after the bank.' },
          { en: 'Go straight', id: 'Jalan lurus', emoji: '⬆️', example: 'Go straight ahead.' },
          { en: 'Wash your hands', id: 'Cuci tanganmu', emoji: '🧼', example: 'Wash your hands with soap.' },
          { en: 'Excuse me', id: 'Permisi', emoji: '🙋', example: 'Excuse me, where is the canteen?' }
        ],
        questions: [
          {
            type: 'step-order',
            prompt: 'Ikuti instruksi langkah demi langkah: Cara meminjam buku di perpustakaan!',
            emoji: '📚',
            steps: [
              'Enter the library quietly',
              'Choose a storybook from the shelf',
              'Show the book to the librarian',
              'Say thank you and leave'
            ],
            audioText: 'Enter the library quietly, choose a storybook, show it to the librarian, and say thank you.',
            hint: 'Masuk dengan tenang → pilih buku → tunjukkan ke pustakawan → ucapkan terima kasih.',
            explanation: 'Urutan langkah meminjam buku sudah tepat!'
          },
          {
            type: 'dialog-chat',
            prompt: 'Asking & Giving Information: Seseorang bertanya letak kantin.',
            dialogue: [
              { speaker: 'Siswa Baru', avatar: '🎒', text: 'Excuse me, where is the school canteen?' },
              { speaker: 'Kamu', avatar: '🧭', text: '___' }
            ],
            audioText: 'Excuse me, where is the school canteen?',
            choices: [
              'Go straight and turn right. It is next to the garden.',
              'My rabbit has white fur.',
              'I am ten years old.',
              'It is raining today.'
            ],
            answer: 'Go straight and turn right. It is next to the garden.',
            hint: 'Berikan informasi arah menuju kantin.',
            explanation: 'Memberi petunjuk arah dengan jelas dan sopan.'
          },
          {
            type: 'fill-blank',
            prompt: 'Lengkapi instruksi kebersihan sebelum makan!',
            emoji: '🧼',
            sentence: 'Please ___ your hands with soap before eating.',
            audioText: 'Please wash your hands with soap before eating.',
            choices: ['wash', 'throw', 'jump', 'sleep'],
            answer: 'wash',
            hint: 'Mencuci tangan = wash your hands.',
            explanation: 'Wash your hands = cuci tanganmu.'
          },
          {
            type: 'match-pair',
            prompt: 'Pasangkan instruksi arah berikut!',
            pairs: [
              { left: 'Turn left', leftAudio: 'Turn left', right: '⬅️ Belok kiri' },
              { left: 'Turn right', leftAudio: 'Turn right', right: '➡️ Belok kanan' },
              { left: 'Go straight', leftAudio: 'Go straight', right: '⬆️ Jalan lurus' }
            ],
            hint: 'Left = kiri, Right = kanan, Straight = lurus.',
            explanation: 'Arahmu tepat semua!'
          },
          {
            type: 'dialog-chat',
            prompt: 'Asking Information: Kamu ingin tahu kapan lomba menggambar dimulai.',
            dialogue: [
              { speaker: 'Kamu', avatar: '🧭', text: '___' },
              { speaker: 'Guru', avatar: '👩‍🏫', text: 'It starts at eight o\'clock on Saturday.' }
            ],
            audioText: 'It starts at eight o\'clock on Saturday.',
            choices: [
              'When does the drawing contest start?',
              'Where is your pencil?',
              'Do you like bananas?',
              'What color is the sky?'
            ],
            answer: 'When does the drawing contest start?',
            hint: 'Guru menjawab waktu (jam & hari), jadi gunakan kata tanya "When".',
            explanation: 'When...? = Kapan...?'
          },
          {
            type: 'fill-blank',
            prompt: 'Instruksi di perpustakaan agar tidak berisik:',
            emoji: '🤫',
            sentence: 'Please keep ___ in the library.',
            audioText: 'Please keep quiet in the library.',
            choices: ['quiet', 'loud', 'fast', 'dirty'],
            answer: 'quiet',
            hint: 'Tenang / tidak berisik = quiet.',
            explanation: 'Keep quiet = harap tenang.'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // KELAS 5 — NARRATIVE & FUNCTIONAL TEXTS (PULAU BINTANG · 20 SOAL)
  // =========================================================================
  {
    id: 'bintang',
    grade: 5,
    phase: 'Narrative & Functional Texts',
    name: 'Pulau Bintang',
    icon: '✨',
    badgeName: 'Stempel Bintang',
    badgeIcon: '🌟',
    modeLabel: 'Eksplorasi: kombo skor',
    allowTimer: true,
    timerSeconds: 90,
    theme: {
      accent: '#8b5cf6',
      accentDark: '#7c3aed',
      bg: '#f5f3ff',
      soft: '#ede9fe',
      border: '#ddd6fe'
    },
    description: 'Pelajari Narrative Text, Simple Past Tense, Comparisons, Asking Permission, dan pesan singkat!',
    posts: [
      {
        id: 'k5-p1',
        number: 1,
        title: 'Narrative Text & Past Tense',
        enTitle: 'Stories & Simple Past Tense',
        icon: '📖',
        vocab: [
          { en: 'Once upon a time', id: 'Pada zaman dahulu', emoji: '📜', example: 'Once upon a time, there lived a kind mouse deer.' },
          { en: 'Went', id: 'Pergi (V2)', emoji: '🧳', example: 'I went to the beach yesterday.' },
          { en: 'Helped', id: 'Menolong (V2)', emoji: '🤝', example: 'The mouse helped the lion.' },
          { en: 'Ate', id: 'Makan (V2)', emoji: '🍽️', example: 'He ate satay last night.' },
          { en: 'Yesterday', id: 'Kemarin', emoji: '📅', example: 'We visited the museum yesterday.' }
        ],
        questions: [
          {
            type: 'mini-reading',
            prompt: 'Bacalah cuplikan Narrative Text berikut!',
            passageTitle: 'The Ant and the Dove 🕊️',
            passage: 'One hot day, a little ant fell into a river. A kind dove saw the ant and dropped a green leaf into the water. The ant climbed onto the leaf and safely reached the river bank. The ant thanked the dove.',
            audioText: 'One hot day, a little ant fell into a river. A kind dove saw the ant and dropped a green leaf into the water.',
            question: 'How did the dove save the ant?',
            choices: [
              'By dropping a green leaf into the water',
              'By calling a big elephant',
              'By swimming in the river',
              'By giving the ant some food'
            ],
            answer: 'By dropping a green leaf into the water',
            hint: 'Lihat kalimat kedua pada cerita.',
            explanation: 'Burung merpati menjatuhkan daun hijau ke air (dropped a green leaf).'
          },
          {
            type: 'fill-blank',
            prompt: 'Identifikasi Past Tense! Pilih Verb 2 dari "go":',
            emoji: '🏖️',
            sentence: 'Last Sunday, my family ___ to the beach.',
            audioText: 'Last Sunday, my family went to the beach.',
            choices: ['went', 'go', 'goes', 'going'],
            answer: 'went',
            hint: 'Last Sunday = lampau; Verb 2 dari go adalah went.',
            explanation: 'Go → Went (Simple Past Tense).'
          },
          {
            type: 'fill-blank',
            prompt: 'Identifikasi Past Tense! Pilih Verb 2 untuk "visit":',
            emoji: '👵',
            sentence: 'We ___ our grandmother two days ago.',
            audioText: 'We visited our grandmother two days ago.',
            choices: ['visited', 'visit', 'visiting', 'visits'],
            answer: 'visited',
            hint: 'Regular verb visit + -ed = visited.',
            explanation: 'Visit → Visited.'
          },
          {
            type: 'match-pair',
            prompt: 'Pasangkan kata kerja V1 (sekarang) dengan V2 (lampau)!',
            pairs: [
              { left: 'See', leftAudio: 'See', right: 'Saw' },
              { left: 'Eat', leftAudio: 'Eat', right: 'Ate' },
              { left: 'Help', leftAudio: 'Help', right: 'Helped' }
            ],
            hint: 'See-Saw, Eat-Ate, Help-Helped.',
            explanation: 'Keren! Kamu hafal bentuk Past Tense.'
          },
          {
            type: 'word-scramble',
            prompt: 'Susun kalimat lampau: "Semut itu berterima kasih kepada merpati."',
            emoji: '🕊️',
            target: ['The', 'ant', 'thanked', 'the', 'dove'],
            audioText: 'The ant thanked the dove.',
            hint: 'Mulai dengan "The ant thanked..."',
            explanation: 'The ant thanked the dove.'
          },
          {
            type: 'fill-blank',
            prompt: 'Kata kerja lampau (Verb 2) dari "buy" (membeli) adalah...',
            emoji: '🚲',
            sentence: 'My father ___ a new bicycle yesterday.',
            audioText: 'My father bought a new bicycle yesterday.',
            choices: ['bought', 'buy', 'buys', 'buying'],
            answer: 'bought',
            hint: 'Buy adalah irregular verb; Verb 2-nya bought.',
            explanation: 'Buy → Bought.'
          },
          {
            type: 'fill-blank',
            prompt: 'Kalimat pembuka khas Narrative Text (dongeng) adalah...',
            emoji: '📜',
            sentence: '___, there lived a clever mouse deer in the forest.',
            audioText: 'Once upon a time, there lived a clever mouse deer in the forest.',
            choices: ['Once upon a time', 'Tomorrow morning', 'Right now', 'Next week'],
            answer: 'Once upon a time',
            hint: 'Artinya "Pada zaman dahulu kala".',
            explanation: 'Once upon a time adalah pembuka klasik cerita naratif.'
          }
        ]
      },
      {
        id: 'k5-p2',
        number: 2,
        title: 'Comparisons',
        enTitle: 'Comparing Objects & People',
        icon: '🦒',
        vocab: [
          { en: 'Bigger', id: 'Lebih besar', emoji: '🐘', example: 'An elephant is bigger than a cat.' },
          { en: 'Taller', id: 'Lebih tinggi', emoji: '🦒', example: 'A giraffe is taller than a horse.' },
          { en: 'Faster', id: 'Lebih cepat', emoji: '🐆', example: 'A cheetah is faster than a turtle.' },
          { en: 'More expensive', id: 'Lebih mahal', emoji: '💎', example: 'A car is more expensive than a bike.' },
          { en: 'The best', id: 'Terbaik', emoji: '🏆', example: 'This is the best story.' }
        ],
        questions: [
          {
            type: 'fill-blank',
            prompt: 'Bandingkan gajah dan kucing!',
            emoji: '🐘',
            sentence: 'An elephant is ___ than a cat.',
            audioText: 'An elephant is bigger than a cat.',
            choices: ['bigger', 'big', 'biggest', 'small'],
            answer: 'bigger',
            hint: 'Ada kata "than" (daripada), gunakan akhiran -er.',
            explanation: 'Bigger than = lebih besar daripada.'
          },
          {
            type: 'fill-blank',
            prompt: 'Jerapah adalah hewan darat PALING tinggi.',
            emoji: '🦒',
            sentence: 'The giraffe is ___ land animal in the world.',
            audioText: 'The giraffe is the tallest land animal in the world.',
            choices: ['the tallest', 'taller', 'tall', 'more tall'],
            answer: 'the tallest',
            hint: 'Paling tinggi = the + tall + est.',
            explanation: 'The tallest = paling tinggi.'
          },
          {
            type: 'fill-blank',
            prompt: 'Untuk kata sifat panjang (expensive), gunakan "more"!',
            emoji: '🚗',
            sentence: 'A car is ___ than a bicycle.',
            audioText: 'A car is more expensive than a bicycle.',
            choices: ['more expensive', 'expensiver', 'most expensive', 'expensive'],
            answer: 'more expensive',
            hint: 'Lebih mahal = more expensive.',
            explanation: 'More expensive than = lebih mahal daripada.'
          },
          {
            type: 'word-scramble',
            prompt: 'Susun kalimat perbandingan: "Kereta lebih cepat daripada bus."',
            emoji: '🚆',
            target: ['A', 'train', 'is', 'faster', 'than', 'a', 'bus'],
            audioText: 'A train is faster than a bus.',
            hint: 'Mulai dari "A train is faster..."',
            explanation: 'A train is faster than a bus.'
          },
          {
            type: 'match-pair',
            prompt: 'Pasangkan kata perbandingan dengan artinya!',
            pairs: [
              { left: 'Slower', leftAudio: 'Slower', right: '🐢 Lebih lambat' },
              { left: 'Taller', leftAudio: 'Taller', right: '🦒 Lebih tinggi' },
              { left: 'The best', leftAudio: 'The best', right: '🏆 Terbaik' }
            ],
            hint: 'Slower = lebih lambat, Taller = lebih tinggi, The best = terbaik.',
            explanation: 'Benar semua!'
          },
          {
            type: 'fill-blank',
            prompt: 'Bandingkan kura-kura dan kelinci!',
            emoji: '🐢',
            sentence: 'A turtle is ___ than a rabbit.',
            audioText: 'A turtle is slower than a rabbit.',
            choices: ['slower', 'faster', 'slowest', 'slow'],
            answer: 'slower',
            hint: 'Lebih lambat = slower.',
            explanation: 'Slower than = lebih lambat daripada.'
          },
          {
            type: 'fill-blank',
            prompt: 'Bentuk paling baik (superlative) dari "good" adalah...',
            emoji: '🏆',
            sentence: 'Rina got 100. Her score is ___ in the class.',
            audioText: 'Her score is the best in the class.',
            choices: ['the best', 'better', 'the goodest', 'more good'],
            answer: 'the best',
            hint: 'Good → better → the best.',
            explanation: 'The best = terbaik.'
          }
        ]
      },
      {
        id: 'k5-p3',
        number: 3,
        title: 'Permission & Short Messages',
        enTitle: 'Asking Permission & Announcements',
        icon: '📢',
        vocab: [
          { en: 'May I...?', id: 'Bolehkah saya...?', emoji: '🙋', example: 'May I go to the restroom?' },
          { en: 'Sure / Of course', id: 'Tentu saja', emoji: '👍', example: 'Sure, please go ahead.' },
          { en: 'Announcement', id: 'Pengumuman', emoji: '📢', example: 'Read the school announcement.' },
          { en: 'Message', id: 'Pesan singkat', emoji: '✉️', example: 'Mom left a short message.' },
          { en: 'Don\'t forget', id: 'Jangan lupa', emoji: '📌', example: 'Don\'t forget to bring your hat.' }
        ],
        questions: [
          {
            type: 'dialog-chat',
            prompt: 'Asking Permission: Kamu ingin izin ke toilet saat pelajaran.',
            dialogue: [
              { speaker: 'Kamu', avatar: '🧭', text: '___' },
              { speaker: 'Guru', avatar: '👩‍🏫', text: 'Yes, you may. Please come back soon.' }
            ],
            audioText: 'Yes, you may. Please come back soon.',
            choices: [
              'Excuse me, Teacher. May I go to the restroom?',
              'I went to the zoo yesterday.',
              'The giraffe is taller than a cat.',
              'Once upon a time there was a lion.'
            ],
            answer: 'Excuse me, Teacher. May I go to the restroom?',
            hint: 'Untuk meminta izin dengan sopan, gunakan "May I...?"',
            explanation: 'May I go to the restroom? = Bolehkah saya ke toilet?'
          },
          {
            type: 'dialog-chat',
            prompt: 'Temanmu minta izin meminjam penghapusmu.',
            dialogue: [
              { speaker: 'Dina', avatar: '👧', text: 'Can I borrow your eraser, please?' },
              { speaker: 'Kamu', avatar: '🧭', text: '___' }
            ],
            audioText: 'Can I borrow your eraser, please?',
            choices: [
              'Sure, here you are!',
              'Turn left at the corner.',
              'It is half past seven.',
              'I ate noodles last night.'
            ],
            answer: 'Sure, here you are!',
            hint: 'Jawab dengan ramah saat memberi izin.',
            explanation: 'Sure, here you are! = Tentu, ini dia!'
          },
          {
            type: 'mini-reading',
            prompt: 'Bacalah Pengumuman Sekolah (Announcement) berikut!',
            passageTitle: '📢 School Announcement',
            passage: 'Attention, all fifth-grade students! Tomorrow is Green School Day. Please wear your sports uniform and bring a small plant from home. The activity starts at 07.30 AM in the school yard.',
            audioText: 'Attention, all fifth-grade students! Tomorrow is Green School Day. Please wear your sports uniform and bring a small plant from home.',
            question: 'What should the students bring from home?',
            choices: ['A small plant', 'A musical instrument', 'A storybook', 'A bicycle'],
            answer: 'A small plant',
            hint: 'Baca kalimat ketiga pada pengumuman.',
            explanation: 'Siswa diminta membawa tanaman kecil (a small plant).'
          },
          {
            type: 'mini-reading',
            prompt: 'Bacalah Pesan Singkat (Short Message) dari Ibu!',
            passageTitle: '✉️ Short Message from Mom',
            passage: 'Dear Raka, Mom is going to the market. Lunch is on the dining table. Don\'t forget to wash your hands before eating and finish your homework. Love, Mom.',
            audioText: 'Dear Raka, Mom is going to the market. Lunch is on the dining table. Don\'t forget to wash your hands before eating.',
            question: 'Where did Mom put Raka\'s lunch?',
            choices: ['On the dining table', 'In the bedroom', 'At the market', 'Inside the school bag'],
            answer: 'On the dining table',
            hint: 'Lihat kalimat kedua pada pesan singkat.',
            explanation: 'Makan siang ada di atas meja makan (on the dining table).'
          },
          {
            type: 'word-scramble',
            prompt: 'Buat pesan singkat: "Jangan lupa membawa bukumu."',
            emoji: '📌',
            target: ['Don\'t', 'forget', 'to', 'bring', 'your', 'book'],
            audioText: 'Don\'t forget to bring your book.',
            hint: 'Mulai dengan "Don\'t forget..."',
            explanation: 'Don\'t forget to bring your book.'
          },
          {
            type: 'fill-blank',
            prompt: 'Lengkapi ungkapan meminta izin meminjam pensil!',
            emoji: '✏️',
            sentence: '___ I borrow your ruler for a moment?',
            audioText: 'May I borrow your ruler for a moment?',
            choices: ['May', 'Was', 'Did', 'Are'],
            answer: 'May',
            hint: 'Kata bantu sopan untuk izin = May.',
            explanation: 'May I borrow...? = Bolehkah saya meminjam...?'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // KELAS 6 — MIXED SKILLS & GRAMMAR (PULAU MAHKOTA · 20 SOAL)
  // =========================================================================
  {
    id: 'mahkota',
    grade: 6,
    phase: 'Mixed Skills & Grammar',
    name: 'Pulau Mahkota',
    icon: '👑',
    badgeName: 'Mahkota Master',
    badgeIcon: '🏆',
    modeLabel: 'Ekspedisi Master',
    allowTimer: true,
    timerSeconds: 85,
    theme: {
      accent: '#f43f5e',
      accentDark: '#e11d48',
      bg: '#fff1f2',
      soft: '#ffe4e6',
      border: '#fecdd3'
    },
    description: 'Tantangan puncak Kelas 6: Mixed Tenses, Procedure Text, Grammar Dasar, dan Functional Dialogues!',
    posts: [
      {
        id: 'k6-p1',
        number: 1,
        title: 'Mixed Tenses & Grammar',
        enTitle: 'Present, Continuous, Past & Future',
        icon: '⚡',
        vocab: [
          { en: 'Every day', id: 'Setiap hari (Simple Present)', emoji: '🔁', example: 'She studies every day.' },
          { en: 'Right now', id: 'Sekarang (Present Continuous)', emoji: '⏱️', example: 'He is reading right now.' },
          { en: 'Yesterday', id: 'Kemarin (Simple Past)', emoji: '⏮️', example: 'We went there yesterday.' },
          { en: 'Tomorrow', id: 'Besok (Simple Future)', emoji: '🚀', example: 'I will visit Bali tomorrow.' },
          { en: 'Going to', id: 'Akan (Rencana)', emoji: '🗺️', example: 'We are going to camp.' }
        ],
        questions: [
          {
            type: 'fill-blank',
            prompt: 'Tentukan Tense! Ada kata "every morning" (kebiasaan → Simple Present).',
            emoji: '🔁',
            sentence: 'Andi ___ to school by bicycle every morning.',
            audioText: 'Andi goes to school by bicycle every morning.',
            choices: ['goes', 'went', 'is going', 'will go'],
            answer: 'goes',
            hint: 'Kebiasaan rutin + subjek tunggal (Andi) → Verb 1 + -es (goes).',
            explanation: 'Simple Present: Andi goes to school every morning.'
          },
          {
            type: 'fill-blank',
            prompt: 'Tentukan Tense! Ada kata "right now" (sedang berlangsung → Continuous).',
            emoji: '⏱️',
            sentence: 'Listen! The students ___ the national anthem right now.',
            audioText: 'Listen! The students are singing the national anthem right now.',
            choices: ['are singing', 'sang', 'sing', 'will sing'],
            answer: 'are singing',
            hint: 'Subjek jamak (students) + right now → are + V-ing.',
            explanation: 'Present Continuous: are singing.'
          },
          {
            type: 'fill-blank',
            prompt: 'Tentukan Tense! Ada kata "last week" (lampau → Simple Past).',
            emoji: '⏮️',
            sentence: 'Our class ___ the science museum last week.',
            audioText: 'Our class visited the science museum last week.',
            choices: ['visited', 'visits', 'is visiting', 'will visit'],
            answer: 'visited',
            hint: 'Last week = waktu lampau → Verb 2 (visited).',
            explanation: 'Simple Past: visited.'
          },
          {
            type: 'fill-blank',
            prompt: 'Tentukan Tense! Ada kata "tomorrow" (masa depan → Simple Future).',
            emoji: '🚀',
            sentence: 'My family ___ Yogyakarta tomorrow morning.',
            audioText: 'My family will visit Yogyakarta tomorrow morning.',
            choices: ['will visit', 'visited', 'visiting', 'visits'],
            answer: 'will visit',
            hint: 'Tomorrow = masa depan → will + Verb 1.',
            explanation: 'Simple Future: will visit.'
          },
          {
            type: 'fill-blank',
            prompt: 'Grammar Dasar: Lengkapi pola "be + going to"!',
            emoji: '🏕️',
            sentence: 'We ___ going to join the scout camp next month.',
            audioText: 'We are going to join the scout camp next month.',
            choices: ['are', 'is', 'am', 'was'],
            answer: 'are',
            hint: 'Subjek "We" berpasangan dengan "are".',
            explanation: 'We are going to join = Kami akan mengikuti.'
          },
          {
            type: 'match-pair',
            prompt: 'Pasangkan penanda waktu dengan jenis Tense-nya!',
            pairs: [
              { left: 'Every day', leftAudio: 'Every day', right: '🔁 Simple Present' },
              { left: 'Yesterday', leftAudio: 'Yesterday', right: '⏮️ Simple Past' },
              { left: 'Tomorrow', leftAudio: 'Tomorrow', right: '🚀 Simple Future' }
            ],
            hint: 'Every day (rutin), Yesterday (lampau), Tomorrow (masa depan).',
            explanation: 'Tepat sekali! Kamu menguasai penanda waktu tense.'
          },
          {
            type: 'word-scramble',
            prompt: 'Susun kalimat Future Tense: "Saya akan belajar keras untuk ujian."',
            emoji: '📚',
            target: ['I', 'will', 'study', 'hard', 'for', 'the', 'exam'],
            audioText: 'I will study hard for the exam.',
            hint: 'Mulai dengan "I will study..."',
            explanation: 'I will study hard for the exam.'
          }
        ]
      },
      {
        id: 'k6-p2',
        number: 2,
        title: 'Procedure Text',
        enTitle: 'Steps & Sequence Connectors',
        icon: '📋',
        vocab: [
          { en: 'First', id: 'Pertama', emoji: '1️⃣', example: 'First, boil the water.' },
          { en: 'Next', id: 'Berikutnya', emoji: '2️⃣', example: 'Next, put a tea bag in the cup.' },
          { en: 'Then', id: 'Kemudian', emoji: '3️⃣', example: 'Then, add some sugar.' },
          { en: 'Finally', id: 'Akhirnya', emoji: '4️⃣', example: 'Finally, stir well and serve.' },
          { en: 'Stir', id: 'Aduk', emoji: '🥄', example: 'Stir the tea gently.' },
          { en: 'Pour', id: 'Tuang', emoji: '🫖', example: 'Pour hot water into the cup.' }
        ],
        questions: [
          {
            type: 'step-order',
            prompt: 'Susun langkah Procedure Text: "How to Make a Cup of Sweet Tea" 🍵',
            emoji: '🍵',
            steps: [
              'First, put a tea bag into a cup.',
              'Next, pour hot water into the cup.',
              'Then, add two spoons of sugar.',
              'Finally, stir well and serve the tea.'
            ],
            audioText: 'First, put a tea bag into a cup. Next, pour hot water. Then, add sugar. Finally, stir well and serve.',
            hint: 'Perhatikan kata urutannya: First → Next → Then → Finally.',
            explanation: 'Urutan Procedure Text: First → Next → Then → Finally.'
          },
          {
            type: 'step-order',
            prompt: 'Susun langkah Procedure Text: "How to Wash Your Hands Properly" 🧼',
            emoji: '🧼',
            steps: [
              'First, wet your hands with clean water.',
              'Next, apply soap and rub for 20 seconds.',
              'Then, rinse your hands with water.',
              'Finally, dry your hands with a clean towel.'
            ],
            audioText: 'First, wet your hands. Next, apply soap and rub. Then, rinse with water. Finally, dry with a towel.',
            hint: 'Basahi tangan → pakai sabun → bilas → keringkan dengan handuk.',
            explanation: 'Langkah mencuci tangan yang benar!'
          },
          {
            type: 'fill-blank',
            prompt: 'Pilih kata kerja perintah (imperative verb) untuk mengaduk teh!',
            emoji: '🥄',
            sentence: 'Finally, ___ the tea with a spoon until the sugar dissolves.',
            audioText: 'Finally, stir the tea with a spoon.',
            choices: ['stir', 'cut', 'fry', 'peel'],
            answer: 'stir',
            hint: 'Mengaduk = stir.',
            explanation: 'Stir = mengaduk.'
          },
          {
            type: 'fill-blank',
            prompt: 'Pilih kata kerja perintah untuk menuang air panas!',
            emoji: '🫖',
            sentence: 'Next, ___ the hot water carefully into the glass.',
            audioText: 'Next, pour the hot water carefully into the glass.',
            choices: ['pour', 'slice', 'bake', 'wash'],
            answer: 'pour',
            hint: 'Menuang = pour.',
            explanation: 'Pour = menuang.'
          },
          {
            type: 'mini-reading',
            prompt: 'Bacalah teks prosedur membuat jus jeruk berikut!',
            passageTitle: '🍊 How to Make Orange Juice',
            passage: 'Ingredients: 2 fresh oranges, 1 spoon of honey, cold water, and ice cubes. Steps: First, cut the oranges in half. Next, squeeze the oranges to get the juice. Then, mix the juice with cold water and honey. Finally, add ice cubes and enjoy!',
            audioText: 'First, cut the oranges in half. Next, squeeze the oranges. Then, mix with cold water and honey. Finally, add ice cubes.',
            question: 'What do we do right after cutting the oranges in half?',
            choices: [
              'Squeeze the oranges to get the juice',
              'Add ice cubes immediately',
              'Boil the oranges',
              'Peel a banana'
            ],
            answer: 'Squeeze the oranges to get the juice',
            hint: 'Lihat langkah "Next" setelah "First".',
            explanation: 'Setelah dipotong dua, peras jeruknya (squeeze the oranges).'
          },
          {
            type: 'match-pair',
            prompt: 'Pasangkan kata kerja Procedure Text dengan artinya!',
            pairs: [
              { left: 'Cut', leftAudio: 'Cut', right: '🔪 Potong' },
              { left: 'Pour', leftAudio: 'Pour', right: '🫖 Tuang' },
              { left: 'Stir', leftAudio: 'Stir', right: '🥄 Aduk' }
            ],
            hint: 'Cut (Potong), Pour (Tuang), Stir (Aduk).',
            explanation: 'Keren! Kamu hafal kata kerja teks prosedur.'
          },
          {
            type: 'fill-blank',
            prompt: 'Kata hubung untuk langkah TERAKHIR dalam Procedure Text adalah...',
            emoji: '4️⃣',
            sentence: '___, serve the fried rice on a clean plate.',
            audioText: 'Finally, serve the fried rice on a clean plate.',
            choices: ['Finally', 'First', 'Yesterday', 'Because'],
            answer: 'Finally',
            hint: 'Akhirnya / terakhir = Finally.',
            explanation: 'Finally digunakan untuk menutup langkah terakhir.'
          }
        ]
      },
      {
        id: 'k6-p3',
        number: 3,
        title: 'Functional Dialogues & Boss Quiz',
        enTitle: 'Real-Life Dialogues & Final Boss',
        icon: '💬',
        vocab: [
          { en: 'Congratulations', id: 'Selamat atas prestasi', emoji: '🎉', example: 'Congratulations on winning!' },
          { en: 'How much', id: 'Berapa harganya', emoji: '💰', example: 'How much is this book?' },
          { en: 'Would you like', id: 'Apakah kamu mau', emoji: '☕', example: 'Would you like some tea?' },
          { en: 'You\'re welcome', id: 'Sama-sama', emoji: '😊', example: 'You\'re welcome!' },
          { en: 'I\'m sorry', id: 'Saya minta maaf', emoji: '🙏', example: 'I\'m sorry for being late.' }
        ],
        questions: [
          {
            type: 'dialog-chat',
            prompt: 'Functional Dialogue: Memberi selamat kepada teman yang menang lomba!',
            dialogue: [
              { speaker: 'Rina', avatar: '👧', text: 'Guess what! I won first place in the English speech contest!' },
              { speaker: 'Kamu', avatar: '🧭', text: '___' }
            ],
            audioText: 'Guess what! I won first place in the English speech contest!',
            choices: [
              'Congratulations, Rina! I am so proud of you!',
              'First, pour hot water into the cup.',
              'I wake up at five o\'clock.',
              'It is under the table.'
            ],
            answer: 'Congratulations, Rina! I am so proud of you!',
            hint: 'Ucapkan selamat (Congratulations) atas prestasinya.',
            explanation: 'Congratulations = Selamat!'
          },
          {
            type: 'dialog-chat',
            prompt: 'Functional Dialogue: Menanyakan harga di toko buku.',
            dialogue: [
              { speaker: 'Kamu', avatar: '🧭', text: '___' },
              { speaker: 'Penjual', avatar: '🧑‍💼', text: 'It is twenty-five thousand rupiahs.' }
            ],
            audioText: 'It is twenty-five thousand rupiahs.',
            choices: [
              'Excuse me, how much is this English dictionary?',
              'What time do you sleep?',
              'Who is your best friend?',
              'Where did you go yesterday?'
            ],
            answer: 'Excuse me, how much is this English dictionary?',
            hint: 'Penjual menyebutkan harga, jadi tanyakan dengan "How much...?"',
            explanation: 'How much...? = Berapa harganya?'
          },
          {
            type: 'dialog-chat',
            prompt: 'Functional Dialogue: Menawarkan bantuan dengan sopan.',
            dialogue: [
              { speaker: 'Ibu Guru', avatar: '👩‍🏫', text: 'These boxes of books are quite heavy.' },
              { speaker: 'Kamu', avatar: '🧭', text: '___' }
            ],
            audioText: 'These boxes of books are quite heavy.',
            choices: [
              'Let me help you carry them, Teacher!',
              'I am going to the park tomorrow.',
              'My favorite color is blue.',
              'Goodbye, see you next week!'
            ],
            answer: 'Let me help you carry them, Teacher!',
            hint: 'Tawarkan bantuan menggunakan "Let me help you..."',
            explanation: 'Let me help you = Biar saya bantu.'
          },
          {
            type: 'dialog-chat',
            prompt: 'Functional Dialogue: Meminta maaf karena terlambat.',
            dialogue: [
              { speaker: 'Kamu', avatar: '🧭', text: '___' },
              { speaker: 'Budi', avatar: '👦', text: 'That\'s okay. Let\'s start our group project now.' }
            ],
            audioText: 'That\'s okay. Let\'s start our group project now.',
            choices: [
              'I\'m sorry for being late, Budi.',
              'Congratulations, Budi!',
              'How much is it, Budi?',
              'Stir well and serve, Budi!'
            ],
            answer: 'I\'m sorry for being late, Budi.',
            hint: 'Budi memaafkan ("That\'s okay"), berarti kamu meminta maaf.',
            explanation: 'I\'m sorry for being late = Maaf saya terlambat.'
          },
          {
            type: 'dialog-chat',
            prompt: 'Functional Dialogue: Menanggapi tawaran minuman dengan sopan.',
            dialogue: [
              { speaker: 'Tuan Rumah', avatar: '👩', text: 'Would you like a glass of orange juice?' },
              { speaker: 'Kamu', avatar: '🧭', text: '___' }
            ],
            audioText: 'Would you like a glass of orange juice?',
            choices: [
              'Yes, please. Thank you very much!',
              'Once upon a time, there was a rabbit.',
              'Turn right after the bank.',
              'I visited Grandma yesterday.'
            ],
            answer: 'Yes, please. Thank you very much!',
            hint: 'Terima tawaran dengan sopan: "Yes, please. Thank you!"',
            explanation: 'Yes, please. Thank you very much!'
          },
          {
            type: 'word-scramble',
            prompt: 'BOSS STAGE 👑 Susun kalimat penutup penjelajah sejati!',
            emoji: '🏆',
            target: ['Learning', 'English', 'is', 'fun', 'and', 'exciting'],
            audioText: 'Learning English is fun and exciting!',
            hint: 'Mulai dengan "Learning English is..."',
            explanation: 'Learning English is fun and exciting! Selamat, kamu telah menaklukkan seluruh kurikulum SD Kelas 1–6!'
          }
        ]
      }
    ]
  }
];

// =========================================================================
// PULAU 7 (BONUS KOMBINASI KELAS 1-6) - PULAU JUARA (100 SOAL)
// =========================================================================
(function addCombinedChampionIsland() {
  const byGrade = {};
  window.ISLANDS.forEach((isl) => {
    byGrade[isl.grade] = isl.posts.flatMap((p) => p.questions);
  });

  // Ambil 100 soal unik kombinasi seimbang dari Kelas 1-6 (17+17+17+17+16+16 = 100)
  // Pos 1 (20): Fase A (10 K1 + 10 K2)
  const pos1Questions = [...byGrade[1].slice(0, 10), ...byGrade[2].slice(0, 10)];

  // Pos 2 (20): Fase B (10 K3 + 10 K4)
  const pos2Questions = [...byGrade[3].slice(0, 10), ...byGrade[4].slice(0, 10)];

  // Pos 3 (20): Fase C (10 K5 + 10 K6)
  const pos3Questions = [...byGrade[5].slice(0, 10), ...byGrade[6].slice(0, 10)];

  // Pos 4 (20): Kombinasi Kelas 1-6 Ronde 1 (4 K1 + 4 K2 + 3 K3 + 3 K4 + 3 K5 + 3 K6)
  const pos4Questions = [
    ...byGrade[1].slice(10, 14),
    ...byGrade[2].slice(10, 14),
    ...byGrade[3].slice(10, 13),
    ...byGrade[4].slice(10, 13),
    ...byGrade[5].slice(10, 13),
    ...byGrade[6].slice(10, 13)
  ];

  // Pos 5 (20): Grand Final Kelas 1-6 Ronde 2 (3 K1 + 3 K2 + 4 K3 + 4 K4 + 3 K5 + 3 K6)
  const pos5Questions = [
    ...byGrade[1].slice(14, 17),
    ...byGrade[2].slice(14, 17),
    ...byGrade[3].slice(13, 17),
    ...byGrade[4].slice(13, 17),
    ...byGrade[5].slice(13, 16),
    ...byGrade[6].slice(13, 16)
  ];

  window.ISLANDS.push({
    id: 'juara',
    grade: '1-6',
    phase: 'Semua Fase',
    name: 'Pulau Juara',
    icon: '🏆',
    badgeName: 'Piala Juara 100',
    badgeIcon: '🥇',
    modeLabel: 'Maraton 100 Soal · Timer Opsional',
    allowTimer: true,
    timerSeconds: 240,
    theme: {
      accent: '#eab308',
      accentDark: '#ca8a04',
      bg: '#fefce8',
      soft: '#fef9c3',
      border: '#fde047'
    },
    description: 'Tantangan spesial 100 soal kombinasi dari seluruh kurikulum Kelas 1 sampai Kelas 6 SD!',
    posts: [
      {
        id: 'juara-p1',
        number: 1,
        title: 'Maraton Kelas 1–2',
        enTitle: 'Foundational & Basic Mix',
        icon: '☀️',
        vocab: [
          { en: 'Champion', id: 'Juara', emoji: '🏆', example: 'You are an English champion!' },
          { en: 'Adventure', id: 'Petualangan', emoji: '🧭', example: 'Enjoy the island adventure!' }
        ],
        questions: pos1Questions
      },
      {
        id: 'juara-p2',
        number: 2,
        title: 'Maraton Kelas 3–4',
        enTitle: 'Communication & Descriptive Mix',
        icon: '🐠',
        vocab: [
          { en: 'Challenge', id: 'Tantangan', emoji: '🎯', example: 'Are you ready for the challenge?' },
          { en: 'Practice', id: 'Berlatih', emoji: '✍️', example: 'Practice makes perfect!' }
        ],
        questions: pos2Questions
      },
      {
        id: 'juara-p3',
        number: 3,
        title: 'Maraton Kelas 5–6',
        enTitle: 'Narrative, Grammar & Procedure Mix',
        icon: '👑',
        vocab: [
          { en: 'Excellent', id: 'Luar biasa', emoji: '🌟', example: 'Your score is excellent!' },
          { en: 'Confident', id: 'Percaya diri', emoji: '💪', example: 'Speak English with confidence.' }
        ],
        questions: pos3Questions
      },
      {
        id: 'juara-p4',
        number: 4,
        title: 'Kombinasi 1–6 (Ronde 1)',
        enTitle: 'All-Grades Mix I',
        icon: '🎲',
        vocab: [
          { en: 'Journey', id: 'Perjalanan', emoji: '⛵', example: 'What a fun learning journey!' }
        ],
        questions: pos4Questions
      },
      {
        id: 'juara-p5',
        number: 5,
        title: 'Grand Final 1–6 (Ronde 2)',
        enTitle: 'All-Grades Grand Boss',
        icon: '🥇',
        vocab: [
          { en: 'Victory', id: 'Kemenangan', emoji: '🎉', example: 'Congratulations on your victory!' }
        ],
        questions: pos5Questions
      }
    ]
  });
})();
