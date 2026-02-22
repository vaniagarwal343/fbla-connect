import { Conversation } from '../constants/types';
import { mockUsers } from './users';

export const mockConversations: Conversation[] = [
  {
    id: 'c1',
    participants: [mockUsers[0], mockUsers[5]], // Reyansh & Mrs. Williams
    lastMessage: 'Don\'t forget to submit your SLC registration by Friday!',
    lastMessageTime: '10:30 AM',
    isUnread: true,
    isPinned: true,
    isGroup: false,
    messages: [
      { id: 'm1', senderId: 'u6', text: 'Hi Reyansh, how is the Business Plan preparation going?', timestamp: '9:15 AM', isMe: false },
      { id: 'm2', senderId: 'u1', text: 'It\'s going great! We finalized the financial projections yesterday.', timestamp: '9:22 AM', isMe: true },
      { id: 'm3', senderId: 'u6', text: 'Excellent work! Make sure to practice the presentation portion too.', timestamp: '9:45 AM', isMe: false },
      { id: 'm4', senderId: 'u1', text: 'Will do! We have a practice session scheduled for Wednesday.', timestamp: '10:00 AM', isMe: true },
      { id: 'm5', senderId: 'u6', text: 'Don\'t forget to submit your SLC registration by Friday!', timestamp: '10:30 AM', isMe: false },
    ],
  },
  {
    id: 'c2',
    participants: [mockUsers[0], mockUsers[1]], // Reyansh & Sophia
    lastMessage: 'Can you review the meeting agenda I drafted?',
    lastMessageTime: '9:15 AM',
    isUnread: true,
    isPinned: false,
    isGroup: false,
    messages: [
      { id: 'm1', senderId: 'u2', text: 'Hey! I just finished drafting the agenda for Thursday\'s meeting.', timestamp: '8:30 AM', isMe: false },
      { id: 'm2', senderId: 'u1', text: 'Awesome, send it over!', timestamp: '8:45 AM', isMe: true },
      { id: 'm3', senderId: 'u2', text: 'Can you review the meeting agenda I drafted?', timestamp: '9:15 AM', isMe: false },
    ],
  },
  {
    id: 'c3',
    participants: [mockUsers[0], mockUsers[2], mockUsers[4]], // Reyansh, Marcus, David
    lastMessage: 'I updated the slide deck with the new data',
    lastMessageTime: 'Yesterday',
    isUnread: false,
    isPinned: false,
    isGroup: true,
    groupName: 'Business Plan Team',
    messages: [
      { id: 'm1', senderId: 'u3', text: 'Team, we need to finalize the market research section.', timestamp: '3:00 PM', isMe: false },
      { id: 'm2', senderId: 'u1', text: 'I\'ll handle the competitor analysis part.', timestamp: '3:15 PM', isMe: true },
      { id: 'm3', senderId: 'u5', text: 'I can work on the financial forecasts tonight.', timestamp: '3:30 PM', isMe: false },
      { id: 'm4', senderId: 'u3', text: 'I updated the slide deck with the new data', timestamp: '6:45 PM', isMe: false },
    ],
  },
  {
    id: 'c4',
    participants: [mockUsers[0], mockUsers[3]], // Reyansh & Emily
    lastMessage: 'Thanks for the study resources!',
    lastMessageTime: 'Yesterday',
    isUnread: false,
    isPinned: false,
    isGroup: false,
    messages: [
      { id: 'm1', senderId: 'u4', text: 'Hi! I\'m preparing for Intro to Business and could use some tips.', timestamp: '2:00 PM', isMe: false },
      { id: 'm2', senderId: 'u1', text: 'Sure! I\'d recommend starting with the FBLA study guides on the website.', timestamp: '2:15 PM', isMe: true },
      { id: 'm3', senderId: 'u4', text: 'Thanks for the study resources!', timestamp: '2:30 PM', isMe: false },
    ],
  },
  {
    id: 'c5',
    participants: [mockUsers[0], mockUsers[4]], // Reyansh & David
    lastMessage: 'Good luck at regionals! 🍀',
    lastMessageTime: 'Mon',
    isUnread: false,
    isPinned: false,
    isGroup: false,
    messages: [
      { id: 'm1', senderId: 'u5', text: 'Hey, are you competing in Public Speaking at Regionals?', timestamp: '11:00 AM', isMe: false },
      { id: 'm2', senderId: 'u1', text: 'No, I\'m doing Business Plan. You?', timestamp: '11:20 AM', isMe: true },
      { id: 'm3', senderId: 'u5', text: 'Impromptu Speaking! A bit nervous but excited.', timestamp: '11:35 AM', isMe: false },
      { id: 'm4', senderId: 'u1', text: 'Good luck at regionals! 🍀', timestamp: '11:40 AM', isMe: true },
    ],
  },
  {
    id: 'c6',
    participants: [mockUsers[0], mockUsers[6]], // Reyansh & Aisha
    lastMessage: 'Would love to collaborate on a workshop idea',
    lastMessageTime: 'Feb 15',
    isUnread: false,
    isPinned: false,
    isGroup: false,
    messages: [
      { id: 'm1', senderId: 'u7', text: 'Hi Reyansh! I saw your chapter\'s community service post. Impressive work!', timestamp: '4:00 PM', isMe: false },
      { id: 'm2', senderId: 'u1', text: 'Thanks Aisha! Your chapter does great work too.', timestamp: '4:30 PM', isMe: true },
      { id: 'm3', senderId: 'u7', text: 'Would love to collaborate on a workshop idea', timestamp: '5:00 PM', isMe: false },
    ],
  },
];
