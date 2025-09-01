import FlashCard from './components/FlashCard';
import { createWordsFromDefaults } from './data/vocabulary';
import { StudyMode } from './types';

function App() {
  // 获取第一个测试单词
  const words = createWordsFromDefaults();
  const testWord = words[0];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          WordCard
        </h1>
        <p className="text-lg text-gray-600">
          英语单词记忆卡片应用
        </p>
      </div>

      {/* 闪卡组件测试 */}
      <div className="w-full max-w-md">
        <FlashCard
          word={testWord}
          studyMode={StudyMode.WORD_TO_MEANING}
          showPronunciation={true}
          showExample={false}
          onFlip={(isFlipped) => console.log('Card flipped:', isFlipped)}
        />
      </div>

      <div className="mt-8 text-center">
        <p className="text-sm text-gray-500">
          点击卡片查看翻转效果
        </p>
      </div>
    </div>
  );
}

export default App;