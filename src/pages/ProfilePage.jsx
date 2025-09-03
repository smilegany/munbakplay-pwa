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
    <div className="page-container" style={{
      background: 'linear-gradient(135deg, #FEF7F0 0%, #FAE8E0 100%)',
      minHeight: '100vh',
      paddingBottom: '100px',
      padding: '20px'
    }}>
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
          color: '#1F2937'
        }}>Profile</h1>
        <Settings size={24} color="#6B7280" />
      </div>

      {/* Profile Card */}
      <div style={{ 
        background: '#FFFFFF',
        borderRadius: '16px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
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
            backgroundColor: '#059669',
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
            backgroundColor: '#059669',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '2px solid #FFFFFF'
          }}>
            <span style={{ color: 'white', fontSize: '12px' }}>📷</span>
          </div>
        </div>

        <h2 style={{ 
          color: '#1F2937', 
          fontWeight: '600', 
          marginBottom: '4px',
          fontSize: '24px'
        }}>
          John Doe
        </h2>
        <p style={{ 
          color: '#6B7280', 
          fontSize: '16px',
          marginBottom: '8px'
        }}>
          Fitness Enthusiast
        </p>
        <p style={{ 
          color: '#6B7280', 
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
            backgroundColor: '#059669',
            color: 'white',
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
            backgroundColor: '#F3F4F6',
            color: '#1F2937',
            border: '1px solid #E5E7EB',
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
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '12px',
        marginBottom: '24px'
      }}>
        <div style={{
          background: '#FFFFFF',
          borderRadius: '12px',
          padding: '16px 12px',
          textAlign: 'center',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)'
        }}>
          <div style={{
            fontSize: '24px',
            fontWeight: '700',
            color: '#059669',
            marginBottom: '4px'
          }}>47</div>
          <div style={{
            fontSize: '12px',
            color: '#6B7280',
            fontWeight: '500'
          }}>Activities</div>
        </div>
        <div style={{
          background: '#FFFFFF',
          borderRadius: '12px',
          padding: '16px 12px',
          textAlign: 'center',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)'
        }}>
          <div style={{
            fontSize: '24px',
            fontWeight: '700',
            color: '#059669',
            marginBottom: '4px'
          }}>123</div>
          <div style={{
            fontSize: '12px',
            color: '#6B7280',
            fontWeight: '500'
          }}>Following</div>
        </div>
        <div style={{
          background: '#FFFFFF',
          borderRadius: '12px',
          padding: '16px 12px',
          textAlign: 'center',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)'
        }}>
          <div style={{
            fontSize: '24px',
            fontWeight: '700',
            color: '#059669',
            marginBottom: '4px'
          }}>89</div>
          <div style={{
            fontSize: '12px',
            color: '#6B7280',
            fontWeight: '500'
          }}>Followers</div>
        </div>
        <div style={{
          background: '#FFFFFF',
          borderRadius: '12px',
          padding: '16px 12px',
          textAlign: 'center',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)'
        }}>
          <div style={{
            fontSize: '24px',
            fontWeight: '700',
            color: '#059669',
            marginBottom: '4px'
          }}>12</div>
          <div style={{
            fontSize: '12px',
            color: '#6B7280',
            fontWeight: '500'
          }}>Achievements</div>
        </div>
      </div>

      {/* Recent Activities */}
      <div>
        <h2 style={{ 
          color: '#1F2937', 
          fontSize: '20px', 
          fontWeight: '600',
          marginBottom: '16px'
        }}>Recent Activities</h2>

        <div>
          {recentActivities.map((activity) => (
            <div key={activity.id} style={{
              background: '#FFFFFF',
              borderRadius: '16px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '16px 20px',
              marginBottom: '12px'
            }}>
              <div>
                <h3 style={{ 
                  color: '#1F2937', 
                  fontWeight: '600',
                  marginBottom: '4px'
                }}>
                  {activity.title}
                </h3>
                <p style={{ 
                  color: '#6B7280', 
                  fontSize: '14px' 
                }}>
                  {activity.timeAgo}
                </p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ 
                  color: '#1F2937', 
                  fontWeight: '600',
                  marginBottom: '4px'
                }}>
                  {activity.distance || activity.duration}
                </div>
                <div style={{ 
                  color: '#6B7280', 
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