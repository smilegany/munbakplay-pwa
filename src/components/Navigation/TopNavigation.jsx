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
    <nav className="top-nav">
      {/* 로고 섹션 - 모든 화면에서 표시 */}
      <div className="logo-section">
        <div className="logo-circle">문</div>
        <div>
          <span className="brand-text">문밖플레이</span>
          <span className="brand-subtitle">Let'Go 문밖플레이 토탈 아웃도어 이벤트 플랫폼</span>
        </div>
      </div>
      
      {/* 오른쪽 섹션: 네비게이션 탭들과 테마 토글 */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {/* 네비게이션 탭들 - 데스크톱에서만 표시 (md:flex) */}
        <div className="nav-tabs hidden md:flex">
          {navigationItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`nav-tab ${isActive ? 'active' : ''}`}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </div>

        {/* 테마 토글 버튼 */}
        <button
          onClick={toggleTheme}
          style={{
            background: 'rgba(255, 255, 255, 0.1)',
            border: 'none',
            borderRadius: '20px',
            padding: '8px 12px',
            color: 'var(--text-secondary)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '14px',
            fontWeight: '500',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'
            e.target.style.color = 'var(--text-primary)'
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'
            e.target.style.color = 'var(--text-secondary)'
          }}
        >
          {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
          <span className="hidden sm:inline">
            {isDarkMode ? 'Light' : 'Dark'}
          </span>
        </button>
      </div>
    </nav>
  )
}

export default TopNavigation