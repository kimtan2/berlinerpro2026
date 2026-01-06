export type Level = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

export interface WordCard {
  id: string;
  german: string;
  russian: string;
  uzbek: string;
  examples: {
    german: string;
    russian: string;
    uzbek: string;
  }[];
  level: Level;
  category: string;
  multipleChoiceOptions?: {
    uzbek: string[];
    russian: string[];
  };
}

export interface LernPaket {
  id: string;
  title: string;
  description: string;
  lektionAngabe?: string;
  level: Level;
  words: WordCard[];
  progress?: number;
  lastScore?: number;
  lastMode?: string;
  wordsPracticed?: number;
}

export interface TopicStation {
  id: string;
  title: string;
  description: string;
  icon: string;
  lernPakete: LernPaket[];
}

export interface LevelData {
  level: Level;
  title: string;
  description: string;
  color: string;
  topicStations: TopicStation[];
  lernPakete: LernPaket[];
}

export type TabName = 'info' | 'home' | 'ich';

export interface SignUpData {
  email: string;
  password: string;
  confirmPassword: string;
  nickname: string;
  firstName: string;
  lastName: string;
  avatar: string;
  attendsBerlinerSchool: boolean;
  schoolCode?: string;
}

export interface ProfileData {
  nickname: string;
  firstName: string;
  lastName: string;
  avatar: string;
  attendsBerlinerSchool: boolean;
  schoolCode?: string;
}