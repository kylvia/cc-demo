import { Word, Statistics, AppSettings, StudySession, StudyMode, STORAGE_KEYS } from '../types';

// 默认统计数据
const defaultStatistics: Statistics = {
  totalWords: 0,
  studiedWords: 0,
  correctAnswers: 0,
  incorrectAnswers: 0,
  accuracy: 0,
  currentStreak: 0,
  bestStreak: 0,
  lastStudiedAt: undefined
};

// 默认应用设置
const defaultSettings: AppSettings = {
  studyMode: StudyMode.WORD_TO_MEANING,
  showPronunciation: true,
  showExample: false,
  autoFlip: false,
  flipDelay: 3
};

// 通用的localStorage操作函数
function getItem<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    if (item === null) return defaultValue;
    return JSON.parse(item);
  } catch (error) {
    console.error(`Error reading ${key} from localStorage:`, error);
    return defaultValue;
  }
}

function setItem<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error writing ${key} to localStorage:`, error);
  }
}

function removeItem(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing ${key} from localStorage:`, error);
  }
}

// 单词相关存储操作
export const wordStorage = {
  // 获取所有单词
  getWords(): Word[] {
    return getItem<Word[]>(STORAGE_KEYS.WORDS, []);
  },

  // 保存所有单词
  saveWords(words: Word[]): void {
    setItem(STORAGE_KEYS.WORDS, words);
  },

  // 添加单词
  addWord(word: Word): void {
    const words = this.getWords();
    words.push(word);
    this.saveWords(words);
  },

  // 更新单词
  updateWord(wordId: string, updates: Partial<Word>): void {
    const words = this.getWords();
    const index = words.findIndex(w => w.id === wordId);
    if (index !== -1) {
      words[index] = { ...words[index], ...updates, updatedAt: new Date().toISOString() };
      this.saveWords(words);
    }
  },

  // 删除单词
  deleteWord(wordId: string): void {
    const words = this.getWords();
    const filteredWords = words.filter(w => w.id !== wordId);
    this.saveWords(filteredWords);
  }
};

// 统计数据相关存储操作
export const statisticsStorage = {
  // 获取统计数据
  getStatistics(): Statistics {
    return getItem<Statistics>(STORAGE_KEYS.STATISTICS, defaultStatistics);
  },

  // 保存统计数据
  saveStatistics(statistics: Statistics): void {
    setItem(STORAGE_KEYS.STATISTICS, statistics);
  },

  // 更新统计数据
  updateStatistics(updates: Partial<Statistics>): void {
    const current = this.getStatistics();
    const updated = { ...current, ...updates };
    this.saveStatistics(updated);
  }
};

// 设置相关存储操作
export const settingsStorage = {
  // 获取应用设置
  getSettings(): AppSettings {
    return getItem<AppSettings>(STORAGE_KEYS.SETTINGS, defaultSettings);
  },

  // 保存应用设置
  saveSettings(settings: AppSettings): void {
    setItem(STORAGE_KEYS.SETTINGS, settings);
  },

  // 更新部分设置
  updateSettings(updates: Partial<AppSettings>): void {
    const current = this.getSettings();
    const updated = { ...current, ...updates };
    this.saveSettings(updated);
  }
};

// 学习会话相关存储操作
export const sessionStorage = {
  // 获取当前会话
  getCurrentSession(): StudySession | null {
    return getItem<StudySession | null>(STORAGE_KEYS.CURRENT_SESSION, null);
  },

  // 保存当前会话
  saveCurrentSession(session: StudySession): void {
    setItem(STORAGE_KEYS.CURRENT_SESSION, session);
  },

  // 清除当前会话
  clearCurrentSession(): void {
    removeItem(STORAGE_KEYS.CURRENT_SESSION);
  }
};

// 数据初始化和清理操作
export const storageUtils = {
  // 清空所有数据
  clearAll(): void {
    Object.values(STORAGE_KEYS).forEach(key => {
      removeItem(key);
    });
  },

  // 导出所有数据
  exportData(): string {
    const data = {
      words: wordStorage.getWords(),
      statistics: statisticsStorage.getStatistics(),
      settings: settingsStorage.getSettings(),
      exportedAt: new Date().toISOString()
    };
    return JSON.stringify(data, null, 2);
  },

  // 导入数据
  importData(jsonString: string): boolean {
    try {
      const data = JSON.parse(jsonString);
      
      if (data.words && Array.isArray(data.words)) {
        wordStorage.saveWords(data.words);
      }
      
      if (data.statistics) {
        statisticsStorage.saveStatistics(data.statistics);
      }
      
      if (data.settings) {
        settingsStorage.saveSettings(data.settings);
      }
      
      return true;
    } catch (error) {
      console.error('Error importing data:', error);
      return false;
    }
  },

  // 获取存储使用情况
  getStorageInfo(): { used: number; available: number } {
    let used = 0;
    Object.values(STORAGE_KEYS).forEach(key => {
      const item = localStorage.getItem(key);
      if (item) {
        used += item.length;
      }
    });

    // localStorage通常有5MB限制
    const available = 5 * 1024 * 1024 - used;
    
    return { used, available };
  }
};