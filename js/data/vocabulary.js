/* ============================================================
   VOCABULARY + AUDIO DATA
   ============================================================
   Cấu trúc data dễ UPDATE:
   - Đổi audio → sửa `audio` path
   - Đổi từ vựng → sửa `word`
   - Thêm từ mới → thêm entry vào VOCABULARY array
   - Đổi nội dung (Unit khác) → thay toàn bộ array

   Audio files ở thư mục `audio/` — tên gọn không dấu/space.
*/

const AUDIO_BASE_PATH = 'audio/';

const VOCABULARY = [
  {
    word: 'sites',
    phonetic: '/saɪt/',
    audio: 'sites.mp3',
    definition: 'places on the internet you visit (like YouTube, Facebook)'
  },
  {
    word: 'entertainment',
    phonetic: '/ˌentəˈteɪnmənt/',
    audio: 'entertainment.mp3',
    definition: 'things that make you have fun (watching videos, playing games)'
  },
  {
    word: 'risks',
    phonetic: '/rɪsk/',
    audio: 'risks.mp3',
    definition: 'things that can cause problems or danger'
  },
  {
    word: 'comments',
    phonetic: '/ˈkɒment/',
    audio: 'comments.mp3',
    definition: 'messages people write online under posts'
  },
  {
    word: 'images',
    phonetic: '/ˈɪmɪdʒ/',
    audio: 'images.mp3',
    definition: 'pictures you see online or in real life'
  },
  {
    word: 'clothes',
    phonetic: '/kləʊðz/',
    audio: 'clothes.mp3',
    definition: 'things you wear (shirt, trousers, dress)'
  },
  {
    word: 'society',
    phonetic: '/səˈsaɪəti/',
    audio: 'society.mp3',
    definition: 'all people living together in a country or place'
  },
  {
    word: 'identities',
    phonetic: '/aɪˈdentəti/',
    audio: 'identities.mp3',
    definition: 'who a person is (name, face, personal info)'
  },
  {
    word: 'body shaming',
    phonetic: '/ˈʃeɪmɪŋ/',
    audio: 'body-shaming.mp3',
    definition: 'saying bad things about someone\u2019s body (too fat, too thin)'
  },
  {
    word: 'cyberbullying',
    phonetic: '/ˈsaɪbəbʊliɪŋ/',
    audio: 'cyberbullying.mp3',
    definition: 'hurting someone online (sending mean messages)'
  },
  {
    word: 'social media',
    phonetic: '/ˈsəʊʃl ˈmiːdiə/',
    audio: 'social-media.mp3',
    definition: 'websites or apps where people share posts and photos'
  },
  {
    word: 'influencers',
    phonetic: '/ˈɪnfluənsə(r)/',
    audio: 'influencers.mp3',
    definition: 'people online who many people follow and listen to'
  },
  {
    word: 'harmful content',
    phonetic: '/ˈhɑːmfl ˈkɒntent/',
    audio: 'harmful-content.mp3',
    definition: 'online things that are bad or dangerous (violence, bad ideas)'
  },
  {
    word: 'social networks',
    phonetic: '/ˈsəʊʃl ˈnetwɜːks/',
    audio: 'social-networks.mp3',
    definition: 'online places to connect with others (like Facebook)'
  },
  {
    word: 'essential role',
    phonetic: '/ɪˈsenʃl rəʊl/',
    audio: 'essential-role.mp3',
    definition: 'a very important job or part'
  },
  {
    word: 'social media users',
    phonetic: '/ˈjuːzə(r)/',
    audio: 'social-media-users.mp3',
    definition: 'people who use apps like Facebook, TikTok'
  }
];

/* ============================================================
   UTILITIES
   ============================================================ */

function shuffleArray(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Sinh 1 question: 1 từ đúng + 3 distractor khác.
 * (Random mỗi lần — có thể lặp correct word giữa các câu)
 */
function generateQuestion() {
  const shuffled = shuffleArray(VOCABULARY);
  const correct = shuffled[0];
  const distractors = shuffled.slice(1, 4);
  const choices = shuffleArray([correct, ...distractors]);
  return { correct, choices };
}

/**
 * Tạo queue câu hỏi dùng HẾT tất cả từ, KHÔNG LẶP.
 * Trả về array 16 question objects.
 * Dùng cho chế độ "useAllAudioNoRepeat".
 */
function generateFullQuestionSet() {
  const words = shuffleArray(VOCABULARY);  // thứ tự câu hỏi ngẫu nhiên
  return words.map(correct => {
    // Với mỗi correct word, pick 3 distractor random khác
    const others = VOCABULARY.filter(w => w.word !== correct.word);
    const distractors = shuffleArray(others).slice(0, 3);
    const choices = shuffleArray([correct, ...distractors]);
    return { correct, choices };
  });
}

/**
 * Lấy đường dẫn audio đầy đủ cho 1 entry.
 */
function getAudioPath(entry) {
  return AUDIO_BASE_PATH + entry.audio;
}
