import React, { useState } from 'react'
import { Calendar, Clock, MapPin, Users, CheckCircle } from 'lucide-react'

const CalendarPage = () => {
  const [selectedDate, setSelectedDate] = useState(28)
  const [activeTab, setActiveTab] = useState('registered') // 'registered' or 'upcoming'

  // 2025년 1월 캘린더 데이터 업데이트
  const monthData = {
    year: 2025,
    month: 1,
    days: [
      [null, null, null, 1, 2, 3, 4],
      [5, 6, 7, 8, 9, 10, 11],
      [12, 13, 14, 15, 16, 17, 18],
      [19, 20, 21, 22, 23, 24, 25],
      [26, 27, 28, 29, 30, 31, null]
    ]
  }

  const dayHeaders = ['일', '월', '화', '수', '목', '금', '토']

  // 내가 신청한 이벤트들
  const registeredEvents = [
    {
      id: 1,
      title: '설악산 일출 트레킹',
      date: '2025-01-15',
      time: '오전 5:30',
      location: '설악산 국립공원',
      participants: '8명 참여',
      category: '트레킹',
      status: 'upcoming', // upcoming, completed, cancelled
      difficulty: '중급',
      price: '35,000원',
      registrationDate: '2024-12-20'
    },
    {
      id: 2,
      title: '한강 자전거길 투어',
      date: '2025-01-20',
      time: '오후 2:00',
      location: '여의도 한강공원',
      participants: '15명 참여',
      category: '사이클링',
      status: 'upcoming',
      difficulty: '초급',
      price: '무료',
      registrationDate: '2024-12-28'
    },
    {
      id: 3,
      title: '남산 야간 러닝',
      date: '2025-01-25',
      time: '오후 7:00',
      location: '남산 둘레길',
      participants: '12명 참여',
      category: '러닝',
      status: 'upcoming',
      difficulty: '중급',
      price: '10,000원',
      registrationDate: '2025-01-02'
    },
    {
      id: 4,
      title: '북한산 등반',
      date: '2024-12-28',
      time: '오전 8:00',
      location: '북한산 국립공원',
      participants: '6명 참여',
      category: '등반',
      status: 'completed',
      difficulty: '고급',
      price: '45,000원',
      registrationDate: '2024-12-10'
    }
  ]

  // 다가오는 추천 이벤트들
  const upcomingEvents = [
    {
      id: 5,
      title: '모닝 요가 클래스',
      date: '2025-01-10',
      time: '오전 7:00',
      location: '한강공원 잔디광장',
      participants: '20명 모집',
      category: '요가',
      difficulty: '초급',
      price: '15,000원',
      distance: '2.5km'
    },
    {
      id: 6,
      title: '겨울 캠핑 체험',
      date: '2025-01-18',
      time: '오후 3:00',
      location: '가평 자라섬',
      participants: '10명 모집',
      category: '캠핑',
      difficulty: '중급',
      price: '80,000원',
      distance: '50km'
    },
    {
      id: 7,
      title: '인천 바다 마라톤',
      date: '2025-01-30',
      time: '오전 9:00',
      location: '인천 송도 센트럴파크',
      participants: '100명 모집',
      category: '러닝',
      difficulty: '고급',
      price: '25,000원',
      distance: '42.2km'
    }
  ]

  // 캘린더에 표시할 이벤트 날짜들
  const eventDates = registeredEvents
    .filter(event => event.status === 'upcoming')
    .map(event => new Date(event.date).getDate())

  // 이벤트 상태별 스타일
  const getStatusStyle = (status) => {
    switch (status) {
      case 'completed':
        return { background: 'var(--primary)', color: 'white' }
      case 'upcoming':
        return { background: '#FFD700', color: '#222222' }
      case 'cancelled':
        return { background: '#666666', color: '#999999' }
      default:
        return { background: 'rgba(255, 255, 255, 0.1)', color: '#6B7280' }
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'completed': return '완료'
      case 'upcoming': return '예정'
      case 'cancelled': return '취소'
      default: return '미정'
    }
  }

  const getCategoryColor = (category) => {
    const colors = {
      '러닝': '#FF6B6B',
      '트레킹': '#4ECDC4', 
      '사이클링': '#45B7D1',
      '요가': '#96CEB4',
      '캠핑': '#FECA57',
      '등반': '#FF9FF3'
    }
    return colors[category] || '#888888'
  }

  return (
    <div className="page-container" style={{ 
      padding: '20px',
      paddingBottom: '100px',
      background: 'var(--bg-dark)',
      minHeight: '100vh'
    }}>
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ 
          fontSize: '1.5em', 
          fontWeight: '700', 
          color: '#F3F4F6',
          marginBottom: '8px' 
        }}>📅 나의 캘린더</h1>
        <p style={{ 
          color: '#6B7280', 
          fontSize: '14px' 
        }}>신청한 일정과 추천 이벤트를 확인하세요</p>
      </div>

      {/* Tab Navigation */}
      <div style={{
        display: 'flex',
        gap: '0px',
        background: 'var(--bg-light)',
        borderRadius: '12px',
        padding: '4px',
        marginBottom: '20px'
      }}>
        <button
          onClick={() => setActiveTab('registered')}
          style={{
            flex: 1,
            padding: '12px 20px',
            borderRadius: '8px',
            border: 'none',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            background: activeTab === 'registered' ? 'var(--primary)' : 'transparent',
            color: activeTab === 'registered' ? 'white' : '#374151',
            transition: 'all 0.2s ease'
          }}
        >
          📝 신청한 일정
        </button>
        <button
          onClick={() => setActiveTab('upcoming')}
          style={{
            flex: 1,
            padding: '12px 20px',
            borderRadius: '8px',
            border: 'none',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            background: activeTab === 'upcoming' ? 'var(--primary)' : 'transparent',
            color: activeTab === 'upcoming' ? 'white' : '#374151',
            transition: 'all 0.2s ease'
          }}
        >
          🔍 추천 이벤트
        </button>
      </div>

      {/* Calendar Container */}
      <div style={{
        background: 'var(--bg-white)',
        borderRadius: '15px',
        padding: '20px',
        marginBottom: '20px'
      }}>
        {/* Calendar Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '15px',
          color: '#111827',
          fontSize: '16px',
          fontWeight: '600'
        }}>
          <Calendar size={20} />
          <span>{monthData.year}년 {monthData.month}월</span>
        </div>

        {/* Day Headers */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, 1fr)',
          gap: '4px',
          marginBottom: '8px'
        }}>
          {dayHeaders.map((day, index) => (
            <div key={index} style={{
              textAlign: 'center',
              padding: '8px',
              fontSize: '12px',
              fontWeight: '600',
              color: '#6B7280'
            }}>
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Days */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {monthData.days.map((week, weekIndex) => (
            <div key={weekIndex} style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7, 1fr)',
              gap: '4px'
            }}>
              {week.map((day, dayIndex) => {
                const hasEvent = eventDates.includes(day)
                const isSelected = day === selectedDate
                
                return (
                  <div
                    key={dayIndex}
                    onClick={() => day && setSelectedDate(day)}
                    style={{
                      textAlign: 'center',
                      padding: '12px 8px',
                      borderRadius: '8px',
                      fontSize: '14px',
                      fontWeight: isSelected ? '700' : '500',
                      color: day ? (isSelected ? 'white' : '#111827') : 'transparent',
                      background: isSelected 
                        ? 'var(--primary)' 
                        : hasEvent 
                          ? 'rgba(255, 59, 92, 0.1)'
                          : 'transparent',
                      cursor: day ? 'pointer' : 'default',
                      transition: 'all 0.2s ease',
                      position: 'relative'
                    }}
                    onMouseEnter={(e) => {
                      if (day && !isSelected) {
                        e.target.style.background = 'rgba(255, 255, 255, 0.1)'
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (day && !isSelected) {
                        e.target.style.background = hasEvent ? 'rgba(255, 59, 92, 0.1)' : 'transparent'
                      }
                    }}
                  >
                    {day}
                    {hasEvent && (
                      <div style={{
                        position: 'absolute',
                        bottom: '2px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '4px',
                        height: '4px',
                        borderRadius: '50%',
                        background: isSelected ? 'white' : 'var(--primary)'
                      }} />
                    )}
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Content based on active tab */}
      {activeTab === 'registered' ? (
        <div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '15px'
          }}>
            <h2 style={{ 
              color: '#F3F4F6', 
              fontSize: '1.2em', 
              fontWeight: '700',
              margin: 0
            }}>📝 신청한 일정 ({registeredEvents.length}개)</h2>
            <div style={{
              background: 'rgba(255, 255, 255, 0.1)',
              color: '#6B7280',
              padding: '4px 12px',
              borderRadius: '20px',
              fontSize: '0.8em'
            }}>
              총 {registeredEvents.filter(e => e.status === 'upcoming').length}개 예정
            </div>
          </div>

          {registeredEvents.map((event) => (
            <div key={event.id} style={{
              background: 'var(--bg-white)',
              borderRadius: '15px',
              padding: '20px',
              marginBottom: '15px',
              border: event.status === 'upcoming' ? '3px solid #EF4444' : event.status === 'completed' ? '2px solid #10B981' : '1px solid #E5E7EB',
              boxShadow: event.status === 'upcoming' ? '0 4px 12px rgba(239, 68, 68, 0.2)' : 'none'
            }}>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'flex-start',
                marginBottom: '12px' 
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                    <h3 style={{
                      fontSize: '1.1em',
                      fontWeight: '700',
                      color: '#111827',
                      margin: 0
                    }}>
                      {event.title}
                    </h3>
                    <div style={{
                      ...getStatusStyle(event.status),
                      padding: '2px 8px',
                      borderRadius: '12px',
                      fontSize: '0.7em',
                      fontWeight: '600'
                    }}>
                      {getStatusText(event.status)}
                    </div>
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#6B7280', fontSize: '0.9em' }}>
                      <Clock size={14} />
                      <span>{event.date} {event.time}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#6B7280', fontSize: '0.9em' }}>
                      <MapPin size={14} />
                      <span>{event.location}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#6B7280', fontSize: '0.9em' }}>
                      <Users size={14} />
                      <span>{event.participants}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#6B7280', fontSize: '0.9em' }}>
                      💰 <span>{event.price}</span>
                    </div>
                  </div>
                  
                  <div style={{ marginTop: '10px', fontSize: '0.8em', color: '#6B7280' }}>
                    신청일: {event.registrationDate} • 난이도: {event.difficulty}
                  </div>
                </div>
                
                <div style={{
                  backgroundColor: getCategoryColor(event.category),
                  color: 'white',
                  padding: '6px 12px',
                  borderRadius: '20px',
                  fontSize: '12px',
                  fontWeight: '600',
                  whiteSpace: 'nowrap'
                }}>
                  {event.category}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '15px'
          }}>
            <h2 style={{ 
              color: '#F3F4F6', 
              fontSize: '1.2em', 
              fontWeight: '700',
              margin: 0
            }}>🔍 추천 이벤트 ({upcomingEvents.length}개)</h2>
            <div style={{
              background: 'rgba(255, 255, 255, 0.1)',
              color: '#6B7280',
              padding: '4px 12px',
              borderRadius: '20px',
              fontSize: '0.8em'
            }}>
              참여 가능
            </div>
          </div>

          {upcomingEvents.map((event) => (
            <div key={event.id} style={{
              background: 'var(--bg-white)',
              borderRadius: '15px',
              padding: '20px',
              marginBottom: '15px'
            }}>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'flex-start',
                marginBottom: '12px' 
              }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{
                    fontSize: '1.1em',
                    fontWeight: '700',
                    color: '#111827',
                    marginBottom: '8px'
                  }}>
                    {event.title}
                  </h3>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px', marginBottom: '10px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#6B7280', fontSize: '0.9em' }}>
                      <Clock size={14} />
                      <span>{event.date} {event.time}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#6B7280', fontSize: '0.9em' }}>
                      <MapPin size={14} />
                      <span>{event.location}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#6B7280', fontSize: '0.9em' }}>
                      <Users size={14} />
                      <span>{event.participants}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#6B7280', fontSize: '0.9em' }}>
                      💰 <span>{event.price}</span>
                    </div>
                  </div>
                  
                  <div style={{ fontSize: '0.8em', color: '#6B7280' }}>
                    거리: {event.distance} • 난이도: {event.difficulty}
                  </div>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                  <div style={{
                    backgroundColor: getCategoryColor(event.category),
                    color: 'white',
                    padding: '6px 12px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: '600',
                    whiteSpace: 'nowrap'
                  }}>
                    {event.category}
                  </div>
                  
                  <button style={{
                    background: 'var(--primary)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '8px 16px',
                    fontSize: '12px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = '#e60023'
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'var(--primary)'
                  }}>
                    참여 신청
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default CalendarPage