'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import './TrueFocus.css';

const CORNERS = ['top-left', 'top-right', 'bottom-left', 'bottom-right'];
const SMOOTH_CSS = 'cubic-bezier(0.65, 0, 0.35, 1)';
const SPRING_CSS = 'cubic-bezier(0.34, 1.56, 0.64, 1)';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const TrueFocus = ({
  sentence = 'True Focus',
  separator = ' ',
  manualMode = false,
  focusStyle = 'brackets',
  order = 'sequential',
  easing = 'smooth',
  blurAmount = 5,
  focusScale = 1,
  borderColor = 'green',
  highlightColor,
  glowColor = 'transparent',
  animationDuration = 0.5,
  pauseBetweenAnimations = 1,
  cornerSize = 16,
  borderWidth = 3,
  frameGap = 10,
  unfocusedOpacity = 1
}) => {
  const words = sentence.split(separator).filter(Boolean);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [focusRect, setFocusRect] = useState(null);
  const containerRef = useRef(null);
  const wordRefs = useRef([]);
  const reduceMotion = useReducedMotion();

  const activeIndex = words.length ? currentIndex % words.length : 0;
  const spring = easing === 'spring';
  const duration = Math.max(0.05, animationDuration);
  const frameEase = spring ? SPRING_CSS : SMOOTH_CSS;

  useEffect(() => {
    if (manualMode || reduceMotion || words.length < 2) return;
    const interval = setInterval(
      () => {
        const roll = Math.random();
        setCurrentIndex(prev => {
          const current = prev % words.length;
          if (order !== 'random') return (current + 1) % words.length;
          const next = Math.floor(roll * (words.length - 1));
          return next >= current ? next + 1 : next;
        });
      },
      (animationDuration + pauseBetweenAnimations) * 1000
    );
    return () => clearInterval(interval);
  }, [manualMode, reduceMotion, animationDuration, pauseBetweenAnimations, words.length, order]);

  useIsomorphicLayoutEffect(() => {
    const container = containerRef.current;
    const word = wordRefs.current[activeIndex];
    if (!container || !word) return;

    const measure = () => {
      const next = { x: word.offsetLeft, y: word.offsetTop, width: word.offsetWidth, height: word.offsetHeight };
      setFocusRect(prev =>
        prev && prev.x === next.x && prev.y === next.y && prev.width === next.width && prev.height === next.height
          ? prev
          : next
      );
    };

    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    wordRefs.current.forEach(node => node && observer.observe(node));
    return () => observer.disconnect();
  }, [activeIndex, sentence, separator]);

  // With reduced motion the text stays still and fully sharp.
  const frame = !reduceMotion && focusRect && {
    x: focusRect.x - (focusRect.width * (focusScale - 1)) / 2,
    y: focusRect.y - (focusRect.height * (focusScale - 1)) / 2,
    width: focusRect.width * focusScale,
    height: focusRect.height * focusScale
  };

  const corners = frame && {
    'top-left': { x: frame.x - frameGap, y: frame.y - frameGap },
    'top-right': { x: frame.x + frame.width + frameGap - cornerSize, y: frame.y - frameGap },
    'bottom-left': { x: frame.x - frameGap, y: frame.y + frame.height + frameGap - cornerSize },
    'bottom-right': {
      x: frame.x + frame.width + frameGap - cornerSize,
      y: frame.y + frame.height + frameGap - cornerSize
    }
  };

  const shapes = frame && {
    box: {
      x: frame.x - frameGap,
      y: frame.y - frameGap,
      width: frame.width + frameGap * 2,
      height: frame.height + frameGap * 2
    },
    underline: {
      x: frame.x,
      y: frame.y + frame.height + frameGap * 0.4,
      width: frame.width,
      height: borderWidth
    },
    highlight: {
      x: frame.x - frame.height * 0.14,
      y: frame.y + frame.height * 0.04,
      width: frame.width + frame.height * 0.28,
      height: frame.height * 0.92
    }
  };

  const frameStyle = {
    '--border-color': borderColor,
    '--highlight-color': `color-mix(in srgb, ${highlightColor ?? borderColor} 30%, transparent)`,
    '--glow-color': glowColor,
    '--corner-size': `${cornerSize}px`,
    '--border-width': `${borderWidth}px`
  };

  const shapeTransition = `transform ${duration}s ${frameEase}, width ${duration}s ${frameEase}, height ${duration}s ${frameEase}`;

  return (
    <span className="focus-container" ref={containerRef} style={frameStyle}>
      {focusStyle === 'highlight' && shapes && (
        <span
          className="focus-highlight"
          aria-hidden="true"
          style={{
            width: shapes.highlight.width,
            height: shapes.highlight.height,
            transform: `translate3d(${shapes.highlight.x}px, ${shapes.highlight.y}px, 0)`,
            transition: shapeTransition
          }}
        />
      )}

      {words.map((word, index) => {
        const isActive = reduceMotion || index === activeIndex;
        return (
          <span
            key={index}
            ref={el => {
              wordRefs.current[index] = el;
            }}
            className={`focus-word ${manualMode ? 'manual' : ''} ${isActive && !manualMode ? 'active' : ''}`}
            style={{
              filter: `blur(${isActive ? 0 : blurAmount}px)`,
              opacity: isActive ? 1 : unfocusedOpacity,
              transform: focusScale !== 1 ? `scale(${isActive ? focusScale : 1})` : undefined,
              transition: `filter ${duration}s ease, opacity ${duration}s ease, transform ${duration}s ${frameEase}`
            }}
            onMouseEnter={() => {
              if (manualMode) setCurrentIndex(index);
            }}
          >
            {word}{' '}
          </span>
        );
      })}

      {shapes && corners && focusStyle !== 'highlight' && (
        <span className="focus-frame" aria-hidden="true">
          {focusStyle === 'box' && (
            <span
              className="focus-box"
              style={{
                width: shapes.box.width,
                height: shapes.box.height,
                transform: `translate3d(${shapes.box.x}px, ${shapes.box.y}px, 0)`,
                transition: shapeTransition
              }}
            />
          )}
          {focusStyle === 'underline' && (
            <span
              className="focus-underline"
              style={{
                width: shapes.underline.width,
                height: shapes.underline.height,
                transform: `translate3d(${shapes.underline.x}px, ${shapes.underline.y}px, 0)`,
                transition: shapeTransition
              }}
            />
          )}
          {focusStyle !== 'box' &&
            focusStyle !== 'underline' &&
            CORNERS.map(corner => (
              <span
                key={corner}
                className={`corner ${corner}`}
                style={{
                  transform: `translate3d(${corners[corner].x}px, ${corners[corner].y}px, 0)`,
                  transition: `transform ${duration}s ${frameEase}`
                }}
              />
            ))}
        </span>
      )}
    </span>
  );
};

export default TrueFocus;
