# AlgoArena - DSA Tracker Web Application

A comprehensive web application designed to help developers track their progress in solving Data Structures and Algorithms (DSA) problems. Built with React, TailwindCSS, and Firebase for a modern and responsive user experience.

## 🚀 Features

- **Problem Tracking**: Keep track of solved and unsolved DSA problems
- **Category Organization**: Problems organized by data structures and algorithms categories
- **Progress Dashboard**: Visual representation of your solving progress
- **Search & Filter**: Easy navigation through problems with search and filtering capabilities
- **Notes Management**: Add personal notes to problems for future reference
- **User Authentication**: Secure login and registration system
- **Real-time Updates**: Firebase integration for real-time data synchronization

## 🛠️ Tech Stack

- **Frontend**: React 18.2.0
- **Styling**: TailwindCSS 3.3.0
- **Icons**: Lucide React
- **Backend**: Firebase (Authentication, Firestore Database)
- **Build Tool**: Webpack 5.88.0
- **Package Manager**: npm

## 📋 Prerequisites

Before running this project, make sure you have:

- Node.js (version 14 or higher)
- npm (version 6 or higher)
- A Firebase project with the following services enabled:
  - Authentication
  - Firestore Database

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Sachin-Phapale/AlgoArenna.git
cd AlgoArenna
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Firebase Configuration

1. Go to the [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or use an existing one
3. Enable Authentication and Firestore Database
4. Get your Firebase configuration from Project Settings > General > Your apps
5. Create a `.env` file in the root directory and add your Firebase credentials:

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

### 4. Start the Development Server

```bash
npm start
```

The application will be available at `http://localhost:3000`

## 📁 Project Structure

```
AlgoArena/
├── public/
│   └── index.html          # Main HTML file
├── src/
│   ├── components/         # React components
│   │   ├── AuthModal.jsx
│   │   ├── CategorySidebar.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Login.jsx
│   │   ├── NotesModal.jsx
│   │   ├── ProblemCard.jsx
│   │   ├── ProblemTable.jsx
│   │   ├── ProgressSummary.jsx
│   │   ├── Register.jsx
│   │   ├── SearchFilter.jsx
│   │   └── TopicView.jsx
│   ├── data/
│   │   └── problemsData.js # Sample problems data
│   ├── App.jsx             # Main App component
│   ├── firebase.js         # Firebase configuration
│   ├── index.jsx           # React entry point
│   └── styles.css          # Global styles
├── backend/
│   └── package.json        # Backend dependencies (if any)
├── .env                    # Environment variables
├── .gitignore             # Git ignore file
├── package.json           # Project dependencies and scripts
├── tailwind.config.js     # TailwindCSS configuration
├── webpack.config.js      # Webpack configuration
└── README.md              # This file
```

## 🔧 Available Scripts

- `npm start` - Start the development server
- `npm run build` - Build the project for production
- `npm run dev` - Start development server and open browser

## 🎯 Usage

1. **Sign Up/Login**: Create an account or login to your existing account
2. **Dashboard**: View your overall progress and statistics
3. **Browse Problems**: Navigate through different categories of DSA problems
4. **Track Progress**: Mark problems as solved, add notes, and track your learning journey
5. **Search & Filter**: Find specific problems using the search and filter functionality
6. **View Statistics**: Monitor your progress with detailed analytics

## 🔥 Firebase Setup

### Firestore Rules

Add the following rules to your Firestore database:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read and write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Problems data is readable by all authenticated users
    match /problems/{problemId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
    
    // User progress data
    match /progress/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### Authentication Setup

1. In Firebase Console, go to Authentication
2. Enable Email/Password authentication
3. Configure additional providers as needed (Google, GitHub, etc.)

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- React team for the amazing framework
- TailwindCSS for the utility-first CSS framework
- Firebase for the backend services
- All the contributors who help improve this project

## 📞 Contact

If you have any questions or suggestions, feel free to:

- Create an issue in this repository
- Contact the project maintainer: [Sachin Phapale](https://github.com/Sachin-Phapale)

## 🌟 Star History

If this project helped you in your DSA journey, consider giving it a ⭐️!

---

**Happy Coding! 🚀**
