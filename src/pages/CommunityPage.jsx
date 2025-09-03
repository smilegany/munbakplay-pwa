import React, { useState } from 'react'
import { Search, Building, Users, MapPin, Activity, Target, Star, Calendar, Bike, Waves, Mountain, TreePine, Palmtree, Zap, Droplets, Footprints } from 'lucide-react'

const CommunityPage = () => {
  const [activeTab, setActiveTab] = useState('find')
  const [searchQuery, setSearchQuery] = useState('')
  const [followedCommunities, setFollowedCommunities] = useState(new Set())

  // 6개 카테고리의 커뮤니티 데이터 - 요구사항에 따라 정확히 구현
  const communityCategories = [
    {
      id: 'event-organizers',
      title: 'Event Organizers',
      communities: [
        {
          id: 1,
          name: '문밭플레이',
          icon: Building,
          members: 1234,
          gradient: 'linear-gradient(135deg, #FF3B5C 0%, #FFA726 100%)',
        },
        {
          id: 2,
          name: '고고양양',
          icon: Mountain,
          members: 856,
          gradient: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E8E 100%)',
        },
        {
          id: 3,
          name: '양양청년협동조합',
          icon: Users,
          members: 432,
          gradient: 'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)',
        },
        {
          id: 4,
          name: '인제아이언웨이',
          icon: Bike,
          members: 678,
          gradient: 'linear-gradient(135deg, #43E97B 0%, #38F9D7 100%)',
        }
      ]
    },
    {
      id: 'run-clubs',
      title: 'Run Clubs',
      communities: [
        {
          id: 5,
          name: 'Hi Runner',
          icon: Activity,
          members: 2341,
          gradient: 'linear-gradient(135deg, #FA709A 0%, #FEE140 100%)',
        },
        {
          id: 6,
          name: '션과 함께',
          icon: Zap,
          members: 1876,
          gradient: 'linear-gradient(135deg, #A8EDEA 0%, #FED6E3 100%)',
        }
      ]
    },
    {
      id: 'locations',
      title: 'Locations',
      communities: [
        {
          id: 7,
          name: '서울',
          icon: MapPin,
          members: 15234,
          gradient: 'linear-gradient(135deg, #FFECD2 0%, #FCB69F 100%)',
        },
        {
          id: 8,
          name: '강원도',
          icon: TreePine,
          members: 8765,
          gradient: 'linear-gradient(135deg, #A8CABA 0%, #5D4E75 100%)',
        },
        {
          id: 9,
          name: '제주도',
          icon: Palmtree,
          members: 6432,
          gradient: 'linear-gradient(135deg, #81FFEF 0%, #F067B4 100%)',
        }
      ]
    },
    {
      id: 'activities',
      title: 'Activities',
      communities: [
        {
          id: 10,
          name: 'RUNNING',
          icon: Activity,
          members: 25432,
          gradient: 'linear-gradient(135deg, #FF9A9E 0%, #FECFEF 100%)',
        },
        {
          id: 11,
          name: 'CYCLING',
          icon: Bike,
          members: 18765,
          gradient: 'linear-gradient(135deg, #A18CD1 0%, #FBC2EB 100%)',
        },
        {
          id: 12,
          name: 'Water Sports',
          icon: Droplets,
          members: 12345,
          gradient: 'linear-gradient(135deg, #74B9FF 0%, #0984E3 100%)',
        },
        {
          id: 13,
          name: 'HIKING',
          icon: Footprints,
          members: 32456,
          gradient: 'linear-gradient(135deg, #6C5CE7 0%, #74B9FF 100%)',
        }
      ]
    },
    {
      id: 'distance',
      title: 'Distance',
      communities: [
        {
          id: 14,
          name: '5K 러너스',
          icon: Target,
          members: 8765,
          gradient: 'linear-gradient(135deg, #FFEAA7 0%, #FAB1A0 100%)',
        },
        {
          id: 15,
          name: '10K 챌린저',
          icon: Target,
          members: 12345,
          gradient: 'linear-gradient(135deg, #FD79A8 0%, #FDCB6E 100%)',
        },
        {
          id: 16,
          name: '하프마라톤',
          icon: Target,
          members: 15678,
          gradient: 'linear-gradient(135deg, #6C5CE7 0%, #A29BFE 100%)',
        }
      ]
    },
    {
      id: 'general',
      title: 'General',
      communities: [
        {
          id: 17,
          name: 'GENERAL',
          icon: Star,
          members: 45678,
          gradient: 'linear-gradient(135deg, #FD79A8 0%, #FDCB6E 100%)',
        },
        {
          id: 18,
          name: 'NEW TO EVENTS',
          icon: Calendar,
          members: 23456,
          gradient: 'linear-gradient(135deg, #00B894 0%, #00CEC9 100%)',
        }
      ]
    }
  ]

  // 내가 팔로우한 커뮤니티들
  const myCommunitiesData = {
    following: 12,
    communities: [
      {
        id: 101,
        name: '서울 러닝 클럽',
        category: 'Run Clubs',
        members: 3456,
        lastActivity: '2시간 전',
        gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      },
      {
        id: 102,
        name: '한강 사이클링',
        category: 'Activities',
        members: 1234,
        lastActivity: '5시간 전',
        gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
      },
      {
        id: 103,
        name: '백두대간 트레킹',
        category: 'Event Organizers',
        members: 856,
        lastActivity: '1일 전',
        gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
      }
    ]
  }

  // Follow/Unfollow 함수
  const toggleFollow = (communityId) => {
    setFollowedCommunities(prev => {
      const newSet = new Set(prev)
      if (newSet.has(communityId)) {
        newSet.delete(communityId)
      } else {
        newSet.add(communityId)
      }
      return newSet
    })
  }

  // 검색 필터링 함수
  const filterCommunities = (communities) => {
    if (!searchQuery) return communities
    return communities.filter(community =>
      community.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }

  // Find 탭 컴포넌트
  const FindTab = () => (
    <div>
      {/* 검색바 */}
      <div style={{
        background: 'var(--bg-white)',
        borderRadius: '15px',
        padding: '15px',
        marginBottom: '25px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }}>
        <Search size={18} style={{ color: '#6B7280' }} />
        <input
          type="text"
          placeholder="Find a community for you"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            border: 'none',
            background: 'transparent',
            fontSize: '14px',
            color: '#111827',
            width: '100%',
            outline: 'none'
          }}
        />
      </div>

      {/* 커뮤니티 카테고리별 섹션 */}
      {communityCategories.map((category) => {
        const filteredCommunities = filterCommunities(category.communities)
        
        if (filteredCommunities.length === 0 && searchQuery) {
          return null
        }
        
        return (
          <div key={category.id} style={{ marginBottom: '30px' }}>
            {/* 카테고리 제목 */}
            <h2 style={{
              fontSize: '18px',
              fontWeight: '700',
              color: '#FFFFFF',
              marginBottom: '15px'
            }}>
              {category.title}
            </h2>
            
            {/* 커뮤니티 그리드 */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '12px'
            }}>
              {filteredCommunities.map((community) => (
                <div
                  key={community.id}
                  style={{
                    background: community.gradient,
                    borderRadius: '15px',
                    padding: '20px',
                    position: 'relative',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    textAlign: 'center'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)'
                    e.currentTarget.style.boxShadow = '0 12px 25px rgba(0,0,0,0.15)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  {/* 중앙 흰색 원형 아이콘 영역 */}
                  <div style={{
                    width: '60px',
                    height: '60px',
                    backgroundColor: 'white',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 15px auto',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                  }}>
                    <community.icon size={28} style={{ color: '#111827' }} />
                  </div>
                  
                  {/* 커뮤니티 정보 */}
                  <h3 style={{
                    fontSize: '16px',
                    fontWeight: '700',
                    color: 'white',
                    marginBottom: '8px',
                    textShadow: '0 1px 3px rgba(0,0,0,0.2)'
                  }}>
                    {community.name}
                  </h3>
                  
                  <p style={{
                    fontSize: '13px',
                    color: 'rgba(255,255,255,0.9)',
                    marginBottom: '15px',
                    textShadow: '0 1px 2px rgba(0,0,0,0.1)'
                  }}>
                    {community.members.toLocaleString()} members
                  </p>
                  
                  {/* Follow 버튼 */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      toggleFollow(community.id)
                    }}
                    style={{
                      background: followedCommunities.has(community.id) 
                        ? 'rgba(255,255,255,0.3)'
                        : '#FF3B5C',
                      color: 'white',
                      border: 'none',
                      borderRadius: '20px',
                      padding: '8px 16px',
                      fontSize: '13px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                    }}
                    onMouseEnter={(e) => {
                      if (!followedCommunities.has(community.id)) {
                        e.target.style.background = '#e60023'
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!followedCommunities.has(community.id)) {
                        e.target.style.background = '#FF3B5C'
                      }
                    }}
                  >
                    {followedCommunities.has(community.id) ? 'Following' : 'Follow'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )

  // Yours 탭 컴포넌트
  const YoursTab = () => (
    <div>
      {/* 팔로우 통계 */}
      <div style={{
        background: 'var(--bg-white)',
        borderRadius: '15px',
        padding: '20px',
        marginBottom: '20px',
        textAlign: 'center'
      }}>
        <div style={{
          fontSize: '32px',
          fontWeight: '700',
          color: 'var(--primary)',
          marginBottom: '8px'
        }}>
          {myCommunitiesData.following}
        </div>
        <div style={{
          fontSize: '14px',
          color: '#6B7280'
        }}>
          Following Communities
        </div>
      </div>

      {/* 내가 팔로우한 커뮤니티 목록 */}
      <div>
        <h2 style={{
          fontSize: '18px',
          fontWeight: '700',
          color: '#FFFFFF',
          marginBottom: '15px'
        }}>
          Your Communities
        </h2>
        
        {myCommunitiesData.communities.map((community) => (
          <div
            key={community.id}
            style={{
              background: community.gradient,
              borderRadius: '15px',
              padding: '20px',
              marginBottom: '15px',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <h3 style={{
                  fontSize: '16px',
                  fontWeight: '700',
                  color: 'white',
                  marginBottom: '6px',
                  textShadow: '0 1px 2px rgba(0,0,0,0.1)'
                }}>
                  {community.name}
                </h3>
                <div style={{
                  fontSize: '12px',
                  color: 'rgba(255,255,255,0.9)',
                  marginBottom: '4px'
                }}>
                  {community.category} • {community.members.toLocaleString()} members
                </div>
                <div style={{
                  fontSize: '11px',
                  color: 'rgba(255,255,255,0.8)'
                }}>
                  Last activity: {community.lastActivity}
                </div>
              </div>
              
              <button style={{
                background: 'rgba(255,255,255,0.2)',
                color: 'white',
                border: '1px solid rgba(255,255,255,0.3)',
                borderRadius: '8px',
                padding: '8px 16px',
                fontSize: '12px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'rgba(255,255,255,0.3)'
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'rgba(255,255,255,0.2)'
              }}>
                View
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <div style={{
      padding: '20px',
      paddingBottom: '100px',
      background: 'var(--bg-dark)',
      minHeight: '100vh'
    }}>
      {/* 페이지 헤더 */}
      <div style={{
        background: 'var(--bg-white)',
        borderRadius: '15px',
        padding: '20px',
        marginBottom: '20px'
      }}>
        <h1 style={{
          fontSize: '1.5em',
          fontWeight: '700',
          marginBottom: '15px',
          color: '#111827'
        }}>Communities</h1>
        
        {/* Find/Yours 탭 */}
        <div style={{
          display: 'flex',
          gap: '0px',
          background: 'var(--bg-light)',
          borderRadius: '12px',
          padding: '4px'
        }}>
          <button
            onClick={() => setActiveTab('find')}
            style={{
              flex: 1,
              padding: '12px 20px',
              borderRadius: '8px',
              border: 'none',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              background: activeTab === 'find' ? '#FF3B5C' : 'transparent',
              color: activeTab === 'find' ? 'white' : '#6B7280',
              transition: 'all 0.2s ease'
            }}
          >
            Find
          </button>
          <button
            onClick={() => setActiveTab('yours')}
            style={{
              flex: 1,
              padding: '12px 20px',
              borderRadius: '8px',
              border: 'none',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              background: activeTab === 'yours' ? '#FF3B5C' : 'transparent',
              color: activeTab === 'yours' ? 'white' : '#6B7280',
              transition: 'all 0.2s ease'
            }}
          >
            Yours
          </button>
        </div>
      </div>

      {/* 탭 컨텐트 */}
      <div>
        {activeTab === 'find' ? <FindTab /> : <YoursTab />}
      </div>
    </div>
  )
}

export default CommunityPage