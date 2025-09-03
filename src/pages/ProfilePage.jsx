import React from 'react'
import { Settings, Share } from 'lucide-react'

const ProfilePage = () => {
  const recentActivities = [
    {
      id: 1,
      title: 'Morning Run',
      timeAgo: '2 days ago',
      distance: '5.2 km',
      type: 'running'
    },
    {
      id: 2,
      title: 'Yoga Session',
      timeAgo: '3 days ago',
      duration: '45 min',
      type: 'yoga'
    },
    {
      id: 3,
      title: 'Cycling Tour',
      timeAgo: '1 week ago',
      distance: '15.8 km',
      type: 'cycling'
    }
  ]

  return (
    <div className="page-container">
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '24px' 
      }}>
        <h1 style={{ 
          fontSize: '32px', 
          fontWeight: 'bold', 
          color: '#fff'
        }}>Profile</h1>
        <Settings size={24} color="#999" />
      </div>

      {/* Profile Card */}
      <div className="event-card" style={{ 
        textAlign: 'center',
        padding: '32px 24px',
        marginBottom: '24px'
      }}>
        <div style={{
          position: 'relative',
          display: 'inline-block',
          marginBottom: '16px'
        }}>
          <div style={{
            width: '80px',
            height: '80px',
            backgroundColor: '#4A5568',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontWeight: 'bold',
            fontSize: '32px',
            margin: '0 auto'
          }}>
            JD
          </div>
          <div style={{
            position: 'absolute',
            bottom: 0,
            right: 0,
            width: '24px',
            height: '24px',
            backgroundColor: 'var(--munbakplay-yellow)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '2px solid #000'
          }}>
            <span style={{ color: '#000', fontSize: '12px' }}>📷</span>
          </div>
        </div>

        <h2 style={{ 
          color: '#fff', 
          fontWeight: '600', 
          marginBottom: '4px',
          fontSize: '24px'
        }}>
          John Doe
        </h2>
        <p style={{ 
          color: '#999', 
          fontSize: '16px',
          marginBottom: '8px'
        }}>
          Fitness Enthusiast
        </p>
        <p style={{ 
          color: '#666', 
          fontSize: '14px',
          marginBottom: '24px'
        }}>
          📍 San Francisco, CA
        </p>

        <div style={{ 
          display: 'flex', 
          gap: '12px',
          justifyContent: 'center'
        }}>
          <button style={{
            backgroundColor: 'var(--munbakplay-yellow)',
            color: '#000',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '8px',
            fontWeight: '600',
            fontSize: '14px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}>
            ✏️ Edit Profile
          </button>
          <button style={{
            backgroundColor: '#2a2a2a',
            color: '#fff',
            border: '1px solid #444',
            padding: '10px 20px',
            borderRadius: '8px',
            fontWeight: '600',
            fontSize: '14px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}>
            <Share size={16} /> Share
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="profile-stats">
        <div className="stat-item">
          <div className="stat-number">47</div>
          <div className="stat-label">Activities</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">123</div>
          <div className="stat-label">Following</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">89</div>
          <div className="stat-label">Followers</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">12</div>
          <div className="stat-label">Achievements</div>
        </div>
      </div>

      {/* Recent Activities */}
      <div>
        <h2 style={{ 
          color: '#fff', 
          fontSize: '20px', 
          fontWeight: '600',
          marginBottom: '16px'
        }}>Recent Activities</h2>

        <div>
          {recentActivities.map((activity) => (
            <div key={activity.id} className="event-card" style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '16px 20px'
            }}>
              <div>
                <h3 style={{ 
                  color: '#fff', 
                  fontWeight: '600',
                  marginBottom: '4px'
                }}>
                  {activity.title}
                </h3>
                <p style={{ 
                  color: '#999', 
                  fontSize: '14px' 
                }}>
                  {activity.timeAgo}
                </p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ 
                  color: '#fff', 
                  fontWeight: '600',
                  marginBottom: '4px'
                }}>
                  {activity.distance || activity.duration}
                </div>
                <div style={{ 
                  color: '#999', 
                  fontSize: '12px' 
                }}>
                  {activity.type}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProfilePage