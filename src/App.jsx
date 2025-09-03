import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import HomePage from './pages/HomePage'
import ExplorePage from './pages/ExplorePage'
import BuddyPage from './pages/BuddyPage'
import CalendarPage from './pages/CalendarPage'
import CommunityPage from './pages/CommunityPage'

function App() {
  return (
    <div className="app-container">
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/buddy" element={<BuddyPage />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/community" element={<CommunityPage />} />
        </Routes>
      </Layout>
    </div>
  )
}

export default App