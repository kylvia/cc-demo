// 单词卡片接口
export interface Word {
  id: string;
  word: string;           // 英文单词
  meaning: string;        // 中文释义
  pronunciation?: string; // 音标（可选）
  example?: string;       // 例句（可选）
  createdAt: string;     // 创建时间 ISO 8601
  updatedAt: string;     // 更新时间 ISO 8601
}

// 学习统计接口
export interface Statistics {
  totalWords: number;           // 总单词数
  studiedWords: number;         // 已学习单词数  
  correctAnswers: number;       // 正确答案数
  incorrectAnswers: number;     // 错误答案数
  accuracy: number;             // 准确率 (0-100)
  currentStreak: number;        // 当前连续正确数
  bestStreak: number;           // 最佳连续正确数
  lastStudiedAt?: string;       // 最后学习时间
}

// 学习会话接口
export interface StudySession {
  id: string;
  wordIds: string[];           // 本次会话的单词ID列表
  currentIndex: number;        // 当前单词索引
  mode: StudyMode;            // 学习模式
  startedAt: string;          // 会话开始时间
  endedAt?: string;           // 会话结束时间
  results: StudyResult[];     // 答题结果
}

// 学习模式枚举
export enum StudyMode {
  WORD_TO_MEANING = 'word-to-meaning',    // 单词 -> 释义
  MEANING_TO_WORD = 'meaning-to-word',    // 释义 -> 单词
  RANDOM = 'random'                        // 随机混合
}

// 答题结果接口
export interface StudyResult {
  wordId: string;
  isCorrect: boolean;
  timeSpent: number;          // 答题耗时（秒）
  answeredAt: string;         // 答题时��
}

// 应用状态接口
export interface AppState {
  words: Word[];
  statistics: Statistics;
  currentSession?: StudySession;
  settings: AppSettings;
}

// 应用设置接口
export interface AppSettings {
  studyMode: StudyMode;
  showPronunciation: boolean;  // 是否显示音标
  showExample: boolean;        // 是否显示例句
  autoFlip: boolean;           // 自动翻转卡片
  flipDelay: number;           // 自动翻转延迟（秒）
}

// 本地存储键名
export const STORAGE_KEYS = {
  WORDS: 'wordcard_words',
  STATISTICS: 'wordcard_statistics', 
  SETTINGS: 'wordcard_settings',
  CURRENT_SESSION: 'wordcard_current_session'
} as const;