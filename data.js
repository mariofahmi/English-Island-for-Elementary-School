// English Island Adventure (SD Kelas 1-6)
// Kurikulum 6 Pulau x 3 Pos = 18 Pos (54 Bintang)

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
  // KELAS 1 (FASE A) - PULAU MENTARI
  // =========================================================================
  {
    id: 'mentari',
    grade: 1,
    phase: 'Fase A',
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
    description: 'Belajar kosakata dasar sehari-hari dengan gambar dan suara!',
    posts: [
      {
        id: 'k1-p1',
        number: 1,
        title: 'Keluarga',
        enTitle: 'Family',
        icon: '👨‍👩‍👧‍👦',
        vocab: [
          { en: 'Mother', id: 'Ibu', emoji: '👩', example: 'This is my mother.' },
          { en: 'Father', id: 'Ayah', emoji: '👨', example: 'This is my father.' },
          { en: 'Sister', id: 'Saudara perempuan', emoji: '👧', example: 'I have a sister.' },
          { en: 'Brother', id: 'Saudara laki-laki', emoji: '👦', example: 'He is my brother.' },
          { en: 'Baby', id: 'Bayi', emoji: '👶', example: 'The baby is cute.' }
        ],
        questions: [
          {
            type: 'listen-tap',
            prompt: 'Dengarkan suaranya, lalu pilih gambar yang tepat!',
            audioText: 'Mother',
            displayWord: 'Mother',
            options: [
              { label: 'Ibu', emoji: '👩', correct: true },
              { label: 'Ayah', emoji: '👨', correct: false },
              { label: 'Bayi', emoji: '👶', correct: false },
              { label: 'Kakek', emoji: '👴', correct: false }
            ],
            hint: 'Mother artinya Ibu.',
            explanation: 'Mother = Ibu.'
          },
          {
            type: 'listen-tap',
            prompt: 'Dengarkan dan pilih gambar yang sesuai!',
            audioText: 'Father',
            displayWord: 'Father',
            options: [
              { label: 'Nenek', emoji: '👵', correct: false },
              { label: 'Ayah', emoji: '👨', correct: true },
              { label: 'Kakak Perempuan', emoji: '👧', correct: false },
              { label: 'Bayi', emoji: '👶', correct: false }
            ],
            hint: 'Father artinya Ayah.',
            explanation: 'Father = Ayah.'
          },
          {
            type: 'match-pair',
            prompt: 'Pasangkan kata bahasa Inggris dengan artinya!',
            pairs: [
              { left: 'Mother', leftAudio: 'Mother', right: '👩 Ibu' },
              { left: 'Father', leftAudio: 'Father', right: '👨 Ayah' },
              { left: 'Baby', leftAudio: 'Baby', right: '👶 Bayi' }
            ],
            hint: 'Ketuk kata bahasa Inggris dulu, lalu ketuk pasangan gambarnya.',
            explanation: 'Hebat! Mother (Ibu), Father (Ayah), Baby (Bayi).'
          },
          {
            type: 'spell-fill',
            prompt: 'Lengkapi huruf yang hilang untuk kata "Bayi"!',
            emoji: '👶',
            meaning: 'Bayi',
            word: 'BABY',
            masked: ['B', '_', 'B', 'Y'],
            missingIndex: 1,
            answer: 'A',
            choices: ['A', 'E', 'I', 'O'],
            audioText: 'Baby',
            hint: 'Huruf setelah B adalah A.',
            explanation: 'B-A-B-Y = Baby (Bayi).'
          },
          {
            type: 'listen-tap',
            prompt: 'Siapa yang disebut "Sister"?',
            audioText: 'Sister',
            displayWord: 'Sister',
            options: [
              { label: 'Saudara laki-laki', emoji: '👦', correct: false },
              { label: 'Saudara perempuan', emoji: '👧', correct: true },
              { label: 'Ayah', emoji: '👨', correct: false },
              { label: 'Ibu', emoji: '👩', correct: false }
            ],
            hint: 'Sister adalah saudara perempuan.',
            explanation: 'Sister = Saudara perempuan.'
          },
          {
            type: 'listen-tap',
            prompt: 'Pilih gambar yang disebut "Brother"!',
            audioText: 'Brother',
            displayWord: 'Brother',
            options: [
              { label: 'Saudara laki-laki', emoji: '👦', correct: true },
              { label: 'Saudara perempuan', emoji: '👧', correct: false },
              { label: 'Ibu', emoji: '👩', correct: false },
              { label: 'Bayi', emoji: '👶', correct: false }
            ],
            hint: 'Brother adalah saudara laki-laki.',
            explanation: 'Brother = Saudara laki-laki.'
          },
          {
            type: 'spell-fill',
            prompt: 'Lengkapi huruf yang hilang untuk panggilan "Ibu"!',
            emoji: '👩',
            meaning: 'Ibu',
            word: 'MOM',
            masked: ['M', '_', 'M'],
            missingIndex: 1,
            answer: 'O',
            choices: ['O', 'A', 'I', 'U'],
            audioText: 'Mom',
            hint: 'M - O - M.',
            explanation: 'M-O-M = Mom (Ibu).'
          }
        ]
      },
      {
        id: 'k1-p2',
        number: 2,
        title: 'Alat Sekolah',
        enTitle: 'School Supplies',
        icon: '🎒',
        vocab: [
          { en: 'Book', id: 'Buku', emoji: '📘', example: 'Open your book.' },
          { en: 'Pencil', id: 'Pensil', emoji: '✏️', example: 'This is a pencil.' },
          { en: 'Bag', id: 'Tas', emoji: '🎒', example: 'My bag is blue.' },
          { en: 'Ruler', id: 'Penggaris', emoji: '📏', example: 'I have a ruler.' },
          { en: 'Eraser', id: 'Penghapus', emoji: '🧽', example: 'Use an eraser.' }
        ],
        questions: [
          {
            type: 'listen-tap',
            prompt: 'Dengarkan dan pilih alat sekolah yang benar!',
            audioText: 'Book',
            displayWord: 'Book',
            options: [
              { label: 'Buku', emoji: '📘', correct: true },
              { label: 'Pensil', emoji: '✏️', correct: false },
              { label: 'Tas', emoji: '🎒', correct: false },
              { label: 'Penggaris', emoji: '📏', correct: false }
            ],
            hint: 'Book digunakan untuk membaca.',
            explanation: 'Book = Buku.'
          },
          {
            type: 'listen-tap',
            prompt: 'Pilih gambar yang sesuai dengan suara!',
            audioText: 'Pencil',
            displayWord: 'Pencil',
            options: [
              { label: 'Tas', emoji: '🎒', correct: false },
              { label: 'Penggaris', emoji: '📏', correct: false },
              { label: 'Pensil', emoji: '✏️', correct: true },
              { label: 'Buku', emoji: '📘', correct: false }
            ],
            hint: 'Pencil dipakai untuk menulis dan menggambar.',
            explanation: 'Pencil = Pensil.'
          },
          {
            type: 'match-pair',
            prompt: 'Pasangkan nama alat sekolah dengan gambarnya!',
            pairs: [
              { left: 'Bag', leftAudio: 'Bag', right: '🎒 Tas' },
              { left: 'Book', leftAudio: 'Book', right: '📘 Buku' },
              { left: 'Ruler', leftAudio: 'Ruler', right: '📏 Penggaris' }
            ],
            hint: 'Klik tombol suara jika ingin mendengar pelafalannya.',
            explanation: 'Bag (Tas), Book (Buku), Ruler (Penggaris).'
          },
          {
            type: 'spell-fill',
            prompt: 'Lengkapi huruf yang hilang untuk kata "Tas"!',
            emoji: '🎒',
            meaning: 'Tas',
            word: 'BAG',
            masked: ['B', '_', 'G'],
            missingIndex: 1,
            answer: 'A',
            choices: ['A', 'O', 'U', 'E'],
            audioText: 'Bag',
            hint: 'B - A - G.',
            explanation: 'B-A-G = Bag (Tas).'
          },
          {
            type: 'spell-fill',
            prompt: 'Lengkapi huruf yang hilang untuk kata "Buku"!',
            emoji: '📘',
            meaning: 'Buku',
            word: 'BOOK',
            masked: ['B', 'O', '_', 'K'],
            missingIndex: 2,
            answer: 'O',
            choices: ['O', 'A', 'I', 'U'],
            audioText: 'Book',
            hint: 'Ada dua huruf O di kata Book.',
            explanation: 'B-O-O-K = Book (Buku).'
          },
          {
            type: 'listen-tap',
            prompt: 'Manakah alat sekolah yang disebut "Eraser"?',
            audioText: 'Eraser',
            displayWord: 'Eraser',
            options: [
              { label: 'Penghapus', emoji: '🧽', correct: true },
              { label: 'Pensil', emoji: '✏️', correct: false },
              { label: 'Tas', emoji: '🎒', correct: false },
              { label: 'Buku', emoji: '📘', correct: false }
            ],
            hint: 'Eraser dipakai untuk menghapus tulisan pensil.',
            explanation: 'Eraser = Penghapus.'
          },
          {
            type: 'listen-tap',
            prompt: 'Dengarkan dan pilih gambar "Ruler"!',
            audioText: 'Ruler',
            displayWord: 'Ruler',
            options: [
              { label: 'Buku', emoji: '📘', correct: false },
              { label: 'Penggaris', emoji: '📏', correct: true },
              { label: 'Tas', emoji: '🎒', correct: false },
              { label: 'Penghapus', emoji: '🧽', correct: false }
            ],
            hint: 'Ruler digunakan untuk membuat garis lurus.',
            explanation: 'Ruler = Penggaris.'
          }
        ]
      },
      {
        id: 'k1-p3',
        number: 3,
        title: 'Bagian Tubuh',
        enTitle: 'Body Parts',
        icon: '🖐️',
        vocab: [
          { en: 'Eye', id: 'Mata', emoji: '👁️', example: 'I have two eyes.' },
          { en: 'Nose', id: 'Hidung', emoji: '👃', example: 'Touch your nose.' },
          { en: 'Ear', id: 'Telinga', emoji: '👂', example: 'I listen with my ears.' },
          { en: 'Hand', id: 'Tangan', emoji: '✋', example: 'Raise your hand.' },
          { en: 'Mouth', id: 'Mulut', emoji: '👄', example: 'Open your mouth.' }
        ],
        questions: [
          {
            type: 'listen-tap',
            prompt: 'Dengarkan dan pilih bagian tubuh yang tepat!',
            audioText: 'Eye',
            displayWord: 'Eye',
            options: [
              { label: 'Mata', emoji: '👁️', correct: true },
              { label: 'Hidung', emoji: '👃', correct: false },
              { label: 'Telinga', emoji: '👂', correct: false },
              { label: 'Tangan', emoji: '✋', correct: false }
            ],
            hint: 'Eye digunakan untuk melihat.',
            explanation: 'Eye = Mata.'
          },
          {
            type: 'listen-tap',
            prompt: 'Manakah yang disebut "Hand"?',
            audioText: 'Hand',
            displayWord: 'Hand',
            options: [
              { label: 'Mulut', emoji: '👄', correct: false },
              { label: 'Telinga', emoji: '👂', correct: false },
              { label: 'Tangan', emoji: '✋', correct: true },
              { label: 'Hidung', emoji: '👃', correct: false }
            ],
            hint: 'Hand artinya Tangan.',
            explanation: 'Hand = Tangan.'
          },
          {
            type: 'match-pair',
            prompt: 'Cocokkan bagian tubuh berikut!',
            pairs: [
              { left: 'Nose', leftAudio: 'Nose', right: '👃 Hidung' },
              { left: 'Ear', leftAudio: 'Ear', right: '👂 Telinga' },
              { left: 'Mouth', leftAudio: 'Mouth', right: '👄 Mulut' }
            ],
            hint: 'Nose = Hidung, Ear = Telinga, Mouth = Mulut.',
            explanation: 'Keren! Kamu sudah hafal bagian tubuh.'
          },
          {
            type: 'spell-fill',
            prompt: 'Lengkapi huruf untuk kata "Telinga"!',
            emoji: '👂',
            meaning: 'Telinga',
            word: 'EAR',
            masked: ['E', '_', 'R'],
            missingIndex: 1,
            answer: 'A',
            choices: ['A', 'O', 'U', 'I'],
            audioText: 'Ear',
            hint: 'E - A - R.',
            explanation: 'E-A-R = Ear (Telinga).'
          },
          {
            type: 'spell-fill',
            prompt: 'Lengkapi huruf untuk kata "Hidung"!',
            emoji: '👃',
            meaning: 'Hidung',
            word: 'NOSE',
            masked: ['N', '_', 'S', 'E'],
            missingIndex: 1,
            answer: 'O',
            choices: ['O', 'A', 'E', 'U'],
            audioText: 'Nose',
            hint: 'N - O - S - E.',
            explanation: 'N-O-S-E = Nose (Hidung).'
          },
          {
            type: 'listen-tap',
            prompt: 'Pilih bagian tubuh yang disebut "Mouth"!',
            audioText: 'Mouth',
            displayWord: 'Mouth',
            options: [
              { label: 'Mata', emoji: '👁️', correct: false },
              { label: 'Hidung', emoji: '👃', correct: false },
              { label: 'Mulut', emoji: '👄', correct: true },
              { label: 'Tangan', emoji: '✋', correct: false }
            ],
            hint: 'Mouth digunakan untuk makan dan berbicara.',
            explanation: 'Mouth = Mulut.'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // KELAS 2 (FASE A) - PULAU PELANGI
  // =========================================================================
  {
    id: 'pelangi',
    grade: 2,
    phase: 'Fase A',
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
    description: 'Kenali warna, angka, hewan, buah, dan ungkapan perasaan!',
    posts: [
      {
        id: 'k2-p1',
        number: 1,
        title: 'Warna & Angka',
        enTitle: 'Colors & Numbers',
        icon: '🎨',
        vocab: [
          { en: 'Red', id: 'Merah', emoji: '🔴', example: 'The apple is red.' },
          { en: 'Blue', id: 'Biru', emoji: '🔵', example: 'The sky is blue.' },
          { en: 'Yellow', id: 'Kuning', emoji: '🟡', example: 'The sun is yellow.' },
          { en: 'Seven', id: 'Tujuh (7)', emoji: '7️⃣', example: 'I am seven years old.' },
          { en: 'Twelve', id: 'Dua belas (12)', emoji: '🔢', example: 'There are twelve stars.' }
        ],
        questions: [
          {
            type: 'listen-tap',
            prompt: 'Pilih warna yang sesuai dengan suara!',
            audioText: 'Yellow',
            displayWord: 'Yellow',
            options: [
              { label: 'Merah', emoji: '🔴', correct: false },
              { label: 'Kuning', emoji: '🟡', correct: true },
              { label: 'Biru', emoji: '🔵', correct: false },
              { label: 'Hijau', emoji: '🟢', correct: false }
            ],
            hint: 'Yellow adalah warna matahari dan pisang.',
            explanation: 'Yellow = Kuning.'
          },
          {
            type: 'listen-tap',
            prompt: 'Angka berapakah "Twelve"?',
            audioText: 'Twelve',
            displayWord: 'Twelve',
            options: [
              { label: '10', emoji: '🔟', correct: false },
              { label: '11', emoji: '1️⃣1️⃣', correct: false },
              { label: '12', emoji: '1️⃣2️⃣', correct: true },
              { label: '20', emoji: '2️⃣0️⃣', correct: false }
            ],
            hint: 'Setelah eleven (11) adalah twelve.',
            explanation: 'Twelve = 12 (Dua belas).'
          },
          {
            type: 'match-pair',
            prompt: 'Pasangkan warna dengan bahasa Inggrisnya!',
            pairs: [
              { left: 'Red', leftAudio: 'Red', right: '🔴 Merah' },
              { left: 'Blue', leftAudio: 'Blue', right: '🔵 Biru' },
              { left: 'Green', leftAudio: 'Green', right: '🟢 Hijau' }
            ],
            hint: 'Red = Merah, Blue = Biru, Green = Hijau.',
            explanation: 'Bagus sekali!'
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
            choices: ['U', 'A', 'I', 'O'],
            audioText: 'Blue',
            hint: 'B - L - U - E.',
            explanation: 'B-L-U-E = Blue (Biru).'
          },
          {
            type: 'fill-blank',
            prompt: 'Pilih angka yang tepat untuk melengkapi kalimat!',
            emoji: '⭐',
            sentence: 'Five plus two is ___.',
            audioText: 'Five plus two is seven.',
            choices: ['six', 'seven', 'eight', 'nine'],
            answer: 'seven',
            hint: '5 + 2 = 7. Bahasa Inggris 7 adalah...',
            explanation: '5 + 2 = 7 (seven).'
          },
          {
            type: 'listen-tap',
            prompt: 'Pilih warna yang disebut "Green"!',
            audioText: 'Green',
            displayWord: 'Green',
            options: [
              { label: 'Hijau', emoji: '🟢', correct: true },
              { label: 'Merah', emoji: '🔴', correct: false },
              { label: 'Kuning', emoji: '🟡', correct: false },
              { label: 'Biru', emoji: '🔵', correct: false }
            ],
            hint: 'Green adalah warna daun dan rumput.',
            explanation: 'Green = Hijau.'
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
          }
        ]
      },
      {
        id: 'k2-p2',
        number: 2,
        title: 'Hewan & Buah',
        enTitle: 'Animals & Fruits',
        icon: '🦁',
        vocab: [
          { en: 'Cat', id: 'Kucing', emoji: '🐱', example: 'The cat is cute.' },
          { en: 'Bird', id: 'Burung', emoji: '🐦', example: 'The bird can fly.' },
          { en: 'Apple', id: 'Apel', emoji: '🍎', example: 'I eat an apple.' },
          { en: 'Banana', id: 'Pisang', emoji: '🍌', example: 'Monkeys like banana.' },
          { en: 'Elephant', id: 'Gajah', emoji: '🐘', example: 'The elephant is big.' }
        ],
        questions: [
          {
            type: 'listen-tap',
            prompt: 'Hewan apakah yang disebutkan?',
            audioText: 'Elephant',
            displayWord: 'Elephant',
            options: [
              { label: 'Kucing', emoji: '🐱', correct: false },
              { label: 'Gajah', emoji: '🐘', correct: true },
              { label: 'Burung', emoji: '🐦', correct: false },
              { label: 'Ikan', emoji: '🐟', correct: false }
            ],
            hint: 'Elephant bertubuh besar dan punya belalai.',
            explanation: 'Elephant = Gajah.'
          },
          {
            type: 'match-pair',
            prompt: 'Pasangkan buah dan hewan berikut!',
            pairs: [
              { left: 'Apple', leftAudio: 'Apple', right: '🍎 Apel' },
              { left: 'Banana', leftAudio: 'Banana', right: '🍌 Pisang' },
              { left: 'Bird', leftAudio: 'Bird', right: '🐦 Burung' }
            ],
            hint: 'Cocokkan satu per satu dengan teliti.',
            explanation: 'Apple (Apel), Banana (Pisang), Bird (Burung).'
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
          },
          {
            type: 'fill-blank',
            prompt: 'Lengkapi kalimat tentang buah ini!',
            emoji: '🍌',
            sentence: 'A ___ is yellow and sweet.',
            audioText: 'A banana is yellow and sweet.',
            choices: ['banana', 'grape', 'cat', 'fish'],
            answer: 'banana',
            hint: 'Buah yang berwarna kuning (yellow) dan manis.',
            explanation: 'Banana (pisang) berwarna kuning dan manis.'
          },
          {
            type: 'listen-tap',
            prompt: 'Pilih buah yang disebutkan!',
            audioText: 'Watermelon',
            displayWord: 'Watermelon',
            options: [
              { label: 'Apel', emoji: '🍎', correct: false },
              { label: 'Jeruk', emoji: '🍊', correct: false },
              { label: 'Semangka', emoji: '🍉', correct: true },
              { label: 'Pisang', emoji: '🍌', correct: false }
            ],
            hint: 'Watermelon buah besar berwarna hijau-merah.',
            explanation: 'Watermelon = Semangka.'
          },
          {
            type: 'listen-tap',
            prompt: 'Hewan manakah yang disebut "Bird"?',
            audioText: 'Bird',
            displayWord: 'Bird',
            options: [
              { label: 'Burung', emoji: '🐦', correct: true },
              { label: 'Gajah', emoji: '🐘', correct: false },
              { label: 'Kucing', emoji: '🐱', correct: false },
              { label: 'Ikan', emoji: '🐟', correct: false }
            ],
            hint: 'Bird punya sayap dan bisa terbang.',
            explanation: 'Bird = Burung.'
          },
          {
            type: 'spell-fill',
            prompt: 'Lengkapi huruf untuk hewan "Anjing"!',
            emoji: '🐶',
            meaning: 'Anjing',
            word: 'DOG',
            masked: ['D', '_', 'G'],
            missingIndex: 1,
            answer: 'O',
            choices: ['O', 'A', 'E', 'U'],
            audioText: 'Dog',
            hint: 'D - O - G.',
            explanation: 'D-O-G = Dog (Anjing).'
          }
        ]
      },
      {
        id: 'k2-p3',
        number: 3,
        title: 'Sapaan & Perasaan',
        enTitle: 'Greetings & Feelings',
        icon: '😊',
        vocab: [
          { en: 'Good morning', id: 'Selamat pagi', emoji: '🌅', example: 'Good morning, Teacher!' },
          { en: 'Thank you', id: 'Terima kasih', emoji: '🙏', example: 'Thank you very much.' },
          { en: 'Happy', id: 'Senang', emoji: '😊', example: 'I am happy today.' },
          { en: 'Sad', id: 'Sedih', emoji: '😢', example: 'Do not be sad.' },
          { en: 'Sleepy', id: 'Mengantuk', emoji: '😴', example: 'I feel sleepy.' }
        ],
        questions: [
          {
            type: 'listen-tap',
            prompt: 'Dengarkan dan pilih ekspresi yang sesuai!',
            audioText: 'Happy',
            displayWord: 'Happy',
            options: [
              { label: 'Senang', emoji: '😊', correct: true },
              { label: 'Sedih', emoji: '😢', correct: false },
              { label: 'Mengantuk', emoji: '😴', correct: false },
              { label: 'Marah', emoji: '😠', correct: false }
            ],
            hint: 'Happy artinya gembira atau senang.',
            explanation: 'Happy = Senang.'
          },
          {
            type: 'fill-blank',
            prompt: 'Apa sapaan di pagi hari?',
            emoji: '🌅',
            sentence: '___, Mom! I am ready for school.',
            audioText: 'Good morning, Mom! I am ready for school.',
            choices: ['Good morning', 'Good night', 'Good bye', 'Thank you'],
            answer: 'Good morning',
            hint: 'Sapaan saat berangkat sekolah pagi.',
            explanation: 'Good morning = Selamat pagi.'
          },
          {
            type: 'match-pair',
            prompt: 'Pasangkan perasaan dengan emojinya!',
            pairs: [
              { left: 'Happy', leftAudio: 'Happy', right: '😊 Senang' },
              { left: 'Sad', leftAudio: 'Sad', right: '😢 Sedih' },
              { left: 'Sleepy', leftAudio: 'Sleepy', right: '😴 Mengantuk' }
            ],
            hint: 'Perhatikan ekspresi wajah pada emoji.',
            explanation: 'Hebat! Semua pasangan benar.'
          },
          {
            type: 'fill-blank',
            prompt: 'Temanmu memberimu pensil. Kamu mengucapkan...',
            emoji: '🎁',
            sentence: '___ for the pencil!',
            audioText: 'Thank you for the pencil!',
            choices: ['Sorry', 'Thank you', 'Good night', 'Hello'],
            answer: 'Thank you',
            hint: 'Ucapan terima kasih dalam bahasa Inggris.',
            explanation: 'Thank you = Terima kasih.'
          },
          {
            type: 'spell-fill',
            prompt: 'Lengkapi huruf untuk kata "Sedih"!',
            emoji: '😢',
            meaning: 'Sedih',
            word: 'SAD',
            masked: ['S', '_', 'D'],
            missingIndex: 1,
            answer: 'A',
            choices: ['A', 'E', 'I', 'O'],
            audioText: 'Sad',
            hint: 'S - A - D.',
            explanation: 'S-A-D = Sad (Sedih).'
          },
          {
            type: 'listen-tap',
            prompt: 'Ekspresi manakah yang disebut "Sleepy"?',
            audioText: 'Sleepy',
            displayWord: 'Sleepy',
            options: [
              { label: 'Senang', emoji: '😊', correct: false },
              { label: 'Mengantuk', emoji: '😴', correct: true },
              { label: 'Sedih', emoji: '😢', correct: false },
              { label: 'Terkejut', emoji: '😮', correct: false }
            ],
            hint: 'Sleepy artinya mengantuk ingin tidur.',
            explanation: 'Sleepy = Mengantuk.'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // KELAS 3 (FASE B) - PULAU KARANG
  // =========================================================================
  {
    id: 'karang',
    grade: 3,
    phase: 'Fase B',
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
    description: 'Mulai menyusun kalimat pendek tentang makanan, rumah, dan hobi!',
    posts: [
      {
        id: 'k3-p1',
        number: 1,
        title: 'Makanan & Minuman',
        enTitle: 'Food & Drinks',
        icon: '🍔',
        vocab: [
          { en: 'Fried rice', id: 'Nasi goreng', emoji: '🍛', example: 'I like fried rice.' },
          { en: 'Milk', id: 'Susu', emoji: '🥛', example: 'She drinks milk.' },
          { en: 'Bread', id: 'Roti', emoji: '🍞', example: 'I eat bread for breakfast.' },
          { en: 'Water', id: 'Air', emoji: '💧', example: 'Please drink water.' },
          { en: 'Noodles', id: 'Mi', emoji: '🍜', example: 'I do not like spicy noodles.' }
        ],
        questions: [
          {
            type: 'fill-blank',
            prompt: 'Lengkapi kalimat kesukaan berikut!',
            emoji: '🥛',
            sentence: 'I ___ milk every morning.',
            audioText: 'I drink milk every morning.',
            choices: ['drink', 'eat', 'read', 'sleep'],
            answer: 'drink',
            hint: 'Susu itu diminum (drink).',
            explanation: 'Drink = minum. "I drink milk every morning."'
          },
          {
            type: 'word-scramble',
            prompt: 'Susun kata menjadi kalimat: "Saya suka nasi goreng."',
            emoji: '🍛',
            target: ['I', 'like', 'fried', 'rice'],
            audioText: 'I like fried rice.',
            hint: 'Mulai dari subjek "I" lalu kata kerja "like".',
            explanation: 'I like fried rice = Saya suka nasi goreng.'
          },
          {
            type: 'match-pair',
            prompt: 'Pasangkan makanan & minuman berikut!',
            pairs: [
              { left: 'Bread', leftAudio: 'Bread', right: '🍞 Roti' },
              { left: 'Noodles', leftAudio: 'Noodles', right: '🍜 Mi' },
              { left: 'Water', leftAudio: 'Water', right: '💧 Air' }
            ],
            hint: 'Bread = Roti, Noodles = Mi, Water = Air.',
            explanation: 'Mantap! Semua kosakata makanan benar.'
          },
          {
            type: 'fill-blank',
            prompt: 'Rani tidak suka kopi. Lengkapi kalimatnya!',
            emoji: '☕',
            sentence: 'I ___ like coffee.',
            audioText: 'I do not like coffee.',
            choices: ['do not', 'am not', 'is not', 'cannot'],
            answer: 'do not',
            hint: 'Untuk mengatakan "tidak suka" dengan subjek I, pakai "do not".',
            explanation: 'I do not like coffee = Saya tidak suka kopi.'
          },
          {
            type: 'word-scramble',
            prompt: 'Susun kata menjadi kalimat: "Dia makan roti."',
            emoji: '🍞',
            target: ['She', 'eats', 'bread'],
            audioText: 'She eats bread.',
            hint: 'Urutannya: Subjek (She) + Kata kerja (eats) + Objek (bread).',
            explanation: 'She eats bread = Dia makan roti.'
          },
          {
            type: 'fill-blank',
            prompt: 'Saat haus, kita ingin minum...',
            emoji: '💧',
            sentence: 'I am thirsty. I want to drink ___.',
            audioText: 'I am thirsty. I want to drink water.',
            choices: ['water', 'bread', 'rice', 'cake'],
            answer: 'water',
            hint: 'Minuman bening menyegarkan = water.',
            explanation: 'Water = Air.'
          },
          {
            type: 'word-scramble',
            prompt: 'Susun kata menjadi kalimat: "Dia suka mi."',
            emoji: '🍜',
            target: ['He', 'likes', 'noodles'],
            audioText: 'He likes noodles.',
            hint: 'Mulai dengan "He likes..."',
            explanation: 'He likes noodles = Dia suka mi.'
          }
        ]
      },
      {
        id: 'k3-p2',
        number: 2,
        title: 'Ruangan & Posisi',
        enTitle: 'Rooms & Prepositions',
        icon: '🏠',
        vocab: [
          { en: 'Bedroom', id: 'Kamar tidur', emoji: '🛏️', example: 'I sleep in my bedroom.' },
          { en: 'Kitchen', id: 'Dapur', emoji: '🍳', example: 'Mom cooks in the kitchen.' },
          { en: 'In', id: 'Di dalam', emoji: '📦', example: 'The pen is in the box.' },
          { en: 'On', id: 'Di atas', emoji: '🪑', example: 'The book is on the table.' },
          { en: 'Under', id: 'Di bawah', emoji: '🛋️', example: 'The cat is under the chair.' }
        ],
        questions: [
          {
            type: 'fill-blank',
            prompt: 'Di mana ibu memasak?',
            emoji: '🍳',
            sentence: 'Mother cooks in the ___.',
            audioText: 'Mother cooks in the kitchen.',
            choices: ['kitchen', 'bedroom', 'bathroom', 'garage'],
            answer: 'kitchen',
            hint: 'Tempat memasak adalah dapur (kitchen).',
            explanation: 'Kitchen = Dapur.'
          },
          {
            type: 'fill-blank',
            prompt: 'Buku berada DI ATAS meja. Pilih kata yang tepat!',
            emoji: '📘',
            sentence: 'The book is ___ the table.',
            audioText: 'The book is on the table.',
            choices: ['in', 'on', 'under', 'next'],
            answer: 'on',
            hint: 'Di atas permukaan = on.',
            explanation: 'On = di atas (menempel di permukaan).'
          },
          {
            type: 'word-scramble',
            prompt: 'Susun kalimat: "Kucing itu di bawah kursi."',
            emoji: '🐱',
            target: ['The', 'cat', 'is', 'under', 'the', 'chair'],
            audioText: 'The cat is under the chair.',
            hint: 'Mulai dengan "The cat is..."',
            explanation: 'The cat is under the chair.'
          },
          {
            type: 'match-pair',
            prompt: 'Pasangkan kata posisi (preposition)!',
            pairs: [
              { left: 'In', leftAudio: 'In', right: '📦 Di dalam' },
              { left: 'On', leftAudio: 'On', right: '⬆️ Di atas' },
              { left: 'Under', leftAudio: 'Under', right: '⬇️ Di bawah' }
            ],
            hint: 'In = di dalam, On = di atas, Under = di bawah.',
            explanation: 'Benar semua!'
          },
          {
            type: 'fill-blank',
            prompt: 'Tempat kita tidur adalah...',
            emoji: '🛏️',
            sentence: 'I sleep in my ___.',
            audioText: 'I sleep in my bedroom.',
            choices: ['kitchen', 'living room', 'bedroom', 'garden'],
            answer: 'bedroom',
            hint: 'Bed = tempat tidur, room = ruangan.',
            explanation: 'Bedroom = Kamar tidur.'
          },
          {
            type: 'fill-blank',
            prompt: 'Pensil berada DI DALAM kotak. Pilih kata yang tepat!',
            emoji: '📦',
            sentence: 'The pencil is ___ the box.',
            audioText: 'The pencil is in the box.',
            choices: ['in', 'on', 'under', 'behind'],
            answer: 'in',
            hint: 'Di dalam = in.',
            explanation: 'In = di dalam.'
          },
          {
            type: 'fill-blank',
            prompt: 'Di ruang manakah keluarga menonton televisi?',
            emoji: '🛋️',
            sentence: 'We watch TV in the ___.',
            audioText: 'We watch TV in the living room.',
            choices: ['living room', 'bathroom', 'kitchen', 'garage'],
            answer: 'living room',
            hint: 'Ruang tamu / ruang keluarga = living room.',
            explanation: 'Living room = Ruang tamu / ruang keluarga.'
          }
        ]
      },
      {
        id: 'k3-p3',
        number: 3,
        title: 'Hobi & Kemampuan',
        enTitle: 'Hobbies & Can/Can\'t',
        icon: '⚽',
        vocab: [
          { en: 'Swim', id: 'Berenang', emoji: '🏊', example: 'I can swim.' },
          { en: 'Sing', id: 'Bernyanyi', emoji: '🎤', example: 'She can sing well.' },
          { en: 'Draw', id: 'Menggambar', emoji: '🖍️', example: 'My hobby is drawing.' },
          { en: 'Play football', id: 'Bermain sepak bola', emoji: '⚽', example: 'They play football.' },
          { en: 'Ride a bike', id: 'Naik sepeda', emoji: '🚲', example: 'I can ride a bike.' }
        ],
        questions: [
          {
            type: 'fill-blank',
            prompt: 'Ikan bisa berenang. Pilih kata yang tepat!',
            emoji: '🐟',
            sentence: 'A fish ___ swim.',
            audioText: 'A fish can swim.',
            choices: ['can', 'cannot', 'is', 'has'],
            answer: 'can',
            hint: 'Bisa / mampu = can.',
            explanation: 'Can = bisa. "A fish can swim."'
          },
          {
            type: 'fill-blank',
            prompt: 'Gajah tidak bisa terbang.',
            emoji: '🐘',
            sentence: 'An elephant ___ fly.',
            audioText: 'An elephant cannot fly.',
            choices: ['can', 'cannot', 'do', 'are'],
            answer: 'cannot',
            hint: 'Tidak bisa = cannot (can\'t).',
            explanation: 'Cannot = tidak bisa.'
          },
          {
            type: 'word-scramble',
            prompt: 'Susun kalimat: "Saya bisa naik sepeda."',
            emoji: '🚲',
            target: ['I', 'can', 'ride', 'a', 'bike'],
            audioText: 'I can ride a bike.',
            hint: 'Mulai dari "I can..."',
            explanation: 'I can ride a bike = Saya bisa naik sepeda.'
          },
          {
            type: 'match-pair',
            prompt: 'Pasangkan hobi dengan artinya!',
            pairs: [
              { left: 'Sing', leftAudio: 'Sing', right: '🎤 Bernyanyi' },
              { left: 'Draw', leftAudio: 'Draw', right: '🖍️ Menggambar' },
              { left: 'Swim', leftAudio: 'Swim', right: '🏊 Berenang' }
            ],
            hint: 'Dengarkan suaranya jika ragu!',
            explanation: 'Luar biasa!'
          },
          {
            type: 'word-scramble',
            prompt: 'Susun kalimat: "Dia bisa bernyanyi."',
            emoji: '🎤',
            target: ['She', 'can', 'sing'],
            audioText: 'She can sing.',
            hint: 'She + can + sing.',
            explanation: 'She can sing = Dia bisa bernyanyi.'
          },
          {
            type: 'fill-blank',
            prompt: 'Lengkapi kalimat tentang hobi menggambar!',
            emoji: '🖍️',
            sentence: 'My hobby is ___ pictures.',
            audioText: 'My hobby is drawing pictures.',
            choices: ['drawing', 'sleeping', 'eating', 'drinking'],
            answer: 'drawing',
            hint: 'Menggambar = drawing.',
            explanation: 'Drawing = menggambar.'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // KELAS 4 (FASE B) - PULAU ANGIN
  // =========================================================================
  {
    id: 'angin',
    grade: 4,
    phase: 'Fase B',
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
    description: 'Jelajahi aktivitas harian, jam, profesi, dan arah perjalanan!',
    posts: [
      {
        id: 'k4-p1',
        number: 1,
        title: 'Kegiatan Harian & Jam',
        enTitle: 'Daily Routines & Time',
        icon: '⏰',
        vocab: [
          { en: 'Wake up', id: 'Bangun tidur', emoji: '⏰', example: 'I wake up at five o\'clock.' },
          { en: 'Take a bath', id: 'Mandi', emoji: '🚿', example: 'I take a bath in the morning.' },
          { en: 'Go to school', id: 'Pergi ke sekolah', emoji: '🏫', example: 'I go to school at six thirty.' },
          { en: 'O\'clock', id: 'Tepat (jam)', emoji: '🕖', example: 'It is seven o\'clock.' },
          { en: 'Half past', id: 'Lewat 30 menit', emoji: '🕢', example: 'It is half past seven.' }
        ],
        questions: [
          {
            type: 'fill-blank',
            prompt: 'Pukul 07.00 tepat dalam bahasa Inggris adalah...',
            emoji: '🕖',
            sentence: 'It is seven ___.',
            audioText: 'It is seven o\'clock.',
            choices: ['o\'clock', 'half', 'quarter', 'morning'],
            answer: 'o\'clock',
            hint: 'Untuk jam tepat (00 menit), gunakan o\'clock.',
            explanation: '07.00 = seven o\'clock.'
          },
          {
            type: 'fill-blank',
            prompt: 'Pukul 06.30 dalam bahasa Inggris adalah...',
            emoji: '🕡',
            sentence: 'It is ___ six.',
            audioText: 'It is half past six.',
            choices: ['half past', 'o\'clock', 'quarter to', 'ten past'],
            answer: 'half past',
            hint: 'Lewat 30 menit = half past.',
            explanation: '06.30 = half past six.'
          },
          {
            type: 'word-scramble',
            prompt: 'Susun kalimat: "Saya bangun pukul lima tepat."',
            emoji: '⏰',
            target: ['I', 'wake', 'up', 'at', 'five', 'o\'clock'],
            audioText: 'I wake up at five o\'clock.',
            hint: 'Mulai dari "I wake up at..."',
            explanation: 'I wake up at five o\'clock.'
          },
          {
            type: 'match-pair',
            prompt: 'Pasangkan aktivitas harian dengan artinya!',
            pairs: [
              { left: 'Wake up', leftAudio: 'Wake up', right: '⏰ Bangun tidur' },
              { left: 'Take a bath', leftAudio: 'Take a bath', right: '🚿 Mandi' },
              { left: 'Go to school', leftAudio: 'Go to school', right: '🏫 Pergi ke sekolah' }
            ],
            hint: 'Cocokkan aktivitas dengan kegiatannya.',
            explanation: 'Kamu hebat mengatur waktu!'
          },
          {
            type: 'fill-blank',
            prompt: 'Lengkapi kalimat kebiasaan pagi hari!',
            emoji: '🍳',
            sentence: 'Before going to school, I have ___.',
            audioText: 'Before going to school, I have breakfast.',
            choices: ['breakfast', 'dinner', 'sleep', 'midnight'],
            answer: 'breakfast',
            hint: 'Makan pagi disebut breakfast.',
            explanation: 'Breakfast = Sarapan.'
          },
          {
            type: 'fill-blank',
            prompt: 'Saya tidur pukul 9 tepat malam hari.',
            emoji: '🕘',
            sentence: 'I go to bed at nine ___ at night.',
            audioText: 'I go to bed at nine o\'clock at night.',
            choices: ['o\'clock', 'half past', 'morning', 'noon'],
            answer: 'o\'clock',
            hint: 'Untuk jam tepat gunakan o\'clock.',
            explanation: 'Nine o\'clock = pukul sembilan tepat.'
          },
          {
            type: 'word-scramble',
            prompt: 'Susun kalimat: "Dia mandi di pagi hari."',
            emoji: '🚿',
            target: ['She', 'takes', 'a', 'bath'],
            audioText: 'She takes a bath.',
            hint: 'Mulai dengan "She takes..."',
            explanation: 'She takes a bath = Dia mandi.'
          }
        ]
      },
      {
        id: 'k4-p2',
        number: 2,
        title: 'Profesi & Tempat Umum',
        enTitle: 'Jobs & Public Places',
        icon: '🩺',
        vocab: [
          { en: 'Doctor', id: 'Dokter', emoji: '🩺', example: 'A doctor works in a hospital.' },
          { en: 'Teacher', id: 'Guru', emoji: '👩‍🏫', example: 'A teacher works at school.' },
          { en: 'Hospital', id: 'Rumah sakit', emoji: '🏥', example: 'She goes to the hospital.' },
          { en: 'Library', id: 'Perpustakaan', emoji: '📚', example: 'We read books in the library.' },
          { en: 'Chef', id: 'Koki', emoji: '👨‍🍳', example: 'A chef cooks in a restaurant.' }
        ],
        questions: [
          {
            type: 'fill-blank',
            prompt: 'Di manakah seorang dokter bekerja?',
            emoji: '🏥',
            sentence: 'A doctor works in a ___.',
            audioText: 'A doctor works in a hospital.',
            choices: ['hospital', 'school', 'library', 'market'],
            answer: 'hospital',
            hint: 'Rumah sakit = hospital.',
            explanation: 'A doctor works in a hospital.'
          },
          {
            type: 'fill-blank',
            prompt: 'Siapakah yang mengajar siswa di sekolah?',
            emoji: '👩‍🏫',
            sentence: 'A ___ teaches students at school.',
            audioText: 'A teacher teaches students at school.',
            choices: ['chef', 'teacher', 'pilot', 'farmer'],
            answer: 'teacher',
            hint: 'Guru = teacher.',
            explanation: 'Teacher = Guru.'
          },
          {
            type: 'match-pair',
            prompt: 'Pasangkan profesi dengan tempat kerjanya!',
            pairs: [
              { left: 'Doctor', leftAudio: 'Doctor', right: '🏥 Hospital' },
              { left: 'Teacher', leftAudio: 'Teacher', right: '🏫 School' },
              { left: 'Chef', leftAudio: 'Chef', right: '🍽️ Restaurant' }
            ],
            hint: 'Ingat tempat kerja masing-masing profesi.',
            explanation: 'Cocok semua! Doctor-Hospital, Teacher-School, Chef-Restaurant.'
          },
          {
            type: 'word-scramble',
            prompt: 'Susun kalimat: "Kami membaca buku di perpustakaan."',
            emoji: '📚',
            target: ['We', 'read', 'books', 'in', 'the', 'library'],
            audioText: 'We read books in the library.',
            hint: 'Mulai dengan "We read books..."',
            explanation: 'We read books in the library.'
          },
          {
            type: 'fill-blank',
            prompt: 'Tempat meminjam dan membaca banyak buku adalah...',
            emoji: '📖',
            sentence: 'You must be quiet in the ___.',
            audioText: 'You must be quiet in the library.',
            choices: ['library', 'playground', 'zoo', 'stadium'],
            answer: 'library',
            hint: 'Perpustakaan = library.',
            explanation: 'Library = Perpustakaan.'
          },
          {
            type: 'fill-blank',
            prompt: 'Siapakah yang mengemudikan pesawat terbang?',
            emoji: '👨‍✈️',
            sentence: 'A ___ flies an airplane.',
            audioText: 'A pilot flies an airplane.',
            choices: ['pilot', 'doctor', 'chef', 'teacher'],
            answer: 'pilot',
            hint: 'Pengemudi pesawat disebut pilot.',
            explanation: 'Pilot = Pilot pesawat terbang.'
          },
          {
            type: 'fill-blank',
            prompt: 'Di manakah petani menanam padi?',
            emoji: '🌾',
            sentence: 'A farmer grows rice in the ___.',
            audioText: 'A farmer grows rice in the rice field.',
            choices: ['rice field', 'hospital', 'library', 'bank'],
            answer: 'rice field',
            hint: 'Sawah = rice field.',
            explanation: 'Rice field = Sawah.'
          }
        ]
      },
      {
        id: 'k4-p3',
        number: 3,
        title: 'Transportasi & Arah',
        enTitle: 'Transportation & Directions',
        icon: '🚌',
        vocab: [
          { en: 'Bus', id: 'Bus', emoji: '🚌', example: 'I go to school by bus.' },
          { en: 'Train', id: 'Kereta api', emoji: '🚆', example: 'The train is very fast.' },
          { en: 'Turn left', id: 'Belok kiri', emoji: '⬅️', example: 'Turn left at the corner.' },
          { en: 'Turn right', id: 'Belok kanan', emoji: '➡️', example: 'Turn right after the bank.' },
          { en: 'Go straight', id: 'Jalan lurus', emoji: '⬆️', example: 'Go straight for 100 meters.' }
        ],
        questions: [
          {
            type: 'fill-blank',
            prompt: 'Kendaraan yang berjalan di rel adalah...',
            emoji: '🚆',
            sentence: 'We travel to Surabaya by ___.',
            audioText: 'We travel to Surabaya by train.',
            choices: ['train', 'boat', 'bicycle', 'plane'],
            answer: 'train',
            hint: 'Kereta api = train.',
            explanation: 'Train = Kereta api.'
          },
          {
            type: 'match-pair',
            prompt: 'Pasangkan petunjuk arah berikut!',
            pairs: [
              { left: 'Turn left', leftAudio: 'Turn left', right: '⬅️ Belok kiri' },
              { left: 'Turn right', leftAudio: 'Turn right', right: '➡️ Belok kanan' },
              { left: 'Go straight', leftAudio: 'Go straight', right: '⬆️ Jalan lurus' }
            ],
            hint: 'Left = kiri, Right = kanan, Straight = lurus.',
            explanation: 'Arah perjalananmu tepat sekali!'
          },
          {
            type: 'word-scramble',
            prompt: 'Susun kalimat: "Saya pergi ke sekolah naik bus."',
            emoji: '🚌',
            target: ['I', 'go', 'to', 'school', 'by', 'bus'],
            audioText: 'I go to school by bus.',
            hint: 'Gunakan "by bus" di akhir kalimat.',
            explanation: 'I go to school by bus.'
          },
          {
            type: 'fill-blank',
            prompt: 'Kendaraan yang terbang di udara adalah...',
            emoji: '✈️',
            sentence: 'A pilot flies an ___.',
            audioText: 'A pilot flies an airplane.',
            choices: ['airplane', 'ship', 'truck', 'train'],
            answer: 'airplane',
            hint: 'Pesawat terbang = airplane.',
            explanation: 'Airplane = Pesawat terbang.'
          },
          {
            type: 'fill-blank',
            prompt: 'Tanda panah menunjuk ke kanan ➡️. Artinya...',
            emoji: '➡️',
            sentence: 'Please ___ at the traffic light.',
            audioText: 'Please turn right at the traffic light.',
            choices: ['turn right', 'turn left', 'stop', 'go back'],
            answer: 'turn right',
            hint: 'Kanan = right.',
            explanation: 'Turn right = Belok kanan.'
          },
          {
            type: 'fill-blank',
            prompt: 'Kendaraan besar yang menyeberangi lautan adalah...',
            emoji: '🚢',
            sentence: 'We cross the sea by ___.',
            audioText: 'We cross the sea by ship.',
            choices: ['ship', 'bicycle', 'bus', 'train'],
            answer: 'ship',
            hint: 'Kapal laut = ship.',
            explanation: 'Ship = Kapal laut.'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // KELAS 5 (FASE C) - PULAU BINTANG
  // =========================================================================
  {
    id: 'bintang',
    grade: 5,
    phase: 'Fase C',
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
    description: 'Kuasai tenses dasar (Present Continuous, Past Tense) dan perbandingan!',
    posts: [
      {
        id: 'k5-p1',
        number: 1,
        title: 'Cuaca & Kegiatan Sekarang',
        enTitle: 'Weather & Present Continuous',
        icon: '🌦️',
        vocab: [
          { en: 'Sunny', id: 'Cerah', emoji: '☀️', example: 'It is sunny today.' },
          { en: 'Rainy', id: 'Hujan', emoji: '🌧️', example: 'Bring an umbrella, it is rainy.' },
          { en: 'Windy', id: 'Berangin', emoji: '🌬️', example: 'It is windy outside.' },
          { en: 'Reading', id: 'Sedang membaca', emoji: '📖', example: 'She is reading a story.' },
          { en: 'Playing', id: 'Sedang bermain', emoji: '🎮', example: 'They are playing together.' }
        ],
        questions: [
          {
            type: 'fill-blank',
            prompt: 'Gunakan Present Continuous (is/am/are + V-ing)!',
            emoji: '📖',
            sentence: 'Sinta ___ reading a book right now.',
            audioText: 'Sinta is reading a book right now.',
            choices: ['is', 'are', 'am', 'were'],
            answer: 'is',
            hint: 'Sinta (1 orang / she) berpasangan dengan "is".',
            explanation: 'Subjek tunggal (Sinta/She) menggunakan "is + V-ing".'
          },
          {
            type: 'fill-blank',
            prompt: 'Di luar sedang hujan deras. Bawa payung!',
            emoji: '🌧️',
            sentence: 'It is ___ today. Take your umbrella!',
            audioText: 'It is rainy today. Take your umbrella!',
            choices: ['rainy', 'sunny', 'dry', 'hot'],
            answer: 'rainy',
            hint: 'Cuaca hujan = rainy.',
            explanation: 'Rainy = Hujan.'
          },
          {
            type: 'word-scramble',
            prompt: 'Susun kalimat: "Mereka sedang bermain sepak bola."',
            emoji: '⚽',
            target: ['They', 'are', 'playing', 'football', 'now'],
            audioText: 'They are playing football now.',
            hint: 'They berpasangan dengan "are".',
            explanation: 'They are playing football now.'
          },
          {
            type: 'fill-blank',
            prompt: 'Pilih bentuk kata kerja sedang berlangsung!',
            emoji: '🍳',
            sentence: 'My mother is ___ soup in the kitchen.',
            audioText: 'My mother is cooking soup in the kitchen.',
            choices: ['cook', 'cooks', 'cooking', 'cooked'],
            answer: 'cooking',
            hint: 'Setelah "is" untuk kegiatan sekarang, tambahkan -ing.',
            explanation: 'is + cooking = sedang memasak.'
          },
          {
            type: 'match-pair',
            prompt: 'Pasangkan cuaca dengan gambarnya!',
            pairs: [
              { left: 'Sunny', leftAudio: 'Sunny', right: '☀️ Cerah' },
              { left: 'Rainy', leftAudio: 'Rainy', right: '🌧️ Hujan' },
              { left: 'Windy', leftAudio: 'Windy', right: '🌬️ Berangin' }
            ],
            hint: 'Sun = matahari, Rain = hujan, Wind = angin.',
            explanation: 'Hebat! Kosakata cuacamu sudah mantap.'
          },
          {
            type: 'fill-blank',
            prompt: 'Pilih to be yang tepat untuk subjek "I"!',
            emoji: '📝',
            sentence: 'I ___ doing my homework right now.',
            audioText: 'I am doing my homework right now.',
            choices: ['am', 'is', 'are', 'was'],
            answer: 'am',
            hint: 'Subjek "I" selalu berpasangan dengan "am" di Present Continuous.',
            explanation: 'I am doing = Saya sedang mengerjakan.'
          },
          {
            type: 'word-scramble',
            prompt: 'Susun kalimat: "Hari ini cuacanya cerah."',
            emoji: '☀️',
            target: ['It', 'is', 'sunny', 'today'],
            audioText: 'It is sunny today.',
            hint: 'Mulai dengan "It is..."',
            explanation: 'It is sunny today = Hari ini cerah.'
          }
        ]
      },
      {
        id: 'k5-p2',
        number: 2,
        title: 'Cerita Liburan Lalu',
        enTitle: 'Simple Past Tense',
        icon: '🏖️',
        vocab: [
          { en: 'Went', id: 'Pergi (lampau)', emoji: '🧳', example: 'I went to the beach yesterday.' },
          { en: 'Visited', id: 'Mengunjungi (lampau)', emoji: '🏛️', example: 'We visited Grandma last week.' },
          { en: 'Ate', id: 'Makan (lampau)', emoji: '🍽️', example: 'He ate satay last night.' },
          { en: 'Yesterday', id: 'Kemarin', emoji: '📅', example: 'It rained yesterday.' },
          { en: 'Last week', id: 'Minggu lalu', emoji: '🗓️', example: 'I swam last week.' }
        ],
        questions: [
          {
            type: 'fill-blank',
            prompt: 'Kejadian terjadi KEMARIN (yesterday). Pilih kata kerja bentuk ke-2!',
            emoji: '🏖️',
            sentence: 'I ___ to the beach yesterday.',
            audioText: 'I went to the beach yesterday.',
            choices: ['go', 'goes', 'went', 'going'],
            answer: 'went',
            hint: 'Bentuk lampau (Verb 2) dari "go" adalah "went".',
            explanation: 'Go → Went (pergi di waktu lampau).'
          },
          {
            type: 'fill-blank',
            prompt: 'Pilih Verb 2 untuk menceritakan liburan minggu lalu!',
            emoji: '👵',
            sentence: 'We ___ our grandmother last week.',
            audioText: 'We visited our grandmother last week.',
            choices: ['visit', 'visited', 'visiting', 'visits'],
            answer: 'visited',
            hint: 'Regular verb "visit" ditambah akhiran -ed.',
            explanation: 'Visit → Visited.'
          },
          {
            type: 'word-scramble',
            prompt: 'Susun kalimat lampau: "Dia makan apel kemarin."',
            emoji: '🍎',
            target: ['He', 'ate', 'an', 'apple', 'yesterday'],
            audioText: 'He ate an apple yesterday.',
            hint: 'Verb 2 dari "eat" adalah "ate".',
            explanation: 'He ate an apple yesterday.'
          },
          {
            type: 'match-pair',
            prompt: 'Pasangkan kata kerja sekarang (V1) dengan lampau (V2)!',
            pairs: [
              { left: 'Go', leftAudio: 'Go', right: 'Went' },
              { left: 'Eat', leftAudio: 'Eat', right: 'Ate' },
              { left: 'Play', leftAudio: 'Play', right: 'Played' }
            ],
            hint: 'Go-Went, Eat-Ate, Play-Played.',
            explanation: 'Keren! Kamu mulai mahir Simple Past Tense.'
          },
          {
            type: 'fill-blank',
            prompt: 'Lengkapi keterangan waktu lampau!',
            emoji: '📅',
            sentence: 'She watched a movie ___.',
            audioText: 'She watched a movie last night.',
            choices: ['last night', 'tomorrow', 'next week', 'now'],
            answer: 'last night',
            hint: 'Watched adalah kata kerja lampau, jadi waktunya sudah lewat.',
            explanation: 'Last night = tadi malam (lampau).'
          },
          {
            type: 'fill-blank',
            prompt: 'Pilih bentuk lampau (Verb 2) untuk "play"!',
            emoji: '⚽',
            sentence: 'They ___ football in the yard yesterday.',
            audioText: 'They played football in the yard yesterday.',
            choices: ['play', 'plays', 'played', 'playing'],
            answer: 'played',
            hint: 'Play + -ed = played.',
            explanation: 'Played = bermain (lampau).'
          },
          {
            type: 'fill-blank',
            prompt: 'Bentuk lampau (Verb 2) dari "buy" (membeli) adalah...',
            emoji: '🚲',
            sentence: 'My father ___ a new bicycle last month.',
            audioText: 'My father bought a new bicycle last month.',
            choices: ['buy', 'buys', 'bought', 'buying'],
            answer: 'bought',
            hint: 'Buy adalah irregular verb; Verb 2-nya adalah bought.',
            explanation: 'Buy → Bought (membeli di waktu lampau).'
          }
        ]
      },
      {
        id: 'k5-p3',
        number: 3,
        title: 'Perbandingan',
        enTitle: 'Comparative & Superlative',
        icon: '🦒',
        vocab: [
          { en: 'Bigger', id: 'Lebih besar', emoji: '🐘', example: 'An elephant is bigger than a cat.' },
          { en: 'Taller', id: 'Lebih tinggi', emoji: '🦒', example: 'A giraffe is taller than a horse.' },
          { en: 'Faster', id: 'Lebih cepat', emoji: '🐆', example: 'A cheetah is faster than a turtle.' },
          { en: 'The biggest', id: 'Paling besar', emoji: '🐋', example: 'The blue whale is the biggest animal.' },
          { en: 'The best', id: 'Terbaik', emoji: '🏆', example: 'You are the best!' }
        ],
        questions: [
          {
            type: 'fill-blank',
            prompt: 'Bandingkan gajah dan kucing!',
            emoji: '🐘',
            sentence: 'An elephant is ___ than a cat.',
            audioText: 'An elephant is bigger than a cat.',
            choices: ['big', 'bigger', 'biggest', 'small'],
            answer: 'bigger',
            hint: 'Ada kata "than" (daripada), jadi gunakan akhiran -er.',
            explanation: 'Bigger than = lebih besar daripada.'
          },
          {
            type: 'fill-blank',
            prompt: 'Jerapah adalah hewan darat PALING tinggi.',
            emoji: '🦒',
            sentence: 'The giraffe is ___ land animal.',
            audioText: 'The giraffe is the tallest land animal.',
            choices: ['taller', 'tall', 'the tallest', 'more tall'],
            answer: 'the tallest',
            hint: 'Paling tinggi = the + tall + est.',
            explanation: 'The tallest = paling tinggi.'
          },
          {
            type: 'word-scramble',
            prompt: 'Susun kalimat: "Kereta lebih cepat daripada sepeda."',
            emoji: '🚆',
            target: ['A', 'train', 'is', 'faster', 'than', 'a', 'bike'],
            audioText: 'A train is faster than a bike.',
            hint: 'Mulai dari "A train is faster..."',
            explanation: 'A train is faster than a bike.'
          },
          {
            type: 'fill-blank',
            prompt: 'Bentuk superlative (paling baik) dari "good" adalah...',
            emoji: '🏆',
            sentence: 'This is ___ cake I have ever tasted!',
            audioText: 'This is the best cake I have ever tasted!',
            choices: ['the goodest', 'better', 'the best', 'more good'],
            answer: 'the best',
            hint: 'Good → better → the best.',
            explanation: 'Good (baik), better (lebih baik), the best (terbaik).'
          },
          {
            type: 'match-pair',
            prompt: 'Pasangkan kata sifat perbandingan!',
            pairs: [
              { left: 'Bigger', leftAudio: 'Bigger', right: '🐘 Lebih besar' },
              { left: 'Taller', leftAudio: 'Taller', right: '🦒 Lebih tinggi' },
              { left: 'Faster', leftAudio: 'Faster', right: '🐆 Lebih cepat' }
            ],
            hint: 'Akhiran -er berarti "lebih...".',
            explanation: 'Sempurna! Kamu menaklukkan Pulau Bintang!'
          },
          {
            type: 'fill-blank',
            prompt: 'Kura-kura lebih lambat daripada kelinci.',
            emoji: '🐢',
            sentence: 'A turtle is ___ than a rabbit.',
            audioText: 'A turtle is slower than a rabbit.',
            choices: ['slow', 'slower', 'slowest', 'faster'],
            answer: 'slower',
            hint: 'Lebih lambat = slow + er.',
            explanation: 'Slower than = lebih lambat daripada.'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // KELAS 6 (FASE C) - PULAU MAHKOTA
  // =========================================================================
  {
    id: 'mahkota',
    grade: 6,
    phase: 'Fase C',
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
    description: 'Tantangan akhir Kelas 6: rencana masa depan, bacaan pendek, dan dialog!',
    posts: [
      {
        id: 'k6-p1',
        number: 1,
        title: 'Rencana Masa Depan',
        enTitle: 'Future Plans (Will / Going to)',
        icon: '🚀',
        vocab: [
          { en: 'Will', id: 'Akan', emoji: '✨', example: 'I will study hard.' },
          { en: 'Going to', id: 'Akan (sudah direncanakan)', emoji: '🗺️', example: 'We are going to camp.' },
          { en: 'Tomorrow', id: 'Besok', emoji: '🌅', example: 'She will visit Bali tomorrow.' },
          { en: 'Next month', id: 'Bulan depan', emoji: '📆', example: 'We will graduate next month.' },
          { en: 'Dream', id: 'Cita-cita / Mimpi', emoji: '🚀', example: 'My dream is to be a scientist.' }
        ],
        questions: [
          {
            type: 'fill-blank',
            prompt: 'Lengkapi kalimat rencana untuk besok!',
            emoji: '✈️',
            sentence: 'My family ___ visit Yogyakarta tomorrow.',
            audioText: 'My family will visit Yogyakarta tomorrow.',
            choices: ['will', 'did', 'was', 'were'],
            answer: 'will',
            hint: 'Besok (tomorrow) adalah masa depan, gunakan "will".',
            explanation: 'Will + Verb 1 digunakan untuk menyatakan rencana masa depan.'
          },
          {
            type: 'fill-blank',
            prompt: 'Lengkapi pola "be + going to"!',
            emoji: '🏕️',
            sentence: 'We ___ going to camp next Sunday.',
            audioText: 'We are going to camp next Sunday.',
            choices: ['is', 'am', 'are', 'will'],
            answer: 'are',
            hint: 'Subjek "We" berpasangan dengan "are".',
            explanation: 'We are going to camp = Kami akan berkemah.'
          },
          {
            type: 'word-scramble',
            prompt: 'Susun kalimat: "Saya akan belajar keras untuk ujian."',
            emoji: '📚',
            target: ['I', 'will', 'study', 'hard', 'for', 'the', 'exam'],
            audioText: 'I will study hard for the exam.',
            hint: 'Mulai dengan "I will study..."',
            explanation: 'I will study hard for the exam.'
          },
          {
            type: 'fill-blank',
            prompt: 'Setelah "will", kata kerja kembali ke bentuk dasar (Verb 1)!',
            emoji: '👩‍🔬',
            sentence: 'Dina will ___ a great scientist one day.',
            audioText: 'Dina will become a great scientist one day.',
            choices: ['become', 'becomes', 'became', 'becoming'],
            answer: 'become',
            hint: 'Pilih Verb 1 tanpa tambahan -s atau -ing.',
            explanation: 'Will + become (Verb 1).'
          },
          {
            type: 'fill-blank',
            prompt: 'Pilih keterangan waktu masa depan yang tepat!',
            emoji: '📆',
            sentence: 'They are going to have a school trip ___.',
            audioText: 'They are going to have a school trip next month.',
            choices: ['next month', 'yesterday', 'last year', 'two days ago'],
            answer: 'next month',
            hint: 'Are going to = akan terjadi di masa depan.',
            explanation: 'Next month = bulan depan.'
          },
          {
            type: 'fill-blank',
            prompt: 'Lengkapi pola "be + going to" untuk subjek She!',
            emoji: '🗣️',
            sentence: 'She ___ going to join the English club next week.',
            audioText: 'She is going to join the English club next week.',
            choices: ['is', 'am', 'are', 'will'],
            answer: 'is',
            hint: 'Subjek "She" berpasangan dengan "is".',
            explanation: 'She is going to join = Dia akan bergabung.'
          },
          {
            type: 'word-scramble',
            prompt: 'Susun kalimat: "Kami akan mengunjungi Bali besok."',
            emoji: '🏝️',
            target: ['We', 'will', 'visit', 'Bali', 'tomorrow'],
            audioText: 'We will visit Bali tomorrow.',
            hint: 'Mulai dari "We will visit..."',
            explanation: 'We will visit Bali tomorrow.'
          }
        ]
      },
      {
        id: 'k6-p2',
        number: 2,
        title: 'Bacaan Pendek',
        enTitle: 'Mini Reading',
        icon: '📖',
        vocab: [
          { en: 'Environment', id: 'Lingkungan', emoji: '🌿', example: 'Keep our environment clean.' },
          { en: 'Recycle', id: 'Mendaur ulang', emoji: '♻️', example: 'We recycle plastic bottles.' },
          { en: 'Plant', id: 'Menanam', emoji: '🌱', example: 'Students plant trees.' },
          { en: 'Proud', id: 'Bangga', emoji: '🏅', example: 'The teacher is proud of us.' },
          { en: 'Together', id: 'Bersama-sama', emoji: '🤝', example: 'We work together.' }
        ],
        questions: [
          {
            type: 'mini-reading',
            prompt: 'Bacalah teks pendek berikut dengan cermat!',
            passageTitle: 'Green School Day 🌱',
            passage: 'Every Friday morning, sixth-grade students have Green School Day. They clean the school yard, water the flowers, and recycle plastic bottles. Raka and Siti plant three mango trees near the library. Everyone feels happy and proud.',
            audioText: 'Every Friday morning, sixth-grade students have Green School Day. They clean the school yard, water the flowers, and recycle plastic bottles. Raka and Siti plant three mango trees near the library. Everyone feels happy and proud.',
            question: 'When do the students have Green School Day?',
            choices: ['Every Monday morning', 'Every Friday morning', 'Every Sunday afternoon', 'Every Saturday night'],
            answer: 'Every Friday morning',
            hint: 'Lihat kalimat pertama pada bacaan.',
            explanation: 'Teks menyebutkan: "Every Friday morning, sixth-grade students have Green School Day."'
          },
          {
            type: 'mini-reading',
            prompt: 'Jawab pertanyaan berdasarkan bacaan yang sama!',
            passageTitle: 'Green School Day 🌱',
            passage: 'Every Friday morning, sixth-grade students have Green School Day. They clean the school yard, water the flowers, and recycle plastic bottles. Raka and Siti plant three mango trees near the library. Everyone feels happy and proud.',
            audioText: 'Raka and Siti plant three mango trees near the library.',
            question: 'What do Raka and Siti plant near the library?',
            choices: ['Three banana trees', 'Five roses', 'Three mango trees', 'Two apple trees'],
            answer: 'Three mango trees',
            hint: 'Cari nama Raka and Siti di kalimat ketiga.',
            explanation: 'Raka and Siti menanam tiga pohon mangga (three mango trees).'
          },
          {
            type: 'mini-reading',
            prompt: 'Bacalah cerita singkat tentang perjalanan Budi!',
            passageTitle: 'Budi\'s Bicycle Trip 🚲',
            passage: 'Last Sunday, Budi rode his bicycle to the city park with his cousin, Andi. They brought sandwiches and orange juice. At the park, they fed the ducks and took many photos. They went home at eleven o\'clock.',
            audioText: 'Last Sunday, Budi rode his bicycle to the city park with his cousin, Andi. They brought sandwiches and orange juice. At the park, they fed the ducks and took many photos. They went home at eleven o\'clock.',
            question: 'Who went to the city park with Budi?',
            choices: ['His teacher', 'His sister', 'His cousin, Andi', 'His father'],
            answer: 'His cousin, Andi',
            hint: 'Lihat akhir kalimat pertama.',
            explanation: 'Budi pergi bersama sepupunya, Andi (his cousin, Andi).'
          },
          {
            type: 'mini-reading',
            prompt: 'Lanjutkan pemahaman bacaan Budi!',
            passageTitle: 'Budi\'s Bicycle Trip 🚲',
            passage: 'Last Sunday, Budi rode his bicycle to the city park with his cousin, Andi. They brought sandwiches and orange juice. At the park, they fed the ducks and took many photos. They went home at eleven o\'clock.',
            audioText: 'They went home at eleven o\'clock.',
            question: 'What time did they go home?',
            choices: ['At nine o\'clock', 'At ten o\'clock', 'At eleven o\'clock', 'At twelve o\'clock'],
            answer: 'At eleven o\'clock',
            hint: 'Perhatikan kalimat terakhir pada bacaan.',
            explanation: 'They went home at eleven o\'clock (pukul 11.00).'
          },
          {
            type: 'fill-blank',
            prompt: 'Apa arti kata "Recycle" dari bacaan Green School Day?',
            emoji: '♻️',
            sentence: 'We should ___ plastic bottles to protect the Earth.',
            audioText: 'We should recycle plastic bottles to protect the Earth.',
            choices: ['recycle', 'throw away', 'burn', 'hide'],
            answer: 'recycle',
            hint: 'Recycle = mendaur ulang.',
            explanation: 'Recycle berarti mendaur ulang sampah agar ramah lingkungan.'
          },
          {
            type: 'mini-reading',
            prompt: 'Bacalah kembali kalimat terakhir teks Green School Day!',
            passageTitle: 'Green School Day 🌱',
            passage: 'Every Friday morning, sixth-grade students have Green School Day. They clean the school yard, water the flowers, and recycle plastic bottles. Raka and Siti plant three mango trees near the library. Everyone feels happy and proud.',
            audioText: 'Everyone feels happy and proud.',
            question: 'How does everyone feel on Green School Day?',
            choices: ['Tired and angry', 'Happy and proud', 'Sad and sleepy', 'Cold and hungry'],
            answer: 'Happy and proud',
            hint: 'Lihat kalimat paling akhir pada teks.',
            explanation: 'Everyone feels happy and proud (senang dan bangga).'
          },
          {
            type: 'mini-reading',
            prompt: 'Jawab pertanyaan dari cerita perjalanan Budi!',
            passageTitle: 'Budi\'s Bicycle Trip 🚲',
            passage: 'Last Sunday, Budi rode his bicycle to the city park with his cousin, Andi. They brought sandwiches and orange juice. At the park, they fed the ducks and took many photos. They went home at eleven o\'clock.',
            audioText: 'They brought sandwiches and orange juice.',
            question: 'What food and drink did Budi and Andi bring?',
            choices: ['Fried rice and tea', 'Sandwiches and orange juice', 'Noodles and milk', 'Bread and water'],
            answer: 'Sandwiches and orange juice',
            hint: 'Lihat kalimat kedua pada teks.',
            explanation: 'Mereka membawa sandwiches and orange juice.'
          }
        ]
      },
      {
        id: 'k6-p3',
        number: 3,
        title: 'Percakapan & Boss Quiz',
        enTitle: 'Dialog Challenge',
        icon: '💬',
        vocab: [
          { en: 'Excuse me', id: 'Permisi', emoji: '🙋', example: 'Excuse me, where is the library?' },
          { en: 'Sure / Of course', id: 'Tentu saja', emoji: '👍', example: 'Of course, I can help you!' },
          { en: 'How much', id: 'Berapa harganya', emoji: '💰', example: 'How much is this book?' },
          { en: 'Congratulations', id: 'Selamat (atas prestasi)', emoji: '🎉', example: 'Congratulations on winning!' },
          { en: 'You\'re welcome', id: 'Sama-sama', emoji: '😊', example: 'You\'re welcome!' }
        ],
        questions: [
          {
            type: 'dialog-chat',
            prompt: 'Pilih balasan percakapan yang paling sopan dan tepat!',
            dialogue: [
              { speaker: 'Turis', avatar: '🧳', text: 'Excuse me, could you tell me where the library is?' },
              { speaker: 'Kamu', avatar: '🧭', text: '___' }
            ],
            audioText: 'Excuse me, could you tell me where the library is?',
            choices: [
              'Sure! Go straight and turn left.',
              'I am ten years old.',
              'My favorite food is fried rice.',
              'Good night, see you!'
            ],
            answer: 'Sure! Go straight and turn left.',
            hint: 'Turis menanyakan arah menuju perpustakaan.',
            explanation: 'Jawaban yang tepat memberikan petunjuk arah dengan ramah.'
          },
          {
            type: 'dialog-chat',
            prompt: 'Temanmu menang lomba bahasa Inggris. Apa yang kamu katakan?',
            dialogue: [
              { speaker: 'Rina', avatar: '👧', text: 'Guess what! I won first place in the English speech contest!' },
              { speaker: 'Kamu', avatar: '🧭', text: '___' }
            ],
            audioText: 'Guess what! I won first place in the English speech contest!',
            choices: [
              'Congratulations, Rina! I am so proud of you!',
              'I am sorry to hear that.',
              'Where is my pencil?',
              'Please turn right.'
            ],
            answer: 'Congratulations, Rina! I am so proud of you!',
            hint: 'Ucapkan selamat atas prestasinya!',
            explanation: 'Congratulations = Selamat atas keberhasilan.'
          },
          {
            type: 'dialog-chat',
            prompt: 'Kamu sedang membeli buku di toko buku.',
            dialogue: [
              { speaker: 'Kamu', avatar: '🧭', text: '___' },
              { speaker: 'Penjual', avatar: '🧑‍💼', text: 'It is twenty thousand rupiahs.' }
            ],
            audioText: 'It is twenty thousand rupiahs.',
            choices: [
              'How much is this storybook?',
              'What time is it now?',
              'Who is your teacher?',
              'Where do you live?'
            ],
            answer: 'How much is this storybook?',
            hint: 'Penjual menjawab harga, jadi pertanyaannya menanyakan harga.',
            explanation: 'How much...? digunakan untuk menanyakan harga.'
          },
          {
            type: 'dialog-chat',
            prompt: 'Balas ucapan terima kasih dari temanmu!',
            dialogue: [
              { speaker: 'Doni', avatar: '👦', text: 'Thank you for helping me with my homework!' },
              { speaker: 'Kamu', avatar: '🧭', text: '___' }
            ],
            audioText: 'Thank you for helping me with my homework!',
            choices: [
              'You\'re welcome, Doni!',
              'Good morning, Doni!',
              'Excuse me, Doni!',
              'How old are you?'
            ],
            answer: 'You\'re welcome, Doni!',
            hint: 'Balasan dari "Thank you" adalah...',
            explanation: 'You\'re welcome = Sama-sama.'
          },
          {
            type: 'word-scramble',
            prompt: 'BOSS STAGE 👑 Susun kalimat penutup penjelajah sejati!',
            emoji: '🏆',
            target: ['Learning', 'English', 'is', 'fun', 'and', 'exciting'],
            audioText: 'Learning English is fun and exciting!',
            hint: 'Mulai dengan "Learning English is..."',
            explanation: 'Learning English is fun and exciting! Selamat, kamu telah menyelesaikan seluruh tantangan English Island!'
          },
          {
            type: 'dialog-chat',
            prompt: 'Temanmu meminta bantuan membawa buku. Pilih jawaban yang ramah!',
            dialogue: [
              { speaker: 'Siti', avatar: '👧', text: 'Can you help me carry these books to the library?' },
              { speaker: 'Kamu', avatar: '🧭', text: '___' }
            ],
            audioText: 'Can you help me carry these books to the library?',
            choices: [
              'Of course! Let me help you.',
              'It is seven o\'clock.',
              'I went to Bali yesterday.',
              'Turn left at the bank.'
            ],
            answer: 'Of course! Let me help you.',
            hint: 'Tawarkan bantuan dengan sopan menggunakan "Of course!"',
            explanation: 'Of course! Let me help you = Tentu saja! Biar aku bantu.'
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

  // Pos 5 (20): Grand Boss Kelas 1-6 Ronde 2 (3 K1 + 3 K2 + 4 K3 + 4 K4 + 3 K5 + 3 K6)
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
    description: 'Tantangan spesial 100 soal kombinasi dari Kelas 1 sampai Kelas 6 SD!',
    posts: [
      {
        id: 'juara-p1',
        number: 1,
        title: 'Maraton Fase A (Kls 1–2)',
        enTitle: 'Grade 1–2 Mix',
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
        title: 'Maraton Fase B (Kls 3–4)',
        enTitle: 'Grade 3–4 Mix',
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
        title: 'Maraton Fase C (Kls 5–6)',
        enTitle: 'Grade 5–6 Mix',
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
