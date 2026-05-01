import React, { useState, useEffect } from 'react';
import { problemsData, getUniqueDataStructures, getUniqueDifficulties, getUniquePlatforms } from './data/problemsData';
import CategorySidebar from './components/CategorySidebar';
import ProblemTable from './components/ProblemTable';
import TopicView from './components/TopicView';
import SearchFilter from './components/SearchFilter';
import ProgressSummary from './components/ProgressSummary';
import Dashboard from './components/Dashboard';
import AuthModal from './components/AuthModal';
import { auth, googleProvider, githubProvider, db } from './firebase';
import {
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';

// Get filter options (defined early for use throughout component)
const dataStructures = getUniqueDataStructures();
const difficulties = getUniqueDifficulties();
const platforms = getUniquePlatforms();

const App = () => {
  // State for problems data
  const [problems, setProblems] = useState([]);
  const [filteredProblems, setFilteredProblems] = useState([]);

  // State for revision tracking
  const [revisionCounts, setRevisionCounts] = useState({});

  // State for Firebase Auth
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'topic'
  const [selectedTopic, setSelectedTopic] = useState('');

  // State for filters and search
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDataStructure, setSelectedDataStructure] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedStarred, setSelectedStarred] = useState('');

  // State for modal
  const [isNotesModalOpen, setIsNotesModalOpen] = useState(false);
  const [currentProblem, setCurrentProblem] = useState(null);
  const [noteText, setNoteText] = useState('');

  // State for auth modal visibility
  const [showAuthModal, setShowAuthModal] = useState(false);

  // State for sidebar collapse
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Firebase Auth state listener
  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe;
  }, []);

  // Load data when authentication state changes
  useEffect(() => {
    const loadUserData = async () => {
      console.log('🔄 Loading user data for user:', user?.uid || 'guest');

      if (user && db && user.uid) {
        // Load data from Firebase for authenticated users
        try {
          console.log('🔍 Attempting to load from Firebase for user:', user.uid);
          const userDocRef = doc(db, 'userProgress', user.uid);
          const userDocSnap = await getDoc(userDocRef);

          if (userDocSnap.exists()) {
            const userData = userDocSnap.data();
            console.log('📋 Found Firebase data:', userData);
            console.log('Problems count in Firebase:', userData.problems?.length || 0);

            if (userData.problems && userData.problems.length > 0) {
              console.log('✅ Loading problems from Firebase:', userData.problems.length);
              setProblems(userData.problems);
              setFilteredProblems(userData.problems);
            } else {
              console.log('⚠️ Firebase problems empty, using default data');
              setProblems(problemsData);
              setFilteredProblems(problemsData);
            }

            if (userData.revisionCounts) {
              console.log('✅ Loading revision counts from Firebase');
              setRevisionCounts(userData.revisionCounts);
            } else {
              console.log('⚠️ No revision counts in Firebase');
              const initialCounts = {};
              dataStructures.forEach(ds => {
                initialCounts[ds] = 0;
              });
              setRevisionCounts(initialCounts);
            }
          } else {
            // New user - initialize with default data and save to Firebase
            console.log('🆕 New user detected, initializing with default data');
            setProblems(problemsData);
            setFilteredProblems(problemsData);
            const initialCounts = {};
            dataStructures.forEach(ds => {
              initialCounts[ds] = 0;
            });
            setRevisionCounts(initialCounts);

            await setDoc(userDocRef, {
              problems: problemsData,
              revisionCounts: initialCounts,
              uid: user.uid,
              lastUpdated: new Date()
            });
            console.log('💾 Saved initial data to Firebase');
          }
        } catch (error) {
          console.error('❌ Error loading from Firebase:', error);
          console.error('Error code:', error.code);
          console.error('Error message:', error.message);
          if (error.code === 'permission-denied') {
            console.error('🔒 PERMISSION DENIED: Check Firestore security rules!');
          }
          // Fallback to localStorage
          loadFromLocalStorage();
        }
      } else {
        // Load from localStorage for guests
        console.log('👤 Loading from localStorage (guest user)');
        loadFromLocalStorage();
      }
    };

    const loadFromLocalStorage = () => {
      console.log('💾 Loading from localStorage');
      const savedProblems = localStorage.getItem('algoarena-problems');
      const savedRevisionCounts = localStorage.getItem('algoarena-revision-counts');

      if (savedProblems) {
        const parsedProblems = JSON.parse(savedProblems);
        console.log('📦 Found localStorage problems:', parsedProblems.length);
        setProblems(parsedProblems);
        setFilteredProblems(parsedProblems);
      } else {
        console.log('📦 No localStorage data, using default');
        setProblems(problemsData);
        setFilteredProblems(problemsData);
        localStorage.setItem('algoarena-problems', JSON.stringify(problemsData));
      }

      if (savedRevisionCounts) {
        setRevisionCounts(JSON.parse(savedRevisionCounts));
      } else {
        const initialCounts = {};
        dataStructures.forEach(ds => {
          initialCounts[ds] = 0;
        });
        setRevisionCounts(initialCounts);
        localStorage.setItem('algoarena-revision-counts', JSON.stringify(initialCounts));
      }
    };

    loadUserData();
  }, [user]); // Only depend on user state

  // Apply filters whenever filter state changes
  useEffect(() => {
    let filtered = problems;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(problem =>
        problem.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        problem.platform.toLowerCase().includes(searchTerm.toLowerCase()) ||
        problem.pattern.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply data structure filter
    if (selectedDataStructure) {
      filtered = filtered.filter(problem => problem.dataStructure === selectedDataStructure);
    }

    // Apply difficulty filter
    if (selectedDifficulty) {
      filtered = filtered.filter(problem => problem.difficulty === selectedDifficulty);
    }

    // Apply platform filter
    if (selectedPlatform) {
      filtered = filtered.filter(problem => problem.platform === selectedPlatform);
    }

    // Apply status filter
    if (selectedStatus) {
      filtered = filtered.filter(problem => problem.status === selectedStatus);
    }

    // Apply starred filter
    if (selectedStarred) {
      if (selectedStarred === 'starred') {
        filtered = filtered.filter(problem => problem.starred);
      } else if (selectedStarred === 'unstarred') {
        filtered = filtered.filter(problem => !problem.starred);
      }
    }

    setFilteredProblems(filtered);
  }, [problems, searchTerm, selectedDataStructure, selectedDifficulty, selectedPlatform, selectedStatus, selectedStarred]);

  // Save problems to Firebase when authenticated user makes changes
  useEffect(() => {
    const saveToFirebase = async () => {
      if (user && db && user.uid && problems.length > 0) {
        try {
          console.log('🔥 Saving problems to Firebase for user:', user.uid, 'Problems count:', problems.length);
          const userDocRef = doc(db, 'userProgress', user.uid);
          await setDoc(userDocRef, {
            problems: problems,
            uid: user.uid,
            lastUpdated: new Date()
          }, { merge: true });
          console.log('✅ Successfully saved problems to Firebase');
        } catch (error) {
          console.error('❌ Error saving problems to Firebase:', error);
          console.error('Error code:', error.code);
          console.error('Error message:', error.message);
          if (error.code === 'permission-denied') {
            console.error('🔒 PERMISSION DENIED: Check Firestore security rules!');
          }
        }
      } else {
        console.log('⏭️ Skipping Firebase save - conditions not met:', {
          hasUser: !!user,
          hasDb: !!db,
          hasUid: user?.uid,
          hasProblems: problems.length > 0
        });
      }
    };

    const timeoutId = setTimeout(saveToFirebase, 1000);
    return () => clearTimeout(timeoutId);
  }, [problems, user]);

  // Save revision counts to Firebase when authenticated user makes changes
  useEffect(() => {
    const saveToFirebase = async () => {
      if (user && db && user.uid) {
        try {
          console.log('🔥 Saving revision counts to Firebase for user:', user.uid);
          const userDocRef = doc(db, 'userProgress', user.uid);
          await setDoc(userDocRef, {
            revisionCounts: revisionCounts,
            uid: user.uid,
            lastUpdated: new Date()
          }, { merge: true });
          console.log('✅ Successfully saved revision counts to Firebase');
        } catch (error) {
          console.error('❌ Error saving revision counts to Firebase:', error);
          console.error('Error code:', error.code);
          console.error('Error message:', error.message);
          if (error.code === 'permission-denied') {
            console.error('🔒 PERMISSION DENIED: Check Firestore security rules!');
          }
        }
      }
    };

    const timeoutId = setTimeout(saveToFirebase, 1000);
    return () => clearTimeout(timeoutId);
  }, [revisionCounts, user]);

  // Debug function to check Firebase configuration
  const debugFirebaseConfig = () => {
    console.log('🔍 Firebase Configuration Debug:');
    console.log('Environment variables:');
    console.log('- VITE_FIREBASE_API_KEY:', process.env.VITE_FIREBASE_API_KEY ? 'Set (length: ' + process.env.VITE_FIREBASE_API_KEY.length + ')' : 'Not set');
    console.log('- VITE_FIREBASE_AUTH_DOMAIN:', process.env.VITE_FIREBASE_AUTH_DOMAIN || 'Not set');
    console.log('- VITE_FIREBASE_PROJECT_ID:', process.env.VITE_FIREBASE_PROJECT_ID || 'Not set');
    console.log('- VITE_FIREBASE_APP_ID:', process.env.VITE_FIREBASE_APP_ID ? 'Set (length: ' + process.env.VITE_FIREBASE_APP_ID.length + ')' : 'Not set');

    console.log('Firebase objects:');
    console.log('- auth:', auth);
    console.log('- googleProvider:', googleProvider);
    console.log('- githubProvider:', githubProvider);
    console.log('- db:', db);

    if (auth) {
      console.log('- Auth config:', auth.config);
      console.log('- Current user:', auth.currentUser);
    }
  };

  // Add debug function to window for easy access
  useEffect(() => {
    window.debugFirebase = debugFirebaseConfig;
  }, []);

  // Firebase Authentication handlers
  const handleGoogleSignIn = async () => {
    if (!auth) {
      alert('Firebase not configured. Please set up your Firebase project first.');
      return;
    }

    try {
      console.log('🔐 Attempting Google sign-in...');
      console.log('🔧 Auth object:', auth);
      console.log('🔧 Google provider:', googleProvider);
      const result = await signInWithPopup(auth, googleProvider);
      console.log('✅ Google sign-in successful:', result.user);
      setUser(result.user);
    } catch (error) {
      console.error('❌ Google sign-in error:', error);
      console.error('Error code:', error.code);
      console.error('Error message:', error.message);
      console.error('Error details:', error);

      // Provide more specific error messages based on error codes
      if (error.code === 'auth/popup-closed-by-user') {
        console.log('User closed the popup');
        return; // Don't show error for user cancellation
      } else if (error.code === 'auth/popup-blocked') {
        alert('Popup was blocked by your browser. Please allow popups for this site and try again.');
      } else if (error.code === 'auth/unauthorized-domain') {
        alert('This domain is not authorized for authentication. Please check Firebase project settings.');
      } else if (error.code === 'auth/operation-not-allowed') {
        alert('Google sign-in is not enabled in your Firebase project. Please enable it in the Firebase console.');
      } else if (error.code === 'auth/configuration-not-found') {
        alert('Firebase configuration error. Please check your environment variables.');
      } else {
        alert(`Failed to sign in with Google: ${error.message || 'Please try again.'}`);
      }
    }
  };

  const handleGithubSignIn = async () => {
    if (!auth) {
      alert('Firebase not configured. Please set up your Firebase project first.');
      return;
    }

    try {
      console.log('🔐 Attempting GitHub sign-in...');
      console.log('🔧 Auth object:', auth);
      console.log('🔧 GitHub provider:', githubProvider);
      const result = await signInWithPopup(auth, githubProvider);
      console.log('✅ GitHub sign-in successful:', result.user);
      setUser(result.user);
    } catch (error) {
      console.error('❌ GitHub sign-in error:', error);
      console.error('Error code:', error.code);
      console.error('Error message:', error.message);
      console.error('Error details:', error);

      // Provide more specific error messages based on error codes
      if (error.code === 'auth/popup-closed-by-user') {
        console.log('User closed the popup');
        return; // Don't show error for user cancellation
      } else if (error.code === 'auth/popup-blocked') {
        alert('Popup was blocked by your browser. Please allow popups for this site and try again.');
      } else if (error.code === 'auth/unauthorized-domain') {
        alert('This domain is not authorized for authentication. Please check Firebase project settings.');
      } else if (error.code === 'auth/operation-not-allowed') {
        alert('GitHub sign-in is not enabled in your Firebase project. Please enable it in the Firebase console.');
      } else {
        alert(`Failed to sign in with GitHub: ${error.message || 'Please try again.'}`);
      }
    }
  };

  const handleEmailSignIn = async (email, password) => {
    if (!auth) {
      alert('Firebase not configured. Please set up your Firebase project first.');
      return;
    }

    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      setUser(result.user);
    } catch (error) {
      console.error('Email sign-in error:', error);
      if (error.code === 'auth/user-not-found') {
        alert('No account found with this email. Please register first.');
      } else if (error.code === 'auth/wrong-password') {
        alert('Incorrect password. Please try again.');
      } else {
        alert('Sign in failed. Please check your credentials.');
      }
    }
  };

  const handleEmailRegister = async (name, email, password) => {
    if (!auth) {
      alert('Firebase not configured. Please set up your Firebase project first.');
      return;
    }

    try {
      console.log('🔐 Attempting email registration...');
      const result = await createUserWithEmailAndPassword(auth, email, password);
      console.log('✅ Email registration successful:', result.user);

      // Create user profile in Firestore (separate from auth registration)
      if (db) {
        try {
          console.log('📝 Creating user profile in Firestore...');
          await setDoc(doc(db, 'users', result.user.uid), {
            name,
            email,
            createdAt: new Date(),
            uid: result.user.uid
          });
          console.log('✅ User profile created successfully');
        } catch (firestoreError) {
          console.error('❌ Firestore profile creation failed:', firestoreError);
          console.error('Error code:', firestoreError.code);
          console.error('Error message:', firestoreError.message);
          // Silently handle Firestore failure - not critical for app functionality
          console.log('ℹ️ Continuing without Firestore profile - user can still use the app');
        }
      }

      console.log('✅ Setting user state...');
      setUser(result.user);
      alert('Account created successfully! Welcome to AlgoArena!');
    } catch (error) {
      console.error('❌ Registration error:', error);
      console.error('Error code:', error.code);
      console.error('Error message:', error.message);

      if (error.code === 'auth/email-already-in-use') {
        alert('An account with this email already exists. Please sign in instead.');
      } else if (error.code === 'auth/weak-password') {
        alert('Password should be at least 6 characters.');
      } else if (error.code === 'auth/invalid-email') {
        alert('Please enter a valid email address.');
      } else if (error.code === 'auth/operation-not-allowed') {
        alert('Email/password registration is not enabled. Please contact support.');
      } else {
        alert(`Registration failed: ${error.message || 'Please try again.'}`);
      }
    }
  };

  const handleSignOut = async () => {
    if (!auth) {
      setUser(null);
      return;
    }

    try {
      await signOut(auth);
      setUser(null);
    } catch (error) {
      console.error('Sign out error:', error);
      alert('Failed to sign out. Please try again.');
    }
  };

  const handleGetStarted = () => {
    // For now, just show the registration modal
    // In the future, this could show a dashboard or onboarding
    document.querySelector('.auth-modal-trigger')?.click();
  };

  // Handle topic selection (without automatic revision tracking)
  const handleTopicSelect = (topic) => {
    setSelectedTopic(topic);
  };

  // Manual revision tracking functions
  const incrementRevisionCount = (topic) => {
    if (dataStructures.includes(topic)) {
      setRevisionCounts(prev => ({
        ...prev,
        [topic]: (prev[topic] || 0) + 1
      }));
    }
  };

  const resetRevisionCount = (topic) => {
    if (dataStructures.includes(topic)) {
      setRevisionCounts(prev => ({
        ...prev,
        [topic]: 0
      }));
    }
  };

  const resetAllRevisionCounts = () => {
    const resetCounts = {};
    dataStructures.forEach(ds => {
      resetCounts[ds] = 0;
    });
    setRevisionCounts(resetCounts);
  };

  // Handle star toggle
  const handleStarToggle = (problemId) => {
    const updatedProblems = problems.map(problem =>
      problem.id === problemId ? { ...problem, starred: !problem.starred } : problem
    );
    setProblems(updatedProblems);
  };

  // Handle status update
  const handleStatusUpdate = (problemId, newStatus) => {
    const updatedProblems = problems.map(problem =>
      problem.id === problemId ? { ...problem, status: newStatus } : problem
    );
    setProblems(updatedProblems);
  };

  // Handle notes modal open
  const handleNotesOpen = (problem) => {
    setCurrentProblem(problem);
    setNoteText(problem.notes || '');
    setIsNotesModalOpen(true);
  };

  // Handle notes save
  const handleNotesSave = () => {
    if (currentProblem) {
      const updatedProblems = problems.map(problem =>
        problem.id === currentProblem.id ? { ...problem, notes: noteText } : problem
      );
      setProblems(updatedProblems);
      setIsNotesModalOpen(false);
      setCurrentProblem(null);
      setNoteText('');
    }
  };

  // Handle notes cancel
  const handleNotesCancel = () => {
    setIsNotesModalOpen(false);
    setCurrentProblem(null);
    setNoteText('');
  };

  // Close auth modal handler
  const closeAuthModal = () => setShowAuthModal(false);

  // Calculate progress stats
  const totalProblems = problems.length;
  const solvedCount = problems.filter(p => p.status === 'Solved').length;
  const partiallySolvedCount = problems.filter(p => p.status === 'Partially Solved').length;
  const notSolvedCount = problems.filter(p => p.status === 'Not Solved').length;

  // Expose auth handlers globally for AuthModal
  useEffect(() => {
    window.handleEmailSignIn = handleEmailSignIn;
    window.handleEmailRegister = handleEmailRegister;
  }, []);

  // Show loading spinner while Firebase initializes
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading AlgoArena...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col lg:flex-row">
      {/* Sidebar */}
      <CategorySidebar
        dataStructures={dataStructures}
        selectedDataStructure={selectedDataStructure}
        onDataStructureSelect={setSelectedDataStructure}
        selectedTopic={selectedTopic}
        onTopicSelect={handleTopicSelect}
        problems={problems}
        revisionCounts={revisionCounts}
        onIncrementRevision={incrementRevisionCount}
        onResetRevision={resetRevisionCount}
        onResetAllRevisions={resetAllRevisionCounts}
        isCollapsed={isSidebarCollapsed}
        onCollapseChange={setIsSidebarCollapsed}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-4 sm:px-6 py-3 sm:py-4 lg:pl-6">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center space-x-2 sm:space-x-4 min-w-0">
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 truncate">AlgoArena</h1>
              {/* View Mode Toggle */}
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('table')}
                  className={`px-2 sm:px-3 py-1 rounded-md text-xs sm:text-sm font-medium transition-colors ${
                    viewMode === 'table'
                      ? 'bg-white text-primary shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Table
                </button>
                <button
                  onClick={() => setViewMode('topic')}
                  className={`px-2 sm:px-3 py-1 rounded-md text-xs sm:text-sm font-medium transition-colors ${
                    viewMode === 'topic'
                      ? 'bg-white text-primary shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Topics
                </button>
              </div>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4">
              {user ? (
                <>
                  <span className="text-gray-700 text-sm hidden sm:inline">
                    Welcome, {user.displayName || user.email}
                  </span>
                  <button
                    onClick={handleSignOut}
                    className="px-3 sm:px-4 py-2 text-xs sm:text-sm text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="px-3 sm:px-4 py-2 text-xs sm:text-sm bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
                >
                  Sign In
                </button>
              )}
              <div className="hidden md:block">
                <ProgressSummary
                  total={totalProblems}
                  solved={solvedCount}
                  partiallySolved={partiallySolvedCount}
                  notSolved={notSolvedCount}
                />
              </div>
            </div>
          </div>
        </header>

        {/* Search and Filters */}
        <div className="bg-white shadow-sm border-b border-gray-200 px-4 sm:px-6 py-3 sm:py-4 lg:pl-6">
          <SearchFilter
            filteredProblemsCount={filteredProblems.length}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            selectedDifficulty={selectedDifficulty}
            onDifficultyChange={setSelectedDifficulty}
            difficulties={difficulties}
            selectedPlatform={selectedPlatform}
            onPlatformChange={setSelectedPlatform}
            platforms={platforms}
            selectedStatus={selectedStatus}
            onStatusChange={setSelectedStatus}
            selectedStarred={selectedStarred}
            onStarredChange={setSelectedStarred}
          />
        </div>

        {/* Problem Table / Topic View */}
        <main className="flex-1 p-4 sm:p-6 lg:pl-6">
          {viewMode === 'topic' ? (
            <TopicView
              problems={filteredProblems}
              onStarToggle={handleStarToggle}
              onStatusUpdate={handleStatusUpdate}
              onNotesOpen={handleNotesOpen}
              selectedTopic={selectedTopic}
              onTopicSelect={handleTopicSelect}
            />
          ) : (
            <ProblemTable
              problems={filteredProblems}
              onStarToggle={handleStarToggle}
              onStatusUpdate={handleStatusUpdate}
              onNotesOpen={handleNotesOpen}
            />
          )}
        </main>

        {/* Mobile Progress Summary */}
        <div className="md:hidden bg-white border-t border-gray-200 px-4 py-3 lg:pl-6">
          <ProgressSummary
            total={totalProblems}
            solved={solvedCount}
            partiallySolved={partiallySolvedCount}
            notSolved={notSolvedCount}
          />
        </div>

        {/* Notes Modal */}
        {isNotesModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg p-4 sm:p-6 w-full max-w-md mx-4">
              <h2 className="text-lg sm:text-xl font-semibold mb-4 truncate">
                Notes for: {currentProblem?.name}
              </h2>
              <textarea
                className="w-full h-32 p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm sm:text-base"
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Add your notes here..."
              />
              <div className="flex justify-end space-x-3 mt-4">
                <button
                  onClick={handleNotesCancel}
                  className="px-3 sm:px-4 py-2 text-xs sm:text-sm text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleNotesSave}
                  className="px-3 sm:px-4 py-2 text-xs sm:text-sm bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
                >
                  Save Notes
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Optional Authentication Modal - shown via button click */}
        {showAuthModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg p-4 sm:p-6 w-full max-w-md mx-4 relative">
              <button
                onClick={closeAuthModal}
                className="absolute top-2 right-2 sm:top-4 sm:right-4 text-gray-400 hover:text-gray-600"
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <AuthModal onClose={closeAuthModal} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
