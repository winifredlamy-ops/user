import React from 'react'
import { useNavigate } from 'react-router-dom'
import './CoachBooking.css'

const Svg: React.FC<{ path: string; className?: string }> = ({ path, className }) => (
	<svg className={className} viewBox="0 0 24 24" width="20" height="20" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
		<path d={path} />
	</svg>
)

const IconClock: React.FC = () => <Svg path="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 6v6l4 2" className="info-icon" />
const IconMapPin: React.FC = () => <Svg path="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0zM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" className="info-icon" />
const IconUser: React.FC = () => <Svg path="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" className="info-icon" />
const IconArrowLeft: React.FC = () => <Svg path="M19 12H5M12 19l-7-7 7-7" />

export const CoachBooking: React.FC = () => {
	const navigate = useNavigate()

	return (
		<div className="page coach-booking-page">
			{/* 顶部标题栏 */}
			<div className="reservation-header">
				<button className="back-btn" onClick={() => navigate('/home')}>
					<IconArrowLeft />
				</button>
				<h1 className="page-title">我的约课</h1>
				<div className="header-placeholder"></div>
			</div>

			{/* 预约列表内容 */}
			<div className="reservation-content">
				{/* 预约卡片1 */}
				<div className="reservation-card">
					<div className="card-header">
						<div className="title-section">
							<h3 className="card-title">周末单次小团课体验-4人班/120分钟</h3>
							<div className="date-time">
								<IconClock />
								<span>2025年8月18日 14:00-16:00</span>
							</div>
						</div>
						<div className="status-section">
							<button className="status-btn pending">待确认</button>
						</div>
					</div>
					<div className="card-content">
						<div className="info-row">
							<IconMapPin />
							<span className="info-text">TT网球-24H 南油店 1号场</span>
						</div>
						<div className="card-footer">
							<button className="details-btn" onClick={() => navigate('/coach-booking-detail', { 
								state: {
									course: '周末单次小团课体验-4人班/120分钟',
									date: '2025年8月18日',
									timeSlot: '14:00-16:00',
									venue: '1号场',
									store: 'TT网球-24H 南油店',
									status: 'pending'
								}
							})}>详情</button>
						</div>
					</div>
				</div>

				{/* 预约卡片2 */}
				<div className="reservation-card">
					<div className="card-header">
						<div className="title-section">
							<h3 className="card-title">1对2私教体验课-室内60分钟</h3>
							<div className="date-time">
								<IconClock />
								<span>2025年8月15日 10:00-11:00</span>
							</div>
						</div>
						<div className="status-section">
							<button className="status-btn accepted">已确认</button>
						</div>
					</div>
					<div className="card-content">
						<div className="info-row">
							<IconUser />
							<span className="info-text">李教练</span>
						</div>
						<div className="info-row">
							<IconMapPin />
							<span className="info-text">TT网球-24H 南油店 2号场</span>
						</div>
						<div className="card-footer">
							<button className="details-btn" onClick={() => navigate('/coach-booking-detail', { 
								state: {
									course: '1对2私教体验课-室内60分钟',
									date: '2025年8月15日',
									timeSlot: '10:00-11:00',
									venue: '2号场',
									store: 'TT网球-24H 南油店',
									coach: '李教练',
									status: 'confirmed'
								}
							})}>详情</button>
							<button className="review-status" onClick={() => navigate('/coach-evaluation')}>待评价</button>
						</div>
					</div>
				</div>

				{/* 预约卡片3 - 已取消状态 */}
				<div className="reservation-card">
					<div className="card-header">
						<div className="title-section">
							<h3 className="card-title">1对1私教课程-室内60分钟</h3>
							<div className="date-time">
								<IconClock />
								<span>2025年8月12日 16:00-17:00</span>
							</div>
						</div>
						<div className="status-section">
							<button className="status-btn cancelled">已取消</button>
						</div>
					</div>
					<div className="card-content">
						<div className="info-row">
							<IconUser />
							<span className="info-text">张教练</span>
						</div>
						<div className="info-row">
							<IconMapPin />
							<span className="info-text">TT网球-24H 南油店 3号场</span>
						</div>
						<div className="card-footer">
							<button className="details-btn" onClick={() => navigate('/coach-booking-detail', {
								state: {
									course: '1对1私教课程-室内60分钟',
									date: '2025年8月12日',
									timeSlot: '16:00-17:00',
									venue: '3号场',
									store: 'TT网球-24H 南油店',
									coach: '张教练',
									status: 'cancelled'
								}
							})}>详情</button>
						</div>
					</div>
				</div>

				{/* 更多订单 */}
				<div className="more-orders">
					<button className="more-btn">查看更多预约记录</button>
				</div>
			</div>

			{/* 新建预约按钮 */}
			<div className="new-reservation">
				<button className="new-btn" onClick={() => navigate('/publish-coach-booking')}>
					<Svg path="M12 5v14M5 12h14" />
					预约教练
				</button>
			</div>
		</div>
	)
}