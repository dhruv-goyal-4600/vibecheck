import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProfileSidebar from '../components/UserProfile/ProfileSidebar';
import Travelogue from '../components/UserProfile/Travelogue';
import VoyageNavigator from '../components/UserProfile/VoyageNavigator';

const UserProfile = () => {
  return (
    <div className="bg-background text-on-surface font-body selection:bg-secondary/20 min-h-screen">
      <div className="grain-overlay fixed inset-0"></div>
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-32 relative min-h-screen z-10">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
            <ProfileSidebar />
            <Travelogue />
        </div>
        <VoyageNavigator />
      </main>
      
      <Footer />
    </div>
  );
};

export default UserProfile;
