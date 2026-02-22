export interface User {
  id: string;
  name: string;
  email: string;
  school: string;
  chapter: string;
  location: string;
  role: 'member' | 'officer' | 'president' | 'advisor';
  avatarUrl: string;
  bio: string;
  stats: {
    events: number;
    awards: number;
    points: number;
    connections: number;
  };
}

export interface FBLAEvent {
  id: string;
  title: string;
  type: 'competition' | 'meeting' | 'deadline' | 'conference';
  startDate: string;
  endDate?: string;
  location?: string;
  description: string;
  isRegistered: boolean;
  daysAway: number;
  rubricUrl?: string;
}

export interface Post {
  id: string;
  author: User;
  content: string;
  imageUrl?: string;
  likes: number;
  comments: number;
  isLiked: boolean;
  isBookmarked: boolean;
  createdAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  isMe: boolean;
}

export interface Conversation {
  id: string;
  participants: User[];
  lastMessage: string;
  lastMessageTime: string;
  isUnread: boolean;
  isPinned: boolean;
  isGroup: boolean;
  groupName?: string;
  messages: Message[];
}
