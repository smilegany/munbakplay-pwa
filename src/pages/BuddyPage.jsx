import React, { useState, useEffect } from 'react'

const BuddyPage = () => {
  // 상태 관리
  const [userStats, setUserStats] = useState({
    buddyPoints: 2954,
    buddyCount: 12,
    weeklyRank: 5
  })

  const [missions, setMissions] = useState([
    {
      id: 1,
      icon: '🛡️',
      title: '버디와 안전 체크인 3회',
      points: 50,
      progress: 33,
      maxProgress: 100,
      completed: false
    },
    {
      id: 2,
      icon: '📸',
      title: '활동 사진 공유하기',
      points: 30,
      progress: 0,
      maxProgress: 100,
      completed: false
    },
    {
      id: 3,
      icon: '📍',
      title: '안전 구역 도착 알림',
      points: 20,
      progress: 100,
      maxProgress: 100,
      completed: true
    },
    {
      id: 4,
      icon: '🏃',
      title: '5km 달리기 완주',
      points: 40,
      progress: 0,
      maxProgress: 100,
      completed: false
    },
    {
      id: 5,
      icon: '🤝',
      title: '새로운 버디 연결',
      points: 40,
      progress: 0,
      maxProgress: 100,
      completed: false
    }
  ])

  const [weeklyRanking] = useState([
    { id: 1, name: '최안전', points: 3542, rank: 1, medal: '🥇' },
    { id: 2, name: '박하이킹', points: 3218, rank: 2, medal: '🥈' },
    { id: 3, name: '정트레킹', points: 2987, rank: 3, medal: '🥉' },
    { id: 4, name: '강산타', points: 2865, rank: 4, medal: '' },
    { id: 5, name: '김산악', points: 2847, rank: 5, medal: '', isCurrentUser: true },
    { id: 6, name: '이등산', points: 2756, rank: 6, medal: '' }
  ])

  const [showPointsAnimation, setShowPointsAnimation] = useState(false)

  // 총 획득 가능 포인트 계산
  const totalAvailablePoints = missions
    .filter(mission => !mission.completed)
    .reduce((sum, mission) => sum + mission.points, 0)

  // 미션 클릭 핸들러
  const handleMissionClick = (missionId) => {
    setMissions(prevMissions => {
      return prevMissions.map(mission => {
        if (mission.id === missionId && !mission.completed) {
          const newProgress = Math.min(mission.progress + 25, 100)
          const isCompleted = newProgress >= 100
          
          if (isCompleted && !mission.completed) {
            // 포인트 획득 애니메이션
            setShowPointsAnimation(true)
            setTimeout(() => setShowPointsAnimation(false), 2000)
            
            // 포인트 업데이트
            setUserStats(prev => ({
              ...prev,
              buddyPoints: prev.buddyPoints + mission.points
            }))
          }
          
          return {
            ...mission,
            progress: newProgress,
            completed: isCompleted
          }
        }
        return mission
      })
    })
  }

  // 진행률 바 컴포넌트
  const ProgressBar = ({ progress, completed }) => (
    <div style={{
      width: '100%',
      height: '6px',
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
      borderRadius: '3px',
      overflow: 'hidden',
      marginTop: '8px'
    }}>
      <div
        style={{
          width: `${progress}%`,
          height: '100%',
          background: completed 
            ? 'var(--primary)' 
            : 'linear-gradient(90deg, var(--primary) 0%, #FFD700 100%)',
          borderRadius: '3px',
          transition: 'all 0.3s ease'
        }}
      />
    </div>
  )

  return (
    <div className="buddy-page" style={{ 
      padding: '20px',
      paddingBottom: '100px',
      background: 'var(--bg-dark)',
      minHeight: '100vh'
    }}>
      {/* 포인트 획득 애니메이션 */}
      {showPointsAnimation && (
        <div style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 1000,
          background: 'var(--primary)',
          color: 'white',
          padding: '20px 30px',
          borderRadius: '15px',
          fontSize: '18px',
          fontWeight: '700',
          animation: 'pointsEarned 2s ease-in-out forwards'
        }}>
          🎉 미션 완료! 포인트 획득!
        </div>
      )}

      {/* 상단 통계 카드 */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '12px',
        marginBottom: '25px'
      }}>
        {/* 버디 포인트 */}
        <div style={{
          background: 'var(--bg-white)',
          borderRadius: '12px',
          padding: '15px',
          textAlign: 'center',
          border: '2px solid var(--primary)'
        }}>
          <div style={{ fontSize: '1.5em', marginBottom: '5px' }}>💎</div>
          <div style={{ 
            fontSize: '1.3em', 
            fontWeight: '700', 
            color: '#EF4444',
            marginBottom: '2px'
          }}>
            {userStats.buddyPoints.toLocaleString()}
          </div>
          <div style={{ fontSize: '0.75em', color: '#374151', fontWeight: '500' }}>
            버디 포인트
          </div>
        </div>

        {/* 나의 버디 */}
        <div style={{
          background: 'var(--bg-white)',
          borderRadius: '12px',
          padding: '15px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '1.5em', marginBottom: '5px' }}>🤝</div>
          <div style={{ 
            fontSize: '1.3em', 
            fontWeight: '700', 
            color: '#EF4444',
            marginBottom: '2px'
          }}>
            {userStats.buddyCount}명
          </div>
          <div style={{ fontSize: '0.75em', color: '#374151', fontWeight: '500' }}>
            나의 버디
          </div>
        </div>

        {/* 이번주 랭킹 */}
        <div style={{
          background: 'var(--bg-white)',
          borderRadius: '12px',
          padding: '15px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '1.5em', marginBottom: '5px' }}>🏆</div>
          <div style={{ 
            fontSize: '1.3em', 
            fontWeight: '700', 
            color: '#EF4444',
            marginBottom: '2px'
          }}>
            {userStats.weeklyRank}위
          </div>
          <div style={{ fontSize: '0.75em', color: '#374151', fontWeight: '500' }}>
            이번주 랭킹
          </div>
        </div>
      </div>

      {/* 오늘의 버디 미션 */}
      <div style={{ marginBottom: '25px' }}>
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
          }}>
            🎯 오늘의 버디 미션
          </h2>
          <div style={{
            background: 'var(--primary)',
            color: 'white',
            padding: '4px 12px',
            borderRadius: '20px',
            fontSize: '0.8em',
            fontWeight: '600'
          }}>
            +{totalAvailablePoints} BP 가능
          </div>
        </div>

        {missions.map((mission) => (
          <div
            key={mission.id}
            onClick={() => handleMissionClick(mission.id)}
            style={{
              background: 'var(--bg-white)',
              borderRadius: '12px',
              padding: '15px',
              marginBottom: '10px',
              cursor: mission.completed ? 'default' : 'pointer',
              opacity: mission.completed ? 0.8 : 1,
              transition: 'all 0.2s ease',
              border: mission.completed ? '2px solid var(--primary)' : 'none'
            }}
            onMouseEnter={(e) => {
              if (!mission.completed) {
                e.target.style.transform = 'translateY(-2px)'
                e.target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.2)'
              }
            }}
            onMouseLeave={(e) => {
              if (!mission.completed) {
                e.target.style.transform = 'translateY(0)'
                e.target.style.boxShadow = 'none'
              }
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  backgroundColor: mission.completed ? 'var(--primary)' : 'rgba(255, 59, 92, 0.1)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '18px'
                }}>
                  {mission.completed ? '✅' : mission.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ 
                    fontWeight: '600', 
                    color: '#111827',
                    marginBottom: '4px'
                  }}>
                    {mission.title}
                  </div>
                  <div style={{ fontSize: '0.8em', color: '#6B7280' }}>
                    {mission.progress}% 진행 • <span style={{ color: '#EF4444', fontWeight: '500' }}>+{mission.points} 포인트</span>
                  </div>
                  <ProgressBar progress={mission.progress} completed={mission.completed} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 이번주 버디 랭킹 */}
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
          }}>
            🏆 이번 주 버디 랭킹
          </h2>
          <div style={{
            background: 'rgba(255, 255, 255, 0.1)',
            color: '#374151',
            padding: '4px 12px',
            borderRadius: '20px',
            fontSize: '0.8em'
          }}>
            1/13 - 1/19
          </div>
        </div>

        {weeklyRanking.map((user, index) => (
          <div
            key={user.id}
            style={{
              background: 'var(--bg-white)',
              borderRadius: '12px',
              padding: '15px',
              marginBottom: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              border: user.isCurrentUser ? '2px solid var(--primary)' : 'none'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '35px',
                height: '35px',
                backgroundColor: user.isCurrentUser ? 'var(--primary)' : 'rgba(255, 255, 255, 0.1)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '14px',
                fontWeight: '700',
                color: user.isCurrentUser ? 'white' : '#111827'
              }}>
                {user.medal || user.rank}
              </div>
              <div>
                <div style={{ 
                  fontWeight: '600', 
                  color: user.isCurrentUser ? '#EF4444' : '#111827'
                }}>
                  {user.name} {user.isCurrentUser && '(나)'}
                </div>
                <div style={{ fontSize: '0.8em', color: '#6B7280' }}>
                  {user.rank}위
                </div>
              </div>
            </div>
            <div style={{
              fontWeight: '700',
              color: '#EF4444',
              fontSize: '1.1em'
            }}>
              {user.points.toLocaleString()} BP
            </div>
          </div>
        ))}
      </div>

      {/* CSS 애니메이션 스타일 */}
      <style>
        {`
          @keyframes pointsEarned {
            0% {
              opacity: 0;
              transform: translate(-50%, -50%) scale(0.5);
            }
            50% {
              opacity: 1;
              transform: translate(-50%, -50%) scale(1.2);
            }
            100% {
              opacity: 0;
              transform: translate(-50%, -50%) scale(1) translateY(-50px);
            }
          }
        `}
      </style>
    </div>
  )
}

export default BuddyPage