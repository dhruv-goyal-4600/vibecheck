import React from 'react';
import { Routes, Route } from 'react-router-dom';
import DiscoveryFeed from './pages/DiscoveryFeed';
import CreateStory from './pages/CreateStory';
import UserProfile from './pages/UserProfile';
import Signup from './pages/Signup';
import Login from './pages/Login';
import PublishedJournal from './pages/PublishedJournal';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Routes>
      <Route path="/" element={<DiscoveryFeed />} />
      <Route 
        path="/create" 
        element={
          <ProtectedRoute>
            <CreateStory />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/profile" 
        element={
          <ProtectedRoute>
            <UserProfile />
          </ProtectedRoute>
        } 
      />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/journal" element={<PublishedJournal />} />
    </Routes>
  );
}

export default App;
