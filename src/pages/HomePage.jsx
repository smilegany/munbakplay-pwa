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
      emoji: '🏔️',
      image: '/images/sunrise.jpeg'
    },
    {
      id: 2,
      title: '한강 자전거길',
      date: '1월 25일',
      location: '서울',
      price: '₩35,000',
      participants: '28명',
      gradient: 'var(--gradient-secondary)',
      emoji: '🚴',
      image: '/images/hanriver.jpeg'
    },
    {
      id: 3,
      title: '남산 야간 러닝',
      date: '1월 30일',
      location: '서울',
      price: '₩15,000',
      participants: '12명',
      gradient: 'var(--gradient-warm)',
      emoji: '🏃',
      image: '/images/running.png'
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
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #FEF7F0 0%, #FAE8E0 100%)',
      paddingBottom: '80px',
      paddingTop: '0px',
      marginTop: '0px'
    }}>

      {/* Welcome Section */}
      <div className="welcome-section" style={{
        textAlign: 'center',
        background: '#FFFFFF',
        margin: '0px 20px 20px 20px',
        marginTop: '0px',
        borderRadius: '20px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
        border: 'none',
        borderTop: 'none'
      }}>
        <div style={{
          display: 'inline-block',
          background: '#059669',
          color: '#FFFFFF',
          padding: '6px 16px',
          borderRadius: '20px',
          fontSize: '12px',
          fontWeight: '600',
          marginBottom: '16px'
        }}>WELCOME</div>
        <h1 style={{
          fontSize: '28px',
          fontWeight: '700',
          color: '#1F2937',
          marginBottom: '12px'
        }}>Let's Munbakplay!</h1>
        <p style={{
          color: '#6B7280',
          fontSize: '16px',
          lineHeight: '1.6',
          margin: '0'
        }}>
          금수강산 아웃도어의 모든 순간을 함께하세요.<br />
          안전한 버디와 함께하는 특별한 도전이 기다립니다.
        </p>
      </div>

      {/* Onboarding Tasks */}
      <div style={{ padding: '0 20px', marginBottom: '24px' }}>
        {tasks.map((task) => (
          <div 
            key={task.id}
            onClick={() => handleTaskClick(task.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '20px',
              background: '#FFFFFF',
              borderRadius: '16px',
              marginBottom: '12px',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
              border: '2px solid transparent',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.1)';
              e.target.style.borderColor = '#059669';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.05)';
              e.target.style.borderColor = 'transparent';
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <span style={{ fontSize: '24px' }}>{task.icon}</span>
              <div>
                <h3 style={{ 
                  color: '#1F2937', 
                  fontSize: '16px', 
                  marginBottom: '4px', 
                  fontWeight: '600' 
                }}>{task.title}</h3>
                <p style={{ 
                  color: '#6B7280', 
                  fontSize: '14px', 
                  margin: '0' 
                }}>{task.description}</p>
              </div>
            </div>
            <span style={{
              fontSize: '20px',
              color: task.completed ? '#059669' : '#6B7280'
            }}>
              {task.completed ? '✓' : '→'}
            </span>
          </div>
        ))}
      </div>

      {/* Buddy System Card */}
      <div style={{
        background: 'linear-gradient(135deg, #059669 0%, #10B981 100%)',
        margin: '20px',
        padding: '24px',
        borderRadius: '20px',
        boxShadow: '0 4px 16px rgba(5, 150, 105, 0.2)'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px'
        }}>
          <div style={{
            fontSize: '18px',
            fontWeight: '700',
            color: '#FFFFFF'
          }}>🤝 오늘의 버디 매칭</div>
          <div style={{
            background: 'rgba(255, 255, 255, 0.2)',
            padding: '8px 16px',
            borderRadius: '20px',
            backdropFilter: 'blur(10px)',
            fontWeight: '600',
            color: '#FFFFFF',
            fontSize: '14px'
          }}>💎 2,847 BP</div>
        </div>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '12px',
          marginBottom: '20px'
        }}>
          {buddyMatches.map((buddy) => (
            <div key={buddy.id} style={{
              background: 'rgba(255, 255, 255, 0.15)',
              padding: '16px 12px',
              borderRadius: '12px',
              textAlign: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                background: '#FFFFFF',
                color: '#059669',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 8px',
                fontWeight: '700',
                fontSize: '16px'
              }}>{buddy.avatar}</div>
              <div style={{
                fontSize: '13px',
                marginBottom: '4px',
                color: '#FFFFFF',
                fontWeight: '600'
              }}>{buddy.name}</div>
              <div style={{
                fontSize: '11px',
                color: '#F0FDF4',
                fontWeight: '600'
              }}>{buddy.matchRate}</div>
            </div>
          ))}
        </div>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(2, 1fr)', 
          gap: '12px' 
        }}>
          <div style={{ 
            background: 'rgba(255,255,255,0.15)', 
            padding: '12px', 
            borderRadius: '12px', 
            textAlign: 'center',
            color: '#FFFFFF',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }}>
            🚨 SOS 긴급구조
          </div>
          <div style={{ 
            background: 'rgba(255,255,255,0.15)', 
            padding: '12px', 
            borderRadius: '12px', 
            textAlign: 'center',
            color: '#FFFFFF',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }}>
            📍 실시간 위치공유
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{ padding: '20px' }}>
        <h3 style={{ 
          fontSize: '20px', 
          fontWeight: '700', 
          marginBottom: '16px', 
          color: '#1F2937' 
        }}>
          빠른 시작
        </h3>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(2, 1fr)', 
          gap: '12px' 
        }}>
          <button 
            onClick={() => handleQuickAction('explore')}
            style={{ 
              background: '#FFFFFF', 
              padding: '20px', 
              borderRadius: '16px', 
              border: '2px solid #E5E7EB', 
              cursor: 'pointer', 
              transition: 'all 0.3s ease', 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              gap: '8px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.borderColor = '#059669';
              e.target.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.borderColor = '#E5E7EB';
              e.target.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.05)';
            }}
          >
            <span style={{ fontSize: '32px' }}>🔍</span>
            <span style={{ fontWeight: '600', color: '#1F2937', fontSize: '14px' }}>이벤트 찾기</span>
            <span style={{ fontSize: '12px', color: '#6B7280' }}>1,022개 이벤트</span>
          </button>
          <button 
            onClick={() => handleQuickAction('buddy')}
            style={{ 
              background: '#FFFFFF', 
              padding: '20px', 
              borderRadius: '16px', 
              border: '2px solid #E5E7EB', 
              cursor: 'pointer', 
              transition: 'all 0.3s ease', 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              gap: '8px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.borderColor = '#059669';
              e.target.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.borderColor = '#E5E7EB';
              e.target.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.05)';
            }}
          >
            <span style={{ fontSize: '32px' }}>🤝</span>
            <span style={{ fontWeight: '600', color: '#1F2937', fontSize: '14px' }}>버디 매칭</span>
            <span style={{ fontSize: '12px', color: '#6B7280' }}>새로운 도전</span>
          </button>
          <button 
            onClick={() => handleQuickAction('community')}
            style={{ 
              background: '#FFFFFF', 
              padding: '20px', 
              borderRadius: '16px', 
              border: '2px solid #E5E7EB', 
              cursor: 'pointer', 
              transition: 'all 0.3s ease', 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              gap: '8px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.borderColor = '#059669';
              e.target.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.borderColor = '#E5E7EB';
              e.target.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.05)';
            }}
          >
            <span style={{ fontSize: '32px' }}>👥</span>
            <span style={{ fontWeight: '600', color: '#1F2937', fontSize: '14px' }}>커뮤니티</span>
            <span style={{ fontSize: '12px', color: '#6B7280' }}>함께하기</span>
          </button>
          <button 
            onClick={() => handleQuickAction('safety')}
            style={{ 
              background: '#FFFFFF', 
              padding: '20px', 
              borderRadius: '16px', 
              border: '2px solid #E5E7EB', 
              cursor: 'pointer', 
              transition: 'all 0.3s ease', 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              gap: '8px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.borderColor = '#059669';
              e.target.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.borderColor = '#E5E7EB';
              e.target.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.05)';
            }}
          >
            <span style={{ fontSize: '32px' }}>⛑️</span>
            <span style={{ fontWeight: '600', color: '#1F2937', fontSize: '14px' }}>안전 가이드</span>
            <span style={{ fontSize: '12px', color: '#6B7280' }}>필수 정보</span>
          </button>
        </div>
      </div>

      {/* Upcoming Events Preview */}
      <div style={{ padding: '20px' }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          marginBottom: '16px' 
        }}>
          <h3 style={{ 
            fontSize: '20px', 
            fontWeight: '700', 
            color: '#1F2937' 
          }}>
            🔥 이번 주 인기 이벤트
          </h3>
          <button 
            onClick={() => navigate('/explore')}
            style={{ 
              color: '#059669', 
              textDecoration: 'none', 
              fontSize: '14px', 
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
          gap: '16px',
          paddingBottom: '0'
        } : {
          // 모바일: 가로 스크롤
          display: 'flex',
          gap: '12px',
          overflowX: 'auto',
          paddingBottom: '8px',
          WebkitOverflowScrolling: 'touch'
        }}>
          {events.map((event) => (
            <div 
              key={event.id}
              style={Object.assign({
                background: '#FFFFFF',
                borderRadius: '16px',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
                border: '1px solid #F3F4F6'
              }, isDesktop ? {
                // 웹: 카드 크기 자동 조정
                minWidth: 'auto',
                width: '100%'
              } : {
                // 모바일: 카드 크기 고정
                minWidth: '240px',
                flex: '0 0 auto'
              })}
              onClick={() => navigate('/explore')}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.12)';
                e.currentTarget.style.borderColor = '#059669';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.05)';
                e.currentTarget.style.borderColor = '#F3F4F6';
              }}
            >
              <div style={{ 
                height: '160px', 
                backgroundImage: `url(${event.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                borderRadius: '16px 16px 0 0',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{
                  position: 'absolute',
                  bottom: '8px',
                  right: '8px',
                  fontSize: '18px',
                  background: 'rgba(255, 255, 255, 0.9)',
                  borderRadius: '50%',
                  width: '30px',
                  height: '30px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {event.emoji}
                </div>
              </div>
              <div style={{ padding: '12px' }}>
                <h4 style={{ 
                  fontWeight: '600', 
                  marginBottom: '4px', 
                  color: '#1F2937',
                  fontSize: '14px'
                }}>
                  {event.title}
                </h4>
                <p style={{ 
                  fontSize: '12px', 
                  color: '#6B7280', 
                  marginBottom: '8px' 
                }}>
                  {event.date} • {event.location}
                </p>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center' 
                }}>
                  <span style={{ 
                    color: '#059669', 
                    fontWeight: '700',
                    fontSize: '14px'
                  }}>
                    {event.price}
                  </span>
                  <span style={{ 
                    background: '#F3F4F6', 
                    padding: '3px 6px', 
                    borderRadius: '10px', 
                    fontSize: '11px',
                    color: '#6B7280',
                    fontWeight: '500'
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