import React from 'react'
import TopNavigation from '../Navigation/TopNavigation'
import BottomNavigation from '../Navigation/BottomNavigation'

const Layout = ({ children }) => {
  return (
    <>
      <TopNavigation />
      <main className="main-content">
        {children}
      </main>
      <BottomNavigation />
    </>
  )
}

export default Layout