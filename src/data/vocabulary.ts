import { Word } from '../types';

// 预置的英语单词数据
export const defaultWords: Omit<Word, 'id' | 'createdAt' | 'updatedAt'>[] = [
  {
    word: 'hello',
    meaning: '你好',
    pronunciation: '/həˈloʊ/',
    example: 'Hello, how are you?'
  },
  {
    word: 'world',
    meaning: '世界',
    pronunciation: '/wɜːrld/',
    example: 'Welcome to the world of programming.'
  },
  {
    word: 'computer',
    meaning: '计算机',
    pronunciation: '/kəmˈpjuːtər/',
    example: 'I use my computer every day.'
  },
  {
    word: 'program',
    meaning: '程序',
    pronunciation: '/ˈproʊɡræm/',
    example: 'This program helps you learn English.'
  },
  {
    word: 'language',
    meaning: '语言',
    pronunciation: '/ˈlæŋɡwɪdʒ/',
    example: 'English is an international language.'
  },
  {
    word: 'study',
    meaning: '学习',
    pronunciation: '/ˈstʌdi/',
    example: 'I study English every morning.'
  },
  {
    word: 'memory',
    meaning: '记���',
    pronunciation: '/ˈmeməri/',
    example: 'Flashcards help improve your memory.'
  },
  {
    word: 'practice',
    meaning: '练习',
    pronunciation: '/ˈpræktɪs/',
    example: 'Practice makes perfect.'
  },
  {
    word: 'knowledge',
    meaning: '知识',
    pronunciation: '/ˈnɑːlɪdʒ/',
    example: 'Knowledge is power.'
  },
  {
    word: 'understand',
    meaning: '理解',
    pronunciation: '/ˌʌndərˈstænd/',
    example: 'Do you understand this concept?'
  },
  {
    word: 'improve',
    meaning: '提高',
    pronunciation: '/ɪmˈpruːv/',
    example: 'Reading helps improve your vocabulary.'
  },
  {
    word: 'vocabulary',
    meaning: '词汇',
    pronunciation: '/voʊˈkæbjəleri/',
    example: 'Building vocabulary takes time and effort.'
  },
  {
    word: 'education',
    meaning: '教育',
    pronunciation: '/ˌedʒuˈkeɪʃn/',
    example: 'Education is the key to success.'
  },
  {
    word: 'student',
    meaning: '学生',
    pronunciation: '/ˈstuːdnt/',
    example: 'Every student should work hard.'
  },
  {
    word: 'teacher',
    meaning: '老师',
    pronunciation: '/ˈtiːtʃər/',
    example: 'A good teacher inspires students.'
  },
  {
    word: 'book',
    meaning: '书',
    pronunciation: '/bʊk/',
    example: 'This book contains useful information.'
  },
  {
    word: 'read',
    meaning: '阅读',
    pronunciation: '/riːd/',
    example: 'I love to read novels.'
  },
  {
    word: 'write',
    meaning: '写',
    pronunciation: '/raɪt/',
    example: 'Please write your name here.'
  },
  {
    word: 'listen',
    meaning: '听',
    pronunciation: '/ˈlɪsn/',
    example: 'Listen carefully to the instructions.'
  },
  {
    word: 'speak',
    meaning: '说',
    pronunciation: '/spiːk/',
    example: 'Can you speak English fluently?'
  },
  {
    word: 'learn',
    meaning: '学',
    pronunciation: '/lɜːrn/',
    example: 'It\'s never too late to learn.'
  },
  {
    word: 'remember',
    meaning: '记住',
    pronunciation: '/rɪˈmembər/',
    example: 'Try to remember new words.'
  },
  {
    word: 'forget',
    meaning: '忘记',
    pronunciation: '/fərˈɡet/',
    example: 'Don\'t forget to review regularly.'
  },
  {
    word: 'review',
    meaning: '复习',
    pronunciation: '/rɪˈvjuː/',
    example: 'Review your notes before the test.'
  },
  {
    word: 'test',
    meaning: '测试',
    pronunciation: '/test/',
    example: 'The test will be next week.'
  },
  {
    word: 'success',
    meaning: '成功',
    pronunciation: '/səkˈses/',
    example: 'Hard work leads to success.'
  },
  {
    word: 'challenge',
    meaning: '挑战',
    pronunciation: '/ˈtʃælɪndʒ/',
    example: 'Learning a new language is a challenge.'
  },
  {
    word: 'goal',
    meaning: '目标',
    pronunciation: '/ɡoʊl/',
    example: 'Set a clear goal for your studies.'
  },
  {
    word: 'progress',
    meaning: '进步',
    pronunciation: '/ˈprɑːɡres/',
    example: 'You\'re making good progress.'
  },
  {
    word: 'achievement',
    meaning: '成就',
    pronunciation: '/əˈtʃiːvmənt/',
    example: 'Completing this course is a great achievement.'
  }
];

// 生成完整的Word对象
export function createWordsFromDefaults(): Word[] {
  const now = new Date().toISOString();
  
  return defaultWords.map((wordData, index) => ({
    id: `word_${index + 1}`,
    ...wordData,
    createdAt: now,
    updatedAt: now
  }));
}