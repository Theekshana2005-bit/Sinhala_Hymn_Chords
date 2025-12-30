
export interface Hymn {
  id: string;
  number: number;
  title: string;
  originalTitle?: string;
  category: string;
  key: string;
  tempo: string;
  lyrics: string; // Chords embedded in [C] format
}

export interface SearchState {
  query: string;
  category: string;
}
