
import React from 'react';

interface ChordRendererProps {
  lyrics: string;
  transpose: number;
}

const chords = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const chordsFlat = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];

const transposeChord = (chordStr: string, semitones: number) => {
  return chordStr.replace(/[A-G][b#]?/g, (match) => {
    let index = chords.indexOf(match);
    if (index === -1) index = chordsFlat.indexOf(match);
    if (index === -1) return match;
    
    let newIndex = (index + semitones) % 12;
    if (newIndex < 0) newIndex += 12;
    return chords[newIndex];
  });
};

const ChordRenderer: React.FC<ChordRendererProps> = ({ lyrics, transpose }) => {
  const lines = lyrics.trim().split('\n');

  const renderLine = (line: string, index: number) => {
    const parts = line.split(/(\[[A-G][b#]?[m]?[maj7]?[0-9]?\])/g);
    const hasChords = line.match(/\[.*?\]/);

    if (!hasChords) {
      return <div key={index} className="mb-4 text-gray-700 dark:text-gray-400 min-h-[1.5em]">{line}</div>;
    }

    return (
      <div key={index} className="mb-6 leading-[3.5em]">
        {parts.map((part, pIdx) => {
          const isChord = part.startsWith('[') && part.endsWith(']');
          if (isChord) {
            const rawChord = part.slice(1, -1);
            const transposed = transpose !== 0 ? transposeChord(rawChord, transpose) : rawChord;
            return (
              <span key={pIdx} className="chord text-blue-600 dark:text-blue-400 font-bold font-mono text-sm relative">
                {transposed}
              </span>
            );
          }
          return <span key={pIdx} className="text-gray-800 dark:text-gray-100 whitespace-pre">{part}</span>;
        })}
      </div>
    );
  };

  return (
    <div className="hymn-text font-medium text-lg md:text-xl select-none">
      {lines.map((line, idx) => renderLine(line, idx))}
    </div>
  );
};

export default ChordRenderer;
