# WellFit Mobile App

## Description
WellFit is a fitness tracking mobile app built with React Native and Expo. It allows users to:
- Sign up and log in securely with Firebase Authentication
- Track daily steps, water intake, and calories
- See motivational daily tips
- Browse a list of static workouts
- Log out safely

---
## Installation

1. Clone the repository or extract the zip file.
2. Install dependencies:
   npm install
3. Start the app:
   npx expo start
4. Open on:
   - Android emulator
   - iOS simulator
   - Expo Go (mobile device)
## Firebase Setup

1. Create a Firebase project.
2. Enable Email/Password authentication.
3. Update src/firebase/firebaseConfig.js with your Firebase keys:
const firebaseConfig = {
   apiKey: "AIzaSyA3RU_hRlFb0tmucB8YVrf5mybC5msN63o",
  authDomain: "wellfitnew.firebaseapp.com",
  projectId: "wellfitnew",
  storageBucket: "wellfitnew.appspot.com",
  messagingSenderId: "452854866722",
  appId: "1:452854866722:web:6fc9455733058b4dde7b7b"
};
## Features

- Signup/Login authentication
- Home screen with:
  - Steps tracker with goal & progress
  - Water and Calories stats
  - Daily motivational tip
  - Static workout list
  - Logout button
## Running the App

1. Install dependencies: npm install
2. Start Expo: npx expo start
3. Test:
   - Signup flow
   - Login flow
   - Home screen functionality
   - Logout
## Notes

- UI matches Figma designs
- Firebase authentication is fully implemented
- Steps, Daily Tip, and Workouts are functional and interactive

