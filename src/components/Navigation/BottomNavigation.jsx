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
    <nav className="bottom-nav-menu"
         style={{
           position: 'fixed',
           bottom: 0,
           left: 0,
           right: 0,
           background: '#FFFFFF',
           display: 'flex',
           justifyContent: 'space-around',
           alignItems: 'center',
           padding: '12px 8px 20px',
           zIndex: 100,
           boxShadow: '0 -4px 16px rgba(0, 0, 0, 0.08)'
         }}>
      {navigationItems.map((item) => (
        <div
          key={item.path}
          onClick={() => navigate(item.path)}
          style={{ 
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            padding: '8px 12px',
            borderRadius: '12px',
            minWidth: '64px'
          }}
          onMouseEnter={(e) => {
            if (location.pathname !== item.path) {
              e.target.style.backgroundColor = '#F3F4F6';
            }
          }}
          onMouseLeave={(e) => {
            if (location.pathname !== item.path) {
              e.target.style.backgroundColor = 'transparent';
            }
          }}
        >
          <div style={{
            fontSize: '20px',
            marginBottom: '4px',
            filter: location.pathname === item.path ? 'none' : 'grayscale(0.3)'
          }}>{item.icon}</div>
          <div style={{
            fontSize: '11px',
            fontWeight: location.pathname === item.path ? '600' : '500',
            color: location.pathname === item.path ? '#059669' : '#6B7280',
            textAlign: 'center'
          }}>{item.label}</div>
          {item.badge && (
            <span 
              style={{
                position: 'absolute',
                top: '2px',
                right: '8px',
                background: '#059669',
                color: '#FFFFFF',
                fontSize: '9px',
                padding: '2px 6px',
                borderRadius: '10px',
                fontWeight: '700',
                animation: 'pulse 2s infinite'
              }}
            >
              {item.badge}
            </span>
          )}
          {location.pathname === item.path && (
            <div style={{
              position: 'absolute',
              bottom: '-12px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '4px',
              height: '4px',
              backgroundColor: '#059669',
              borderRadius: '50%'
            }} />
          )}
        </div>
      ))}
    </nav>
  )
}

export default BottomNavigation