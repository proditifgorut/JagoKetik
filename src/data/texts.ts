import { DifficultyLevel, Language } from '../types';

export const typingTexts: Record<Language, Record<DifficultyLevel, string[]>> = {
  en: {
    beginner: [
      'The quick brown fox jumps over the lazy dog.',
      'A journey of a thousand miles begins with a single step.',
      'Practice makes perfect when learning new skills.',
      'Typing fast requires patience and dedication.',
      'Start slow and focus on accuracy first.',
    ],
    intermediate: [
      'The advancement of technology has revolutionized the way we communicate and work in modern society.',
      'Consistent practice and proper technique are essential for developing excellent typing skills over time.',
      'Learning to type without looking at the keyboard significantly improves both speed and efficiency.',
      'Professional typists can achieve remarkable speeds while maintaining high levels of accuracy.',
      'Muscle memory develops through repetition and helps fingers find the correct keys automatically.',
    ],
    advanced: [
      'Mastering the art of touch typing requires dedication, practice, and a systematic approach to developing muscle memory across all finger positions on the keyboard layout.',
      'The implementation of proper ergonomic techniques while typing can significantly reduce strain and prevent repetitive stress injuries during extended typing sessions.',
      'Advanced typists often utilize specialized keyboard layouts and shortcuts to maximize their productivity and efficiency in professional environments.',
      'Understanding the relationship between typing speed, accuracy, and comprehension is crucial for achieving optimal performance in various typing scenarios.',
      'Professional transcriptionists and data entry specialists must maintain exceptional typing speeds while ensuring near-perfect accuracy throughout their work.',
    ],
    expert: [
      'The phenomenological approach to understanding human consciousness explores the intricate relationship between subjective experience and objective reality through systematic examination.',
      'Quantum entanglement demonstrates that particles can exhibit correlations that transcend classical physics explanations, challenging our fundamental understanding of reality and causation.',
      'The implementation of sophisticated algorithms in machine learning systems requires careful consideration of computational complexity, scalability, and optimization strategies.',
      'Neuroplasticity research has revealed that the human brain possesses remarkable adaptability, continuously reorganizing neural pathways in response to experience and environmental stimuli.',
      'The intersection of artificial intelligence and ethics presents complex challenges regarding autonomy, responsibility, and the potential consequences of autonomous decision-making systems.',
    ],
  },
  id: {
    beginner: [
      'Kucing itu duduk di atas tikar dan melihat ke luar jendela.',
      'Hari ini cuaca sangat cerah dan udaranya terasa sejuk.',
      'Belajar hal baru setiap hari membuat pikiran tetap tajam.',
      'Saya suka membaca buku di waktu luang saya.',
      'Makan buah dan sayur baik untuk kesehatan tubuh.',
    ],
    intermediate: [
      'Pendidikan adalah kunci untuk membuka pintu menuju masa depan yang lebih baik bagi semua orang.',
      'Dengan kerja keras dan tekad yang kuat, kita bisa mencapai semua impian dan cita-cita kita.',
      'Menjaga kebersihan lingkungan adalah tanggung jawab kita bersama untuk generasi mendatang.',
      'Indonesia memiliki kekayaan budaya dan alam yang sangat beragam dan mempesona.',
      'Teknologi informasi berkembang sangat pesat dan mengubah cara kita hidup dan bekerja.',
    ],
    advanced: [
      'Globalisasi telah membawa perubahan signifikan dalam struktur ekonomi dunia, menciptakan peluang baru sekaligus tantangan yang kompleks bagi negara-negara berkembang.',
      'Diversifikasi portofolio investasi merupakan strategi manajemen risiko yang krusial untuk meminimalkan potensi kerugian akibat volatilitas pasar finansial.',
      'Pentingnya literasi digital di era modern tidak dapat diremehkan, karena kemampuan untuk mengevaluasi informasi secara kritis menjadi semakin vital.',
      'Pembangunan berkelanjutan mensyaratkan keseimbangan antara pertumbuhan ekonomi, keadilan sosial, dan pelestarian lingkungan untuk kesejahteraan jangka panjang.',
      'Transformasi digital dalam sektor pemerintahan bertujuan untuk meningkatkan efisiensi, transparansi, dan kualitas layanan publik bagi seluruh warga negara.',
    ],
    expert: [
      'Analisis diskursus kritis sering digunakan untuk membongkar ideologi tersembunyi dan hubungan kekuasaan yang terinternalisasi dalam teks dan praktik komunikatif.',
      'Paradigma komputasi kuantum menjanjikan revolusi dalam pemecahan masalah optimisasi kompleks yang tidak dapat diselesaikan oleh komputer klasik dalam waktu yang wajar.',
      'Epistemologi konstruktivis sosial berpendapat bahwa pengetahuan tidak ditemukan tetapi dibangun secara kolektif melalui interaksi sosial dan interpretasi bersama.',
      'Dalam bidang neurosains kognitif, sinkronisasi osilasi saraf dianggap sebagai mekanisme fundamental untuk integrasi informasi di berbagai area otak yang terdistribusi.',
      'Konvergensi antara bioteknologi dan nanoteknologi membuka jalan bagi pengembangan sistem pengiriman obat yang sangat tertarget dan diagnostik molekuler yang presisi.',
    ],
  },
};

export const getRandomText = (level: DifficultyLevel, lang: Language): string => {
  const texts = typingTexts[lang][level];
  return texts[Math.floor(Math.random() * texts.length)];
};
