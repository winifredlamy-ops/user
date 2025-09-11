import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './CoachEvaluation.css'

const IconArrowLeft: React.FC = () => (
	<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
		<path d="M19 12H5M12 19l-7-7 7-7" />
	</svg>
)

const StarRating: React.FC<{
	label: string
	value: number
	onChange: (value: number) => void
}> = ({ label, value, onChange }) => {
	return (
		<div className="rating-item">
			<div className="rating-label">{label}</div>
			<div className="star-container">
				{[1, 2, 3, 4, 5].map((star) => (
					<button
						key={star}
						className={`star ${star <= value ? 'filled' : ''}`}
						onClick={() => onChange(star)}
						type="button"
					>
						<svg width="24" height="24" viewBox="0 0 24 24" fill="none">
							<path
								d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
								fill={star <= value ? '#FFB800' : 'none'}
								stroke="#FFB800"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
						</svg>
					</button>
				))}
			</div>
		</div>
	)
}

export const CoachEvaluation: React.FC = () => {
	const navigate = useNavigate()
	const [overallRating, setOverallRating] = useState(0)
	const [contentRating, setContentRating] = useState(0)
	const [venueRating, setVenueRating] = useState(0)
	const [communicationRating, setCommunicationRating] = useState(0)
	const [comment, setComment] = useState('')

	const handleSubmit = () => {
		// 验证是否所有评分都已填写
		if (overallRating === 0 || contentRating === 0 || venueRating === 0 || communicationRating === 0) {
			alert('请完成所有评分')
			return
		}
		
		// 提交评价
		alert('评价提交成功！')
		navigate('/coach-booking')
	}

	return (
		<div className="page evaluation-page">
			<div className="evaluation-header">
				<button className="back-btn" onClick={() => navigate('/coach-booking')}>
					<IconArrowLeft />
				</button>
				<h1 className="evaluation-title">我的评价</h1>
				<div className="header-placeholder"></div>
			</div>

			<div className="evaluation-content">
				<div className="rating-section">
					<StarRating
						label="您对本次服务的整体满意度"
						value={overallRating}
						onChange={setOverallRating}
					/>
					
					<StarRating
						label="讲解清晰流畅"
						value={contentRating}
						onChange={setContentRating}
					/>
					
					<StarRating
						label="讲解清晰流畅"
						value={venueRating}
						onChange={setVenueRating}
					/>
					
					<StarRating
						label="讲解清晰流畅"
						value={communicationRating}
						onChange={setCommunicationRating}
					/>
				</div>

				<div className="comment-section">
					<div className="comment-label">备注（选填）</div>
					<textarea
						className="comment-input"
						placeholder="写下你对这次课程的建议吧～"
						value={comment}
						onChange={(e) => setComment(e.target.value)}
						rows={4}
					/>
				</div>
			</div>

			<div className="evaluation-footer">
				<button className="submit-btn" onClick={handleSubmit}>
					提交
				</button>
			</div>
		</div>
	)
}