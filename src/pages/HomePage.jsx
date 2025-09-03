import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const HomePage = () => {
  const navigate = useNavigate()
  
  // 화면 크기 상태
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768)
  
  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768)
    }
    
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // 온보딩 태스크 상태
  const [tasks, setTasks] = useState([
    {
      id: 1,
      icon: '🖼️',
      title: '프로필 사진 추가',
      description: '버디들이 당신을 알아볼 수 있도록',
      completed: true
    },
    {
      id: 2,
      icon: '👋',
      title: '3명과 연결하기',
      description: '이벤트는 친구와 함께할 때 더 즐겁습니다',
      completed: false
    },
    {
      id: 3,
      icon: '🏃',
      title: '커뮤니티 찾기',
      description: '같은 관심사를 가진 사람들과 만나세요',
      completed: false
    }
  ])

  // 버디 매칭 데이터
  const [buddyMatches] = useState([
    {
      id: 1,
      name: '박하이킹',
      avatar: '박',
      matchRate: '95% 매칭'
    },
    {
      id: 2,
      name: '김산악',
      avatar: '김',
      matchRate: '92% 매칭'
    },
    {
      id: 3,
      name: '이등산',
      avatar: '이',
      matchRate: '88% 매칭'
    }
  ])

  // 인기 이벤트 데이터
  const [events] = useState([
    {
      id: 1,
      title: '설악산 일출 트레킹',
      date: '1월 18일',
      location: '강원도',
      price: '₩85,000',
      participants: '15명',
      gradient: 'var(--gradient-primary)',
      emoji: '🏔️'
    },
    {
      id: 2,
      title: '한강 자전거길',
      date: '1월 25일',
      location: '서울',
      price: '₩35,000',
      participants: '28명',
      gradient: 'var(--gradient-secondary)',
      emoji: '🚴'
    },
    {
      id: 3,
      title: '남산 야간 러닝',
      date: '1월 30일',
      location: '서울',
      price: '₩15,000',
      participants: '12명',
      gradient: 'var(--gradient-warm)',
      emoji: '🏃'
    }
  ])

  const handleTaskClick = (taskId) => {
    if (taskId === 2 || taskId === 3) {
      navigate('/community')
    } else {
      alert('프로필 사진 추가 완료!')
    }
  }

  const handleQuickAction = (action) => {
    switch (action) {
      case 'explore':
        navigate('/explore')
        break
      case 'buddy':
        navigate('/buddy')
        break
      case 'community':
        navigate('/community')
        break
      case 'safety':
        alert('안전 가이드를 확인해보세요!')
        break
      default:
        break
    }
  }

  return (
    <div className="home-screen">
      {/* Header */}
      <div className="header">
        <div className="header-left">
          <button className="header-icon">👤</button>
        </div>
        <div className="header-right">
          <button className="header-icon">🔔</button>
          <button className="header-icon">📩</button>
        </div>
      </div>

      {/* Welcome Section with Image Background */}
      <div className="welcome-section">
        <div className="welcome-title">WELCOME</div>
        <h1 className="welcome-heading">Let's Munbakplay!</h1>
        <p className="welcome-subtitle">
          금수강산 아웃도어의 모든 순간을 함께하세요.<br />
          안전한 버디와 함께하는 특별한 도전이 기다립니다.
        </p>
      </div>

      {/* Onboarding Tasks */}
      <div className="onboarding-tasks">
        {tasks.map((task) => (
          <div 
            key={task.id}
            className="task-item"
            onClick={() => handleTaskClick(task.id)}
          >
            <div className="task-left">
              <span className="task-icon">{task.icon}</span>
              <div className="task-content">
                <h3 style={{ color: '#111827', fontSize: '1.1em', marginBottom: '5px', fontWeight: '600' }}>{task.title}</h3>
                <p style={{ color: '#374151', fontSize: '0.9em', margin: '0' }}>{task.description}</p>
              </div>
            </div>
            <span className={`task-status ${task.completed ? 'task-completed' : ''}`}>
              {task.completed ? '✓' : '→'}
            </span>
          </div>
        ))}
      </div>

      {/* Buddy System Card */}
      <div className="buddy-card">
        <div className="buddy-header">
          <div className="buddy-title">🤝 오늘의 버디 매칭</div>
          <div className="buddy-points">💎 2,847 BP</div>
        </div>
        
        <div className="buddy-match-grid">
          {buddyMatches.map((buddy) => (
            <div key={buddy.id} className="buddy-match-item">
              <div className="buddy-avatar">{buddy.avatar}</div>
              <div className="buddy-name">{buddy.name}</div>
              <div className="match-rate">{buddy.matchRate}</div>
            </div>
          ))}
        </div>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(2, 1fr)', 
          gap: '10px' 
        }}>
          <div style={{ 
            background: 'rgba(255,255,255,0.2)', 
            padding: '10px', 
            borderRadius: '10px', 
            textAlign: 'center' 
          }}>
            🚨 SOS 긴급구조
          </div>
          <div style={{ 
            background: 'rgba(255,255,255,0.2)', 
            padding: '10px', 
            borderRadius: '10px', 
            textAlign: 'center' 
          }}>
            📍 실시간 위치공유
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{ padding: '20px' }}>
        <h3 style={{ 
          fontSize: '1.2em', 
          fontWeight: '700', 
          marginBottom: '15px', 
          color: '#111827' 
        }}>
          빠른 시작
        </h3>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(2, 1fr)', 
          gap: '15px' 
        }}>
          <button 
            className="quick-action-btn" 
            onClick={() => handleQuickAction('explore')}
            style={{ 
              background: 'var(--bg-white)', 
              padding: '20px', 
              borderRadius: '12px', 
              border: '2px solid var(--border)', 
              cursor: 'pointer', 
              transition: 'all 0.3s', 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              gap: '10px' 
            }}
          >
            <span style={{ fontSize: '2em' }}>🔍</span>
            <span style={{ fontWeight: '600', color: '#111827' }}>이벤트 찾기</span>
            <span style={{ fontSize: '0.85em', color: '#374151' }}>1,022개 이벤트</span>
          </button>
          <button 
            className="quick-action-btn" 
            onClick={() => handleQuickAction('buddy')}
            style={{ 
              background: 'var(--bg-white)', 
              padding: '20px', 
              borderRadius: '12px', 
              border: '2px solid var(--border)', 
              cursor: 'pointer', 
              transition: 'all 0.3s', 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              gap: '10px' 
            }}
          >
            <span style={{ fontSize: '2em' }}>🤝</span>
            <span style={{ fontWeight: '600', color: '#111827' }}>버디 매칭</span>
            <span style={{ fontSize: '0.85em', color: '#374151' }}>새로운 도전</span>
          </button>
          <button 
            className="quick-action-btn" 
            onClick={() => handleQuickAction('community')}
            style={{ 
              background: 'var(--bg-white)', 
              padding: '20px', 
              borderRadius: '12px', 
              border: '2px solid var(--border)', 
              cursor: 'pointer', 
              transition: 'all 0.3s', 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              gap: '10px' 
            }}
          >
            <span style={{ fontSize: '2em' }}>👥</span>
            <span style={{ fontWeight: '600', color: '#111827' }}>커뮤니티</span>
            <span style={{ fontSize: '0.85em', color: '#374151' }}>함께하기</span>
          </button>
          <button 
            className="quick-action-btn" 
            onClick={() => handleQuickAction('safety')}
            style={{ 
              background: 'var(--bg-white)', 
              padding: '20px', 
              borderRadius: '12px', 
              border: '2px solid var(--border)', 
              cursor: 'pointer', 
              transition: 'all 0.3s', 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              gap: '10px' 
            }}
          >
            <span style={{ fontSize: '2em' }}>⛑️</span>
            <span style={{ fontWeight: '600', color: '#111827' }}>안전 가이드</span>
            <span style={{ fontSize: '0.85em', color: '#374151' }}>필수 정보</span>
          </button>
        </div>
      </div>

      {/* Upcoming Events Preview */}
      <div style={{ padding: '20px' }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          marginBottom: '15px' 
        }}>
          <h3 style={{ 
            fontSize: '1.2em', 
            fontWeight: '700', 
            color: '#111827' 
          }}>
            🔥 이번 주 인기 이벤트
          </h3>
          <button 
            onClick={() => navigate('/explore')}
            style={{ 
              color: 'var(--primary)', 
              textDecoration: 'none', 
              fontSize: '0.9em', 
              fontWeight: '600',
              background: 'none',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            모두 보기 →
          </button>
        </div>
        
        {/* Responsive Event Cards */}
        <div style={isDesktop ? {
          // 웹: 그리드 레이아웃
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px',
          paddingBottom: '0'
        } : {
          // 모바일: 가로 스크롤
          display: 'flex',
          gap: '15px',
          overflowX: 'auto',
          paddingBottom: '10px',
          WebkitOverflowScrolling: 'touch'
        }}>
          {events.map((event) => (
            <div 
              key={event.id}
              className="event-card"
              style={isDesktop ? {
                // 웹: 카드 크기 자동 조정
                minWidth: 'auto',
                width: '100%'
              } : {
                // 모바일: 카드 크기 고정
                minWidth: '250px',
                flex: '0 0 auto'
              }}
              onClick={() => navigate('/explore')}
            >
              <div style={{ 
                height: '120px', 
                background: event.gradient, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                fontSize: '2.5em', 
                color: 'white' 
              }}>
                {event.emoji}
              </div>
              <div style={{ padding: '15px' }}>
                <h4 style={{ 
                  fontWeight: '700', 
                  marginBottom: '5px', 
                  color: '#111827' 
                }}>
                  {event.title}
                </h4>
                <p style={{ 
                  fontSize: '0.85em', 
                  color: '#374151', 
                  marginBottom: '10px' 
                }}>
                  {event.date} • {event.location}
                </p>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center' 
                }}>
                  <span style={{ 
                    color: 'var(--primary)', 
                    fontWeight: '700' 
                  }}>
                    {event.price}
                  </span>
                  <span style={{ 
                    background: 'var(--bg-light)', 
                    padding: '3px 8px', 
                    borderRadius: '10px', 
                    fontSize: '0.8em' 
                  }}>
                    👥 {event.participants}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default HomePage