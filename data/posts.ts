import { Post } from '../constants/types';
import { mockUsers } from './users';

export const mockPosts: Post[] = [
  {
    id: 'p1',
    author: mockUsers[0], // Reyansh - President
    content: '📋 Reminder: Our next chapter meeting is this Thursday at 3:30 PM in Room 170! We\'ll be discussing SLC preparation strategies and assigning practice sessions. All members are encouraged to attend. See you there!',
    likes: 24,
    comments: 8,
    isLiked: false,
    isBookmarked: false,
    createdAt: '2h ago',
  },
  {
    id: 'p2',
    author: mockUsers[5], // Mrs. Williams - Advisor
    content: 'Great news! SLC registration is now officially open for Washington State. The conference will be held April 21-24 in Spokane. Please submit your event selections by March 15. Links and resources have been shared in the chapter portal.',
    imageUrl: 'https://picsum.photos/seed/slc-announcement/600/300',
    likes: 42,
    comments: 15,
    isLiked: true,
    isBookmarked: true,
    createdAt: '5h ago',
  },
  {
    id: 'p3',
    author: mockUsers[1], // Sophia - VP
    content: 'Quick tip for competition prep: Practice your presentation in front of a mirror AND record yourself. Watching the playback helps you catch filler words and nervous habits you didn\'t notice. Good luck to everyone competing at Regionals! 💪',
    likes: 31,
    comments: 6,
    isLiked: false,
    isBookmarked: true,
    createdAt: '1d ago',
  },
  {
    id: 'p4',
    author: mockUsers[2], // Marcus - Secretary
    content: 'Our chapter community service event at the Spokane Food Bank was a huge success! We packed over 500 meal boxes and had an amazing turnout. Thank you to everyone who volunteered! #FBLALeaders #CommunityService',
    imageUrl: 'https://picsum.photos/seed/community-service/600/400',
    likes: 56,
    comments: 12,
    isLiked: true,
    isBookmarked: false,
    createdAt: '2d ago',
  },
  {
    id: 'p5',
    author: mockUsers[5], // Mrs. Williams - Advisor
    content: 'I\'ve uploaded the updated Competitive Events Study Guide and dress code resources to our shared drive. Make sure to review the rubric for your specific events before Regionals. Reach out if you have any questions!',
    likes: 18,
    comments: 4,
    isLiked: false,
    isBookmarked: false,
    createdAt: '3d ago',
  },
  {
    id: 'p6',
    author: mockUsers[6], // Aisha - Riverside President
    content: 'Just got back from the FBLA Regional Leadership Conference and I\'m so inspired! The keynote on entrepreneurship in the digital age was incredible. Can\'t wait to bring these ideas back to our chapter. Who else was there? 🎤',
    imageUrl: 'https://picsum.photos/seed/conference/600/350',
    likes: 38,
    comments: 9,
    isLiked: false,
    isBookmarked: false,
    createdAt: '4d ago',
  },
];
