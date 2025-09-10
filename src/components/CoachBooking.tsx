import React from 'react'
import { useNavigate } from 'react-router-dom'
import './CoachBooking.css'

const Svg: React.FC<{ path: string; className?: string }> = ({ path, className }) => (
	<svg className={className} viewBox="0 0 24 24" width="20" height="20" aria-hidden>
		<path d={path} fill="currentColor" />
	</svg>
)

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
							<div className="date-time">2025年8月18日 14:00-16:00</div>
						</div>
						<div className="status-section">
							<button className="status-btn pending">待确认</button>
						</div>
					</div>
					<div className="card-content">
						<div className="info-row">
							<span className="info-label">教练：</span>
							<span className="info-text">张教练</span>
						</div>
						<div className="info-row">
							<span className="info-label">场地：</span>
							<span className="info-text">TT网球-24H 南油店 1号场</span>
						</div>
						<div className="info-row">
							<span className="info-label">费用：</span>
							<span className="info-text">¥300/2小时</span>
						</div>
						<div className="card-footer">
							<button className="details-btn">查看详情</button>
							<div className="review-status">等待教练确认</div>
						</div>
					</div>
				</div>

				{/* 预约卡片2 */}
				<div className="reservation-card">
					<div className="card-header">
						<div className="title-section">
							<h3 className="card-title">网球基础训练</h3>
							<div className="date-time">2025年8月15日 10:00-12:00</div>
						</div>
						<div className="status-section">
							<button className="status-btn accepted">已确认</button>
						</div>
					</div>
					<div className="card-content">
						<div className="info-row">
							<span className="info-label">教练：</span>
							<span className="info-text">李教练</span>
						</div>
						<div className="info-row">
							<span className="info-label">场地：</span>
							<span className="info-text">TT网球-24H 南油店 2号场</span>
						</div>
						<div className="info-row">
							<span className="info-label">费用：</span>
							<span className="info-text">¥250/2小时</span>
						</div>
						<div className="card-footer">
							<button className="details-btn">查看详情</button>
							<div className="review-status">已确认</div>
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