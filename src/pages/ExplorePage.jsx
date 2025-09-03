import React, { useState } from 'react'

const ExplorePage = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeFilter, setActiveFilter] = useState('전체')

  const filterTags = ['전체', '이번 주', '서울/경기', '러닝', '트레킹', '사이클링', '초급']

  const events = [
    {
      id: 1,
      title: '설악산 일출 트레킹',
      date: '1월 18일',
      location: '강원도',
      price: '₩85,000',
      participants: '15명',
      emoji: '🏔️',
      category: '트레킹',
      difficulty: '중급',
      region: '강원도',
      image: '/images/sunrise.jpeg'
    },
    {
      id: 2,
      title: '한강 자전거길',
      date: '1월 25일',
      location: '서울',
      price: '₩35,000',
      participants: '28명',
      emoji: '🚴',
      category: '사이클링',
      difficulty: '초급',
      region: '서울/경기',
      image: '/images/hanriver.jpeg'
    },
    {
      id: 3,
      title: '남산 야간 러닝',
      date: '1월 30일',
      location: '서울',
      price: '₩15,000',
      participants: '12명',
      emoji: '🏃',
      category: '러닝',
      difficulty: '초급',
      region: '서울/경기',
      image: '/images/running.png'
    },
    {
      id: 4,
      title: '북한산 등반',
      date: '2월 5일',
      location: '서울',
      price: '₩45,000',
      participants: '20명',
      emoji: '⛰️',
      category: '트레킹',
      difficulty: '중급',
      region: '서울/경기',
      image: '/images/bukhansan.jpeg'
    },
    {
      id: 5,
      title: '한강 카약',
      date: '2월 10일',
      location: '서울',
      price: '₩65,000',
      participants: '8명',
      emoji: '🚣',
      category: '수상스포츠',
      difficulty: '초급',
      region: '서울/경기',
      image: '/images/kayak.jpg'
    },
    {
      id: 6,
      title: '지리산 종주',
      date: '2월 15일',
      location: '전남',
      price: '₩120,000',
      participants: '10명',
      emoji: '🥾',
      category: '트레킹',
      difficulty: '고급',
      region: '경상도',
      image: '/images/jirisan.jpg'
    }
  ]

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.location.toLowerCase().includes(searchTerm.toLowerCase())
    
    if (activeFilter === '전체') return matchesSearch
    if (activeFilter === '이번 주') return matchesSearch && (event.id <= 3)
    if (activeFilter === '서울/경기') return matchesSearch && event.region === '서울/경기'
    if (activeFilter === '러닝') return matchesSearch && event.category === '러닝'
    if (activeFilter === '트레킹') return matchesSearch && event.category === '트레킹'
    if (activeFilter === '사이클링') return matchesSearch && event.category === '사이클링'
    if (activeFilter === '초급') return matchesSearch && event.difficulty === '초급'
    
    return matchesSearch
  })

  return (
    <div className="explore-page" style={{
      background: 'linear-gradient(135deg, #FEF7F0 0%, #FAE8E0 100%)',
      minHeight: '100vh',
      paddingBottom: '100px'
    }}>
      {/* Explore Header */}
      <div style={{ 
        background: '#FFFFFF', 
        padding: '20px', 
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
        marginBottom: '20px',
        borderRadius: '16px',
        margin: '20px 20px 20px 20px'
      }}>
        <h1 style={{
          fontSize: '1.5em',
          fontWeight: '700',
          marginBottom: '15px',
          color: '#1F2937'
        }}>탐색</h1>
        
        {/* Search Bar */}
        <div style={{ 
          position: 'relative',
          marginBottom: '15px'
        }}>
          <input 
            type="text" 
            placeholder="어떤 모험을 찾고 계신가요?"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 45px 12px 15px',
              border: '1px solid #E5E7EB',
              borderRadius: '12px',
              fontSize: '14px',
              background: '#F9FAFB',
              color: '#1F2937'
            }}
          />
          <button style={{
            position: 'absolute',
            right: '10px',
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'none',
            border: 'none',
            fontSize: '18px',
            cursor: 'pointer'
          }}>🔍</button>
        </div>
        
        {/* Filter Tags */}
        <div style={{ 
          display: 'flex', 
          gap: '10px', 
          overflowX: 'auto',
          paddingBottom: '5px'
        }}>
          {filterTags.map((tag) => (
            <button 
              key={tag}
              className={`filter-tag ${activeFilter === tag ? 'active' : ''}`}
              onClick={() => setActiveFilter(tag)}
              style={{
                padding: '8px 16px',
                borderRadius: '20px',
                border: 'none',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                background: activeFilter === tag ? '#059669' : '#F3F4F6',
                color: activeFilter === tag ? 'white' : '#6B7280',
                transition: 'all 0.2s ease'
              }}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Events Section */}
      <div style={{ padding: '0 20px 20px 20px' }}>
        {/* Events Count */}
        <h2 style={{
          fontSize: '1.2em',
          fontWeight: '700',
          marginBottom: '20px',
          color: '#1F2937'
        }}>
          {filteredEvents.length} events found
        </h2>
        
        {/* Event Cards Grid */}
        <div style={{ 
          display: 'grid', 
          gap: '15px' 
        }}>
          {filteredEvents.map((event) => (
            <div 
              key={event.id}
              style={{ 
                background: '#FFFFFF', 
                borderRadius: '16px', 
                overflow: 'hidden', 
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
                cursor: 'pointer',
                transition: 'transform 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)'
              }}
            >
              <div style={{ 
                height: '200px', 
                backgroundImage: `url(${event.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                borderRadius: '16px 16px 0 0',
                position: 'relative'
              }}>
                <img 
                  src={event.image} 
                  alt={event.title}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    borderRadius: '16px 16px 0 0',
                    display: 'block'
                  }}
                />
              </div>
              <div style={{ padding: '15px' }}>
                <h4 style={{ 
                  fontWeight: '700', 
                  marginBottom: '5px', 
                  color: '#1F2937' 
                }}>
                  {event.title}
                </h4>
                <p style={{ 
                  fontSize: '0.85em', 
                  color: '#6B7280', 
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
                    color: '#059669', 
                    fontWeight: '700' 
                  }}>
                    {event.price}
                  </span>
                  <span style={{ 
                    background: '#F3F4F6', 
                    padding: '3px 8px', 
                    borderRadius: '10px', 
                    fontSize: '0.8em',
                    color: '#6B7280'
                  }}>
                    👥 {event.participants}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {filteredEvents.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '40px 20px',
            color: '#6B7280'
          }}>
            <div style={{ fontSize: '3em', marginBottom: '10px' }}>🔍</div>
            <p>검색 결과가 없습니다.</p>
            <p>다른 키워드로 검색해보세요.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default ExplorePage