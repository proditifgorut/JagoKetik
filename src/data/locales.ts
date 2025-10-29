import { Language } from '../types';

export const locales: Record<Language, Record<string, string>> = {
  en: {
    // Header
    headerTitle: 'TypeMaster',
    headerSubtitle: 'Master Your Typing Speed & Accuracy',
    // Level Selection
    levelSelectionTitle: 'Choose Your Level',
    levelSelectionSubtitle: 'Select a difficulty that matches your skills. Progress through each level to become a typing master!',
    // Level Card
    targetWPM: 'Target',
    targetAccuracy: 'Accuracy',
    startPractice: 'Start Practice',
    // Typing Test
    back: 'Back',
    wpm: 'WPM',
    accuracy: 'Accuracy',
    time: 'Time',
    startTypingPlaceholder: 'Start typing here...',
    newText: 'New Text',
    textPreviewTitle: 'Text to Type:',
    startTest: 'Start Test',
    estCompletionTime: 'Estimated completion time',
    // Results
    congratulations: 'Congratulations!',
    passedLevel: 'You passed the {levelName} level!',
    keepPracticing: 'Keep Practicing!',
    gettingBetter: "You're getting better with each try!",
    wordsPerMinute: 'Words Per Minute',
    target: 'Target',
    timeTaken: 'Time Taken',
    totalChars: 'Total characters',
    correctIncorrect: 'Correct / Incorrect',
    charsTyped: 'Characters typed',
    tryAgain: 'Try Again',
    backToLevels: 'Back to Levels',
  },
  id: {
    // Header
    headerTitle: 'JagoKetik',
    headerSubtitle: 'Kuasai Kecepatan & Akurasi Mengetik Anda',
    // Level Selection
    levelSelectionTitle: 'Pilih Tingkatan Anda',
    levelSelectionSubtitle: 'Pilih tingkat kesulitan yang sesuai dengan keahlian Anda. Lewati setiap level untuk menjadi master mengetik!',
    // Level Card
    targetWPM: 'Target',
    targetAccuracy: 'Akurasi',
    startPractice: 'Mulai Latihan',
    // Typing Test
    back: 'Kembali',
    wpm: 'KPM',
    accuracy: 'Akurasi',
    time: 'Waktu',
    startTypingPlaceholder: 'Mulai mengetik di sini...',
    newText: 'Teks Baru',
    textPreviewTitle: 'Teks untuk Diketik:',
    startTest: 'Mulai Tes',
    estCompletionTime: 'Estimasi waktu selesai',
    // Results
    congratulations: 'Selamat!',
    passedLevel: 'Anda berhasil melewati level {levelName}!',
    keepPracticing: 'Terus Berlatih!',
    gettingBetter: 'Anda semakin baik di setiap percobaan!',
    wordsPerMinute: 'Kata Per Menit',
    target: 'Target',
    timeTaken: 'Waktu yang Digunakan',
    totalChars: 'Total karakter',
    correctIncorrect: 'Benar / Salah',
    charsTyped: 'Karakter diketik',
    tryAgain: 'Coba Lagi',
    backToLevels: 'Kembali ke Level',
  },
};
