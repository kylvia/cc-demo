import { useState, useEffect } from 'react';
import { Word, StudyMode } from '../types';
import '../styles/Card.css';

interface FlashCardProps {
  word: Word;
  studyMode: StudyMode;
  showPronunciation?: boolean;
  showExample?: boolean;
  autoFlip?: boolean;
  flipDelay?: number;
  onFlip?: (isFlipped: boolean) => void;
  onClick?: () => void;
}

export default function FlashCard({
  word,
  studyMode,
  showPronunciation = true,
  showExample = false,
  autoFlip = false,
  flipDelay = 3,
  onFlip,
  onClick
}: FlashCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  // 自动翻转逻辑
  useEffect(() => {
    if (autoFlip && flipDelay > 0) {
      const timer = setTimeout(() => {
        handleFlip();
      }, flipDelay * 1000);

      return () => clearTimeout(timer);
    }
  }, [autoFlip, flipDelay, word.id]);

  // 每次换卡片时重置翻转状态
  useEffect(() => {
    setIsFlipped(false);
  }, [word.id]);

  const handleFlip = () => {
    const newFlippedState = !isFlipped;
    setIsFlipped(newFlippedState);
    onFlip?.(newFlippedState);
  };

  const handleClick = () => {
    handleFlip();
    onClick?.();
  };

  // 根据学习模式确定正面和背面内容
  const getFrontContent = () => {
    if (studyMode === StudyMode.MEANING_TO_WORD) {
      // 释义→单词模式：正面显示释义
      return (
        <>
          <div className="flashcard-meaning">{word.meaning}</div>
          {showExample && word.example && (
            <div className="flashcard-example">"{word.example}"</div>
          )}
        </>
      );
    } else {
      // 单词→释义模式：正面显示单词
      return (
        <>
          <div className="flashcard-word">{word.word}</div>
          {showPronunciation && word.pronunciation && (
            <div className="flashcard-pronunciation">{word.pronunciation}</div>
          )}
        </>
      );
    }
  };

  const getBackContent = () => {
    if (studyMode === StudyMode.MEANING_TO_WORD) {
      // 释义→单词模式：背面显示单词
      return (
        <>
          <div className="flashcard-word">{word.word}</div>
          {showPronunciation && word.pronunciation && (
            <div className="flashcard-pronunciation">{word.pronunciation}</div>
          )}
          {showExample && word.example && (
            <div className="flashcard-example">"{word.example}"</div>
          )}
        </>
      );
    } else {
      // 单词→释义模式：背面显示释义
      return (
        <>
          <div className="flashcard-meaning">{word.meaning}</div>
          {showExample && word.example && (
            <div className="flashcard-example">"{word.example}"</div>
          )}
        </>
      );
    }
  };

  const getHintText = () => {
    if (autoFlip) {
      return `${flipDelay}秒后自动翻转`;
    }
    return '点击翻转卡片';
  };

  return (
    <div className="flashcard">
      <div 
        className={`flashcard-inner ${isFlipped ? 'flipped' : ''}`}
        onClick={handleClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClick();
          }
        }}
        tabIndex={0}
        role="button"
        aria-label={`单词卡片: ${word.word} - ${word.meaning}${isFlipped ? ' (已翻转)' : ' (未翻转)'}`}
        aria-pressed={isFlipped}
      >
        {/* 卡片正面 */}
        <div className="flashcard-front">
          {getFrontContent()}
          {!isFlipped && <div className="flashcard-hint">{getHintText()}</div>}
        </div>

        {/* 卡片背面 */}
        <div className="flashcard-back">
          {getBackContent()}
          <div className="flashcard-hint">点击继续学习</div>
        </div>
      </div>
    </div>
  );
}