import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import './CoachBookingDetail.css'

const Svg: React.FC<{ path: string; className?: string }> = ({ path, className }) => (
	<svg className={className} viewBox="0 0 24 24" width="20" height="20" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
		<path d={path} />
	</svg>
)

const IconCalendar: React.FC = () => <Svg path="M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
const IconClock: React.FC = () => <Svg path="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 6v6l4 2" />
const IconMapPin: React.FC = () => <Svg path="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
const IconPerson: React.FC = () => <Svg path="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
const IconEdit: React.FC = () => <Svg path="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
const IconX: React.FC = () => <Svg path="M18 6L6 18M6 6l12 12" />
const IconCourt: React.FC = () => <Svg path="M3 3h18v18H3V3zm2 2v14h14V5H5zm2 2h10v10H7V7zm2 2v6h6V9H9z" />
const IconBook: React.FC = () => <Svg path="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5H6.5A2.5 2.5 0 0 1 4 14.5v5zM4 19.5V4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v13H6.5A2.5 2.5 0 0 0 4 19.5z" />
const IconArrowLeft: React.FC = () => <Svg path="M19 12H5M12 19l-7-7 7-7" />

// 取消订单确认弹窗组件
const CancelOrderModal: React.FC<{
	isOpen: boolean;
	onClose: () => void;
	onConfirm: () => void;
}> = ({ isOpen, onClose, onConfirm }) => {
	if (!isOpen) return null;

	return (
		<div className="modal-overlay" onClick={onClose}>
			<div className="cancel-modal" onClick={(e) => e.stopPropagation()}>
				<div className="modal-header">
					<h3>提示</h3>
				</div>
				<div className="modal-content">
					<p className="cancelled-message">课程已取消</p>
				</div>
				<div className="modal-actions">
					<button className="modal-btn primary single" onClick={onConfirm}>
						确定
					</button>
				</div>
			</div>
		</div>
	);
};

// 不可取消提示弹窗组件
const CannotCancelModal: React.FC<{
	isOpen: boolean;
	onClose: () => void;
}> = ({ isOpen, onClose }) => {
	if (!isOpen) return null;

	return (
		<div className="modal-overlay" onClick={onClose}>
			<div className="cancel-modal cannot-cancel-modal" onClick={(e) => e.stopPropagation()}>
				<div className="modal-header">
					<h3>提示</h3>
				</div>
				<div className="modal-content">
					<div className="cannot-cancel-notice">
						<div className="notice-icon">⚠️</div>
						<p className="cannot-cancel-message">距离开课时间不满6小时，不可取消</p>
					</div>
				</div>
				<div className="modal-actions">
					<button className="modal-btn primary single" onClick={onClose}>
						我知道了
					</button>
				</div>
			</div>
		</div>
	);
};

export const CoachBookingDetail: React.FC = () => {
	const navigate = useNavigate()
	const location = useLocation()
	const [showCancelModal, setShowCancelModal] = useState(false)
	const [showCannotCancelModal, setShowCannotCancelModal] = useState(false)
	
	// 从location state获取预约数据
	const bookingData = location.state || {}
	
	// 模拟学员数据
	const studentInfo = {
		name: '李同学',
		phone: '139****8888',
		level: '初学者',
		note: bookingData.remarks || '有一定基础，希望提高技术水平'
	}
	
	// 模拟教练数据
	const coachInfo = {
		name: bookingData.coach || '张教练',
		avatar: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'40\' height=\'40\' viewBox=\'0 0 40 40\'%3E%3Ccircle cx=\'20\' cy=\'20\' r=\'20\' fill=\'%23e0e7ff\'/%3E%3Ccircle cx=\'20\' cy=\'16\' r=\'6\' fill=\'%236366f1\'/%3E%3Cpath d=\'M8 32c0-6.627 5.373-12 12-12s12 5.373 12 12\' fill=\'%236366f1\'/%3E%3C/svg%3E',
		intro: '资深网球教练，拥有10年教学经验。擅长初学者指导和技术提升。耐心细致，因材施教。'
	}
	
	// 检查是否可以取消订单（距离开课时间是否大于6小时）
	const canCancelOrder = () => {
		const dateStr = bookingData.date || '2025年8月15日'
		const timeStr = bookingData.timeSlot || '10:00-11:00'
		
		// 解析日期字符串
		const dateMatch = dateStr.match(/(\d{4})年(\d{1,2})月(\d{1,2})日/)
		if (!dateMatch) return false
		
		const [, year, month, day] = dateMatch
		
		// 解析时间字符串（取开始时间）
		const timeMatch = timeStr.match(/(\d{1,2}):(\d{2})/)
		if (!timeMatch) return false
		
		const [, hour, minute] = timeMatch
		
		// 创建课程开始时间
		const courseDate = new Date(
			parseInt(year), 
			parseInt(month) - 1, 
			parseInt(day), 
			parseInt(hour), 
			parseInt(minute)
		)
		
		// 获取当前时间
		const now = new Date()
		
		// 计算时间差（毫秒）
		const timeDiff = courseDate.getTime() - now.getTime()
		
		// 6小时 = 6 * 60 * 60 * 1000 毫秒
		const sixHours = 6 * 60 * 60 * 1000
		
		return timeDiff > sixHours
	}
	
	const handleCancelOrder = () => {
		if (canCancelOrder()) {
			setShowCancelModal(true)
		} else {
			setShowCannotCancelModal(true)
		}
	}
	
	const handleConfirmCancel = () => {
		setShowCancelModal(false)
		navigate('/coach-booking')
	}
	
	const handleCloseCancelModal = () => {
		setShowCancelModal(false)
	}
	
	const handleCloseCannotCancelModal = () => {
		setShowCannotCancelModal(false)
	}
	
	return (
		<div className="page coach-booking-detail">
			{/* 顶部导航栏 */}
			<div className="order-header">
				<button className="back-btn" onClick={() => navigate(-1)}>
					<IconArrowLeft />
				</button>
				<h1 className="header-title">预约详情</h1>
				<div className="header-placeholder"></div>
			</div>
			
			<div className="detail-content">
				<div className="detail-card">
					<div className="course-info">
						<h3 className="student-title">课程信息</h3>
						<div className="course-title-with-icon">
							<IconBook />
							<h3 className="course-title-small">
								{bookingData.course || '1对2导师体验课'}
							</h3>
						</div>
						
						<div className="course-details">
							<div className="detail-row">
								<IconCalendar />
								<span>
									{bookingData.date || '08月13日'} {bookingData.timeSlot || '13:00-14:00'}
								</span>
							</div>
							
							<div className="detail-row">
								<IconCourt />
								<span>
									{bookingData.venue || '室内6分钟'}
								</span>
							</div>
							
							<div className="detail-row">
								<IconMapPin />
								<span>{bookingData.store || 'TT网球（南山中心店）'}</span>
							</div>
							
							{bookingData.coach && (
								<div className="detail-row">
									<IconPerson />
									<span>{coachInfo.name}</span>
								</div>
							)}
						</div>
						
						{bookingData.coach && (
							<div className="instructor-section">
								<div className="instructor-avatar">
									<img src={coachInfo.avatar} alt="教练头像" />
								</div>
								<div className="instructor-intro">
									<p>{coachInfo.intro}</p>
								</div>
							</div>
						)}
					</div>
				</div>
				
				{/* 学员信息卡片 */}
				<div className="detail-card">
					<div className="student-info">
						<h3 className="student-title">学员信息</h3>
						<div className="student-details">
							<div className="student-header">
								<div className="student-avatar">
									<IconPerson />
								</div>
								<div className="student-basic">
									<div className="student-name">{studentInfo.name}</div>
									<div className="student-level">{studentInfo.level}</div>
								</div>
							</div>
							<div className="student-contact">
								<span className="phone-label">联系电话：</span>
								<span className="phone-number">{studentInfo.phone}</span>
							</div>
							{studentInfo.note && (
								<div className="student-note">
									<div className="note-label">学员备注：</div>
									<div className="note-content">{studentInfo.note}</div>
								</div>
							)}
						</div>
					</div>
				</div>
				
				{/* 取消原因信息 - 仅在已取消状态下显示 */}
				{bookingData.status === 'cancelled' && (
					<div className="detail-card">
						<div className="cancel-info">
							<h3 className="student-title">取消原因</h3>
							<div className="cancel-details">
								<div className="order-row">
									<span className="order-label">取消原因</span>
									<span className="order-value">教练临时有事取消</span>
								</div>
								<div className="order-row">
									<span className="order-label">退款状态</span>
									<span className="order-value refunded">已全额退款</span>
								</div>
							</div>
						</div>
					</div>
				)}

				<div className="order-info">
					<div className="order-row">
						<span className="order-label">订单号</span>
						<span className="order-value">20250811000001</span>
					</div>
					<div className="order-row">
						<span className="order-label">总价</span>
						<span className="order-price">¥200</span>
					</div>
				</div>
			</div>
			
			<div className="detail-actions">
				<button className="change-btn" onClick={() => navigate('/publish-coach-booking', { state: bookingData })}>
					<IconEdit />
					<span>更改预约</span>
				</button>
				<button className="confirm-btn" onClick={handleCancelOrder}>
					<IconX />
					<span>取消订单</span>
				</button>
			</div>
			
			<CancelOrderModal 
				isOpen={showCancelModal}
				onClose={handleCloseCancelModal}
				onConfirm={handleConfirmCancel}
			/>
			
			<CannotCancelModal 
				isOpen={showCannotCancelModal}
				onClose={handleCloseCannotCancelModal}
			/>
		</div>
	)
}