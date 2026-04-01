'use client';

import { useEffect, useState } from 'react';

const sentence = ['บอกลา', 'การทำซับไตเติล', 'ที่แสนน่าเบื่อ', 'ในพริบตา'];
const colors = ['color-1', 'color-2', 'color-3', 'color-4'];

export default function SubtitleDemo() {
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => {
        if (prev >= sentence.length - 1) return -1;
        return prev + 1;
      });
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ fontSize: '2rem', marginTop: '2rem', height: '60px' }}>
      {sentence.map((word, index) => {
        const isActive = index <= activeIndex;
        // Make the active word pop with color, others dim
        return (
          <span
            key={index}
            className={`sub-word ${isActive ? `active ${colors[index % colors.length]}` : ''}`}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
}
