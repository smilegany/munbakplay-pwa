import React, { useState, useEffect } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { Home, Search, Calendar, Users, User, Sun, Moon, UserCheck } from 'lucide-react'

const TopNavigation = () => {
  const location = useLocation()
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // localStorage에서 테마 설정을 가져오거나 기본값을 dark로 설정
    const savedTheme = localStorage.getItem('theme')
    return savedTheme ? savedTheme === 'dark' : true
  })

  // 테마 변경 시 DOM과 localStorage 업데이트
  useEffect(() => {
    const theme = isDarkMode ? 'dark' : 'light'
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [isDarkMode])

  // 컴포넌트 마운트 시 테마 적용
  useEffect(() => {
    const theme = isDarkMode ? 'dark' : 'light'
    document.documentElement.setAttribute('data-theme', theme)
  }, [])

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode)
  }
  
  const navigationItems = [
    {
      name: 'Home',
      path: '/',
      icon: Home,
      label: 'Home'
    },
    {
      name: 'Explore',
      path: '/explore',
      icon: Search,
      label: 'Explore'
    },
    {
      name: 'Buddy',
      path: '/buddy',
      icon: UserCheck,
      label: 'Buddy'
    },
    {
      name: 'Calendar',
      path: '/calendar',
      icon: Calendar,
      label: 'Calendar'
    },
    {
      name: 'Community',
      path: '/community',
      icon: Users,
      label: 'Community'
    }
  ]

  return (
    <nav style={{
      background: '#FFFFFF',
      padding: '12px 20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      boxShadow: 'none',
      border: 'none',
      borderBottom: 'none',
      borderTop: 'none',
      borderLeft: 'none',
      borderRight: 'none',
      outline: 'none'
    }}>
      {/* 로고 섹션 - 모든 화면에서 표시 */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{
          width: '40px',
          height: '40px',
          background: '#059669',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#FFFFFF',
          fontWeight: 'bold',
          fontSize: '16px'
        }}>문</div>
        <div>
          <div style={{ 
            color: '#1F2937', 
            fontSize: '18px', 
            fontWeight: '600' 
          }}>문밖플레이</div>
          <div style={{ 
            color: '#6B7280', 
            fontSize: '12px' 
          }}>토탈 아웃도어 플랫폼</div>
        </div>
      </div>
      
      {/* 오른쪽 섹션: 네비게이션 탭들 */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {/* 네비게이션 탭들 - 데스크톱에서만 표시 */}
        <div className="top-nav-menu" style={{ gap: '8px' }}>
          {navigationItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            
            return (
              <Link
                key={item.name}
                to={item.path}
                style={{
                  padding: '8px 16px',
                  borderRadius: '20px',
                  background: isActive ? '#059669' : 'rgba(107, 114, 128, 0.1)',
                  color: isActive ? '#FFFFFF' : '#6B7280',
                  textDecoration: 'none',
                  fontSize: '14px',
                  fontWeight: '500',
                  transition: 'all 0.2s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  border: 'none'
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.target.style.background = 'rgba(107, 114, 128, 0.2)';
                    e.target.style.color = '#1F2937';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.target.style.background = 'rgba(107, 114, 128, 0.1)';
                    e.target.style.color = '#6B7280';
                  }
                }}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}

export default TopNavigation