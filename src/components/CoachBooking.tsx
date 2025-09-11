import React from 'react'
import { useNavigate } from 'react-router-dom'
import './CoachBooking.css'

const Svg: React.FC<{ path: string; className?: string }> = ({ path, className }) => (
	<svg className={className} viewBox="0 0 24 24" width="16" height="16" aria-hidden>
		<path d={path} fill="currentColor" />
	</svg>
)

const IconClock: React.FC = () => <Svg path="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm3 11h-4V7h2v4h2Z" className="info-icon" />
const IconMapPin: React.FC = () => <Svg path="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" className="info-icon" />
const IconMoney: React.FC = () => <Svg path="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.41 16.09V20h-2.67v-1.93c-1.71-.36-3.16-1.46-3.27-3.4h1.96c.1 1.05.82 1.87 2.65 1.87 1.96 0 2.4-.98 2.4-1.59 0-.83-.44-1.61-2.67-2.14-2.48-.6-4.18-1.62-4.18-3.67 0-1.72 1.39-2.84 3.11-3.21V4h2.67v1.95c1.86.45 2.79 1.86 2.85 3.39H14.3c-.05-1.11-.64-1.87-2.22-1.87-1.5 0-2.4.68-2.4 1.64 0 .84.65 1.39 2.67 1.91s4.18 1.39 4.18 3.91c-.01 1.83-1.38 2.83-3.12 3.16z" className="info-icon" />
const IconUser: React.FC = () => <Svg path="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" className="info-icon" />

export const CoachBooking: React.FC = () => {
	const navigate = useNavigate()

	return (
		<div className="page coach-booking-page">
			{/* 顶部标题栏 */}
			<div className="reservation-header">
				<button className="back-btn" onClick={() => navigate('/home')}>
					<Svg path="M15 18l-6-6 6-6" />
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
						<div className="info-row">
							<IconMoney />
							<span className="info-text">¥300/2小时</span>
						</div>
						<div className="card-footer">
							<button className="details-btn" onClick={() => navigate('/coach-booking-detail', { 
								state: {
									course: '周末单次小团课体验-4人班/120分钟',
									date: '2025年8月18日',
									timeSlot: '14:00-16:00',
									venue: '1号场',
									store: 'TT网球-24H 南油店',
									price: '¥300/2小时',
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
						<div className="info-row">
							<IconMoney />
							<span className="info-text">¥250/1小时</span>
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
									price: '¥250/1小时',
									status: 'confirmed'
								}
							})}>详情</button>
							<button className="review-status" onClick={() => navigate('/coach-evaluation')}>待评价</button>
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