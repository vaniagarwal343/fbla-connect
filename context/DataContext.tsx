import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Post, FBLAEvent, Conversation } from '../constants/types';
import { mockPosts } from '../data/posts';
import { mockEvents } from '../data/events';
import { mockConversations } from '../data/conversations';

interface DataState {
  posts: Post[];
  events: FBLAEvent[];
  conversations: Conversation[];
}

type DataAction =
  | { type: 'TOGGLE_LIKE'; payload: string }
  | { type: 'TOGGLE_BOOKMARK'; payload: string }
  | { type: 'TOGGLE_REGISTER'; payload: string }
  | { type: 'MARK_READ'; payload: string };

interface DataContextType extends DataState {
  dispatch: React.Dispatch<DataAction>;
  toggleLike: (postId: string) => void;
  toggleBookmark: (postId: string) => void;
  toggleRegister: (eventId: string) => void;
  markConversationRead: (conversationId: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

function dataReducer(state: DataState, action: DataAction): DataState {
  switch (action.type) {
    case 'TOGGLE_LIKE':
      return {
        ...state,
        posts: state.posts.map((p) =>
          p.id === action.payload
            ? { ...p, isLiked: !p.isLiked, likes: p.isLiked ? p.likes - 1 : p.likes + 1 }
            : p
        ),
      };
    case 'TOGGLE_BOOKMARK':
      return {
        ...state,
        posts: state.posts.map((p) =>
          p.id === action.payload ? { ...p, isBookmarked: !p.isBookmarked } : p
        ),
      };
    case 'TOGGLE_REGISTER':
      return {
        ...state,
        events: state.events.map((e) =>
          e.id === action.payload ? { ...e, isRegistered: !e.isRegistered } : e
        ),
      };
    case 'MARK_READ':
      return {
        ...state,
        conversations: state.conversations.map((c) =>
          c.id === action.payload ? { ...c, isUnread: false } : c
        ),
      };
    default:
      return state;
  }
}

export function DataProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(dataReducer, {
    posts: mockPosts,
    events: mockEvents,
    conversations: mockConversations,
  });

  const toggleLike = (postId: string) => dispatch({ type: 'TOGGLE_LIKE', payload: postId });
  const toggleBookmark = (postId: string) => dispatch({ type: 'TOGGLE_BOOKMARK', payload: postId });
  const toggleRegister = (eventId: string) => dispatch({ type: 'TOGGLE_REGISTER', payload: eventId });
  const markConversationRead = (conversationId: string) => dispatch({ type: 'MARK_READ', payload: conversationId });

  return (
    <DataContext.Provider value={{ ...state, dispatch, toggleLike, toggleBookmark, toggleRegister, markConversationRead }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within a DataProvider');
  return context;
}
