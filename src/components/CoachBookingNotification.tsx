import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import './CoachBookingNotification.css'

const IconArrowLeft: React.FC = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M19 12H5M12 19l-7-7 7-7" />
  </svg>
)

const IconUser: React.FC = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
)

const IconMore: React.FC = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <circle cx="5" cy="12" r="2" />
    <circle cx="12" cy="12" r="2" />
    <circle cx="19" cy="12" r="2" />
  </svg>
)

export const CoachBookingNotification: React.FC = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const bookingData = location.state || {}

  // 获取当前时间
  const now = new Date()
  const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`

  // 格式化预约信息
  const storeName = bookingData.store || 'TT网球（南山中心店）'
  const bookingDate = bookingData.date || '2025年08月13日'
  const timeSlot = bookingData.timeSlot || '13:00-14:00'
  const courseType = bookingData.course || '1对2导师体验课'
  const venue = bookingData.venue || '室内6分钟'

  return (
    <div className="notification-page">
      <div className="notification-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <IconArrowLeft />
        </button>
        <h1 className="notification-title">TT网球俱乐部</h1>
        <button className="user-btn">
          <IconUser />
        </button>
      </div>

      <div className="notification-time">{currentTime}</div>

      <div className="notification-content">
        <div className="message-card" onClick={() => navigate('/coach-booking-detail', { state: bookingData })} style={{ cursor: 'pointer' }}>
          <div className="message-header">
            <h2 className="message-title">约课发布通知</h2>
            <button className="more-btn">
              <IconMore />
            </button>
          </div>

          <div className="message-body">
            <div className="info-row">
              <span className="info-label">门店名称</span>
              <span className="info-value">{storeName}</span>
            </div>
            <div className="info-row">
              <span className="info-label">预约时段</span>
              <span className="info-value">{bookingDate} 星期三 {timeSlot}</span>
            </div>
            <div className="info-row">
              <span className="info-label">预约项目</span>
              <span className="info-value">{courseType}-{venue}</span>
            </div>
          </div>

          <div className="message-footer">
            <div className="service-account">
              <div className="account-icon">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="#07c160">
                  <circle cx="12" cy="12" r="10" fill="#07c160"/>
                  <path d="M16 8l-6 6-2.5-2.5" stroke="white" strokeWidth="2" fill="none"/>
                </svg>
              </div>
              <span className="account-name">TT网球俱乐部</span>
              <span className="account-type">小程序</span>
            </div>
            <svg className="arrow-right" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#999">
              <path d="M9 18l6-6-6-6" strokeWidth="2"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}