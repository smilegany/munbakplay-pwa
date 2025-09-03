import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const BottomNavigation = () => {
  const location = useLocation()
  const navigate = useNavigate()

  const navigationItems = [
    {
      path: '/',
      icon: '🏠',
      label: '홈'
    },
    {
      path: '/explore',
      icon: '🔍',
      label: '탐색'
    },
    {
      path: '/buddy',
      icon: '🤝',
      label: 'Buddy',
      badge: 'HOT'
    },
    {
      path: '/calendar',
      icon: '📅',
      label: '캘린더'
    },
    {
      path: '/community',
      icon: '👥',
      label: '커뮤니티'
    }
  ]

  return (
    <nav className="bottom-nav">
      {navigationItems.map((item) => (
        <div
          key={item.path}
          className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
          onClick={() => navigate(item.path)}
          style={{ position: 'relative' }}
        >
          <div className="nav-icon">{item.icon}</div>
          <div className="nav-label">{item.label}</div>
          {item.badge && (
            <span 
              style={{
                position: 'absolute',
                top: '5px',
                right: '50%',
                transform: 'translateX(50%)',
                background: 'var(--primary)',
                color: 'white',
                fontSize: '0.6em',
                padding: '2px 5px',
                borderRadius: '10px',
                fontWeight: '700',
                animation: 'pulse 2s infinite'
              }}
            >
              {item.badge}
            </span>
          )}
        </div>
      ))}
    </nav>
  )
}

export default BottomNavigation