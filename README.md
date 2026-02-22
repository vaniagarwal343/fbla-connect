# FBLA Connect

A mobile application built for the FBLA (Future Business Leaders of America) Mobile Application Development competitive event. FBLA Connect serves as the official member engagement app, helping students stay connected, informed, and engaged with FBLA events and community.

## Topic

**Design the Future of Member Engagement** — This app addresses all five required features: member profiles, event calendar, access to FBLA resources/documents, a news feed with announcements, and integration with chapter social media channels.

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| Expo SDK | 54 | React Native framework |
| React Native | 0.81.5 | Cross-platform mobile UI |
| TypeScript | 5.9 | Type-safe development |
| expo-router | 6.x | File-based navigation |
| react-native-calendars | 1.1314.x | Calendar component for events |
| react-native-reanimated | 4.1 | Smooth animations |
| react-native-safe-area-context | 5.6 | Safe area handling |
| react-native-screens | 4.16 | Native screen management |
| react-native-gesture-handler | 2.28 | Gesture support |
| expo-secure-store | 15.x | Secure credential storage |
| @react-native-async-storage/async-storage | 2.2 | General data persistence |
| expo-sharing | 14.x | Social media sharing |
| @expo/vector-icons (Ionicons) | 15.x | Icon library |

## Features

### 1. Member Profiles
- Personal profile with avatar, bio, school, and chapter
- Stats dashboard (events attended, awards, points, connections)
- QR code for quick networking
- Edit profile capabilities
- Achievements and competition history

### 2. Event Calendar
- Interactive monthly calendar view (react-native-calendars)
- Event cards with type indicators (competition, meeting, deadline, conference)
- "Upcoming" and "My Events" toggle filters
- Date-based filtering
- Registration/unregistration
- Event sharing via social media

### 3. FBLA Resources
- Competitive Events Guide links
- Dress code guidelines
- Study materials
- FBLA bylaws and documents
- All accessible from the Profile screen

### 4. News Feed
- Instagram-style stories row for conference highlights
- Post cards with likes, comments, bookmarks, and sharing
- Role badges for officers and advisors
- Social media share integration (expo-sharing / React Native Share API)

### 5. Social Media Integration
- **Share API**: Every post and event can be shared to any installed social app (Instagram, Twitter, Messages, etc.) via React Native's `Share` API
- **Social Platform Links**: Direct links to FBLA's Instagram, Twitter/X, and website via `Linking.openURL`
- **Stories UI Pattern**: The stories row mirrors familiar social media paradigms to increase engagement

### Additional Features
- **Chat/Messaging**: Conversation list and real-time chat UI with message bubbles
- **Member Directory**: Searchable, filterable directory with alphabetical sections
- **Input Validation**: Email format, password strength, required field validation with inline error messages
- **Accessibility**: `accessibilityLabel` props on all interactive elements, WCAG AA contrast ratios

## Architecture

- **Navigation**: File-based routing with expo-router (bottom tab bar with 5 tabs)
- **State Management**: React Context + `useReducer` for global auth and data state
- **Data Layer**: Mock JSON data with TypeScript interfaces — no backend required
- **Component Architecture**: Reusable UI component library (Button, Card, Avatar, Badge, SearchBar, TabToggle) with feature-specific components
- **Design System**: Consistent color tokens, typography scale, and spacing (4px grid)

## Project Structure

```
app/              # Screens (expo-router file-based routing)
  (auth)/         # Login & signup screens
  (tabs)/         # Main tab screens (Home, Chat, Events, Directory, Profile)
components/       # Reusable components
  ui/             # UI primitives (Button, Card, Avatar, etc.)
  feed/           # News feed components
  events/         # Event components
  chat/           # Chat components
  directory/      # Directory components
context/          # React Context providers (Auth, Data)
data/             # Mock data (users, posts, events, conversations)
constants/        # Design tokens (colors, typography, types)
assets/           # Images and icons
```

## Running the App

```bash
# Install dependencies
npm install

# Start Expo development server
npx expo start

# Run on iOS Simulator
npx expo start --ios

# Run on Android Emulator
npx expo start --android
```

## Attribution

- **Icons**: Ionicons via `@expo/vector-icons` (MIT License)
- **Calendar**: `react-native-calendars` by Wix (MIT License)
- **Placeholder Images**: [Lorem Picsum](https://picsum.photos/) (free to use)
- **FBLA Logo**: Used with permission for FBLA competition purposes only
- **Framework**: [Expo](https://expo.dev/) (MIT License)

## Copyright

Copyright 2026. All rights reserved. Built for the FBLA Mobile Application Development competitive event.

FBLA logo and branding are trademarks of Future Business Leaders of America, Inc. Used with permission for competition purposes.
