import React, { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import './PublishCoachBooking.css'
import { Toast } from './Toast'

// 定义场地数据类型
interface Venue {
  id: string
  name: string
}

// 定义时段类型
interface TimeSlot {
  id: string
  start: string
  end: string
}

// 定义预订数据类型
interface BookingSlot {
  timeSlotId: string
  venueId: string
  available: boolean
  bookedBy?: string
}

const Svg: React.FC<{ path: string; className?: string }> = ({ path, className }) => (
	<svg className={className} viewBox="0 0 24 24" width="20" height="20" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
		<path d={path} />
	</svg>
)

const IconChevronDown: React.FC = () => <Svg path="M6 9l6 6 6-6" />
const IconChevronUp: React.FC = () => <Svg path="M18 15l-6-6-6 6" />
const IconChevronLeft: React.FC = () => <Svg path="M15 18l-6-6 6-6" />
const IconChevronRight: React.FC = () => <Svg path="M9 18l6-6-6-6" />
const IconSave: React.FC = () => <Svg path="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z" />
const IconSend: React.FC = () => <Svg path="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
const IconArrowLeft: React.FC = () => <Svg path="M19 12H5M12 19l-7-7 7-7" />

const storeOptions = [
	"TT网球（福田店）",
	"TT网球（南山店）"
]

// 门店选择组件
const CheckboxField: React.FC<{ 
	label: string; 
	options: string[];
	values: string[];
	onChange: (values: string[]) => void;
	disabled?: boolean;
	singleSelect?: boolean;
}> = ({ label, options, values, onChange, disabled = false, singleSelect = false }) => {
	const handleCheckboxChange = (option: string) => {
		if (disabled) return;
		if (singleSelect) {
			// 单选模式：如果点击已选中的选项则取消选择，否则只选择当前选项
			if (values.includes(option)) {
				onChange([]);
			} else {
				onChange([option]);
			}
		} else {
			// 多选模式：原来的逻辑
			if (values.includes(option)) {
				onChange(values.filter(v => v !== option));
			} else {
				onChange([...values, option]);
			}
		}
	};

	return (
		<div className="form-field">
			<label className="field-label">{label}</label>
			<div className="checkbox-group">
				{options.map((option, index) => (
					<label key={index} className="checkbox-item">
						<input 
							type="checkbox" 
							value={option}
							checked={values.includes(option)}
							onChange={() => handleCheckboxChange(option)}
							disabled={disabled}
						/>
						<span className="checkbox-label">{option}</span>
					</label>
				))}
			</div>
		</div>
	)
}


// 模拟场地数据
const venues: Venue[] = [
  { id: '1', name: '1号场' },
  { id: '2', name: '2号场' },
  { id: '3', name: '3号场' },
  { id: '4', name: '4号场' },
  { id: '5', name: '5号场' },
  { id: '6', name: '6号场' },
]

// 模拟时段数据 - 简化为常用时段
const timeSlots: TimeSlot[] = [
  { id: '0600-0700', start: '06:00', end: '07:00' },
  { id: '0700-0800', start: '07:00', end: '08:00' },
  { id: '0800-0900', start: '08:00', end: '09:00' },
  { id: '0900-1000', start: '09:00', end: '10:00' },
  { id: '1000-1100', start: '10:00', end: '11:00' },
  { id: '1100-1200', start: '11:00', end: '12:00' },
  { id: '1200-1300', start: '12:00', end: '13:00' },
  { id: '1300-1400', start: '13:00', end: '14:00' },
  { id: '1400-1500', start: '14:00', end: '15:00' },
  { id: '1500-1600', start: '15:00', end: '16:00' },
  { id: '1600-1700', start: '16:00', end: '17:00' },
  { id: '1700-1800', start: '17:00', end: '18:00' },
  { id: '1800-1900', start: '18:00', end: '19:00' },
  { id: '1900-2000', start: '19:00', end: '20:00' },
  { id: '2000-2100', start: '20:00', end: '21:00' },
  { id: '2100-2200', start: '21:00', end: '22:00' },
]

// 模拟预订状态数据
const mockBookings: BookingSlot[] = [
  { timeSlotId: '0800-0900', venueId: '1', available: false, bookedBy: '早起鸟' },
  { timeSlotId: '0900-1000', venueId: '2', available: false, bookedBy: 'Don' },
  { timeSlotId: '1400-1500', venueId: '3', available: false, bookedBy: '王教练' },
  { timeSlotId: '1900-2000', venueId: '5', available: false, bookedBy: '夜猫子' },
]

const courseOptions = [
	{ id: '1', name: "1对1私教", duration: "60分钟", price: "¥300" },
	{ id: '2', name: "1对2私教", duration: "60分钟", price: "¥200/人" },
	{ id: '3', name: "1对1导师", duration: "60分钟", price: "¥200" },
	{ id: '4', name: "1对2导师", duration: "60分钟", price: "¥150/人" },
	{ id: '5', name: "小团课", duration: "120分钟", price: "¥150/人" }
]

const remarkTemplates = [
	"初学者",
	"有基础，需要提高技巧",
	"高级学员",
	"青少年培训"
]

// 时段和场地网格组件
const TimeVenueGrid: React.FC<{
	selectedSlot: { timeSlotId: string, venueId: string } | null
	onSlotSelect: (timeSlotId: string, venueId: string) => void
}> = ({ selectedSlot, onSlotSelect }) => {
	const getBookingStatus = (timeSlotId: string, venueId: string) => {
		return mockBookings.find(b => b.timeSlotId === timeSlotId && b.venueId === venueId)
	}

	const handleSlotSelect = (timeSlotId: string, venueId: string) => {
		const booking = getBookingStatus(timeSlotId, venueId)
		if (booking?.available !== false) {
			onSlotSelect(timeSlotId, venueId)
		}
	}

	return (
		<div className="form-field">
			<label className="field-label">时段和场地选择</label>
			<div className="booking-grid">
				<div className="grid-header">
					<div className="time-header">时段</div>
					{venues.map(venue => (
						<div key={venue.id} className="venue-header">
							{venue.name}
						</div>
					))}
				</div>

				{timeSlots.map(timeSlot => (
					<div key={timeSlot.id} className="grid-row">
						<div className="time-cell">
							<div className="time-range">
								{timeSlot.start}<br />~<br />{timeSlot.end}
							</div>
						</div>
						{venues.map(venue => {
							const booking = getBookingStatus(timeSlot.id, venue.id)
							const isSelected = selectedSlot?.timeSlotId === timeSlot.id && selectedSlot?.venueId === venue.id
							const isAvailable = booking?.available !== false
							
							return (
								<div 
									key={venue.id}
									className={`venue-cell ${!isAvailable ? 'unavailable' : ''} ${isSelected ? 'selected' : ''}`}
									onClick={() => handleSlotSelect(timeSlot.id, venue.id)}
								>
									{isAvailable ? (
										<div className="available-slot"></div>
									) : (
										<div className="booked-slot"></div>
									)}
								</div>
							)
						})}
					</div>
				))}
			</div>
		</div>
	)
}

// 日历选择组件
const CalendarField: React.FC<{ 
	label: string; 
	selectedDate: string;
	onDateSelect: (date: string) => void;
	disabled?: boolean;
}> = ({ label, selectedDate, onDateSelect, disabled = false }) => {
	const [currentMonth, setCurrentMonth] = useState(new Date(2025, 7, 1)) // 2025年8月
	
	const getDaysInMonth = (date: Date) => {
		const year = date.getFullYear()
		const month = date.getMonth()
		const firstDay = new Date(year, month, 1)
		const lastDay = new Date(year, month + 1, 0)
		const daysInMonth = lastDay.getDate()
		const startingDayOfWeek = firstDay.getDay()
		
		const days = []
		
		for (let i = startingDayOfWeek - 1; i >= 0; i--) {
			const prevDate = new Date(year, month, -i)
			days.push({
				date: prevDate.getDate(),
				isCurrentMonth: false,
				fullDate: prevDate
			})
		}
		
		for (let day = 1; day <= daysInMonth; day++) {
			const currentDate = new Date(year, month, day)
			days.push({
				date: day,
				isCurrentMonth: true,
				fullDate: currentDate
			})
		}
		
		const remainingDays = 42 - days.length
		for (let day = 1; day <= remainingDays; day++) {
			const nextDate = new Date(year, month + 1, day)
			days.push({
				date: day,
				isCurrentMonth: false,
				fullDate: nextDate
			})
		}
		
		return days
	}
	
	const formatDate = (date: Date) => {
		const month = date.getMonth() + 1
		const day = date.getDate()
		const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
		const weekday = weekdays[date.getDay()]
		return `${month.toString().padStart(2, '0')}月${day.toString().padStart(2, '0')}日 ${weekday}`
	}
	
	const isDateSelected = (date: Date) => {
		if (!selectedDate) return false
		return formatDate(date) === selectedDate
	}
	
	const isDateAvailable = (date: Date) => {
		const minDate = new Date(2025, 7, 10) // 2025年8月10日开始可选
		minDate.setHours(0, 0, 0, 0)
		return date >= minDate
	}
	
	const handleDateSelect = (date: Date) => {
		if (disabled) return;
		if (isDateAvailable(date)) {
			onDateSelect(formatDate(date))
		}
	}
	
	const changeMonth = (increment: number) => {
		setCurrentMonth(prev => {
			const newDate = new Date(prev)
			newDate.setMonth(prev.getMonth() + increment)
			return newDate
		})
	}
	
	const days = getDaysInMonth(currentMonth)
	const monthYear = `${currentMonth.getFullYear()}年${(currentMonth.getMonth() + 1).toString().padStart(2, '0')}月`
	
	return (
		<div className="form-field">
			<label className="field-label">{label}</label>
			<div className="calendar-container">
				<div className="calendar-header">
					<button 
						type="button"
						className="calendar-nav-btn"
						onClick={() => changeMonth(-1)}
					>
						<IconChevronLeft />
					</button>
					<span className="calendar-month-year">{monthYear}</span>
					<button 
						type="button"
						className="calendar-nav-btn"
						onClick={() => changeMonth(1)}
					>
						<IconChevronRight />
					</button>
				</div>
				<div className="calendar-weekdays">
					{['日', '一', '二', '三', '四', '五', '六'].map(weekday => (
						<div key={weekday} className="calendar-weekday">{weekday}</div>
					))}
				</div>
				<div className="calendar-days">
					{days.map((day, index) => (
						<button
							key={index}
							type="button"
							className={`calendar-day ${
								!day.isCurrentMonth ? 'other-month' : ''
							} ${
								isDateSelected(day.fullDate) ? 'selected' : ''
							} ${
								!isDateAvailable(day.fullDate) || disabled ? 'disabled' : ''
							}`}
							onClick={() => handleDateSelect(day.fullDate)}
							disabled={!isDateAvailable(day.fullDate) || disabled}
						>
							{day.date}
						</button>
					))}
				</div>
			</div>
		</div>
	)
}

// 课程选择组件
const CourseSelectionField: React.FC<{ 
	label: string; 
	courses: Array<{id: string, name: string, duration: string, price: string}>;
	selectedCourse: string;
	onCourseSelect: (courseId: string) => void;
	disabled?: boolean;
}> = ({ label, courses, selectedCourse, onCourseSelect, disabled = false }) => {
	return (
		<div className="form-field">
			<label className="field-label">{label}</label>
			<div className="course-grid">
				{courses.map((course) => (
					<div 
						key={course.id} 
						className={`course-grid-item ${selectedCourse === course.id ? 'selected' : ''} ${disabled ? 'disabled' : ''}`}
						onClick={() => !disabled && onCourseSelect(course.id)}
					>
						<div className="course-name">{course.name}</div>
						<div className="course-duration">{course.duration}</div>
						<div className="course-price">{course.price}</div>
						{selectedCourse === course.id && (
							<div className="course-check">✓</div>
						)}
					</div>
				))}
			</div>
		</div>
	)
}

// 教练选择组件
const CoachSelectionField: React.FC<{
	label: string;
	coaches: Array<{id: string, name: string, avatar?: string, description?: string}>;
	selectedCoach: string;
	onCoachSelect: (coachId: string) => void;
}> = ({ label, coaches, selectedCoach, onCoachSelect }) => {
	return (
		<div className="form-field">
			<label className="field-label">{label}</label>
			<div className="coach-grid">
				{coaches.map((coach) => (
					<div
						key={coach.id}
						className={`coach-grid-item ${selectedCoach === coach.id ? 'selected' : ''}`}
						onClick={() => onCoachSelect(coach.id)}
					>
						<div className="coach-avatar">{coach.avatar}</div>
						<div className="coach-name">{coach.name}</div>
						{coach.description && (
							<div className="coach-description">{coach.description}</div>
						)}
						{selectedCoach === coach.id && (
							<div className="coach-check">✓</div>
						)}
					</div>
				))}
			</div>
		</div>
	)
}

// 备注字段组件
const RemarkField: React.FC<{ 
	label: string; 
	placeholder: string;
	value: string;
	onChange: (value: string) => void;
}> = ({ label, placeholder, value, onChange }) => {
	return (
		<div className="form-field">
			<label className="field-label">{label}</label>
			<div className="remark-content">
				<div className="template-buttons">
					{remarkTemplates.map((template, index) => (
						<button 
							key={index}
							className="template-btn"
							onClick={() => onChange(template)}
						>
							{template}
						</button>
					))}
				</div>
				<textarea 
					className="input-textarea"
					placeholder={placeholder}
					value={value}
					onChange={(e) => onChange(e.target.value)}
					rows={4}
				/>
			</div>
		</div>
	)
}

export const PublishCoachBooking: React.FC = () => {
	const navigate = useNavigate()
	const location = useLocation()
	const editData = location.state // 从详情页传递过来的数据
	
	const [selectedStores, setSelectedStores] = useState<string[]>([])
	const [selectedDate, setSelectedDate] = useState('')
	const [selectedCourse, setSelectedCourse] = useState<string>('')
	const [selectedCoach, setSelectedCoach] = useState<string>('')
	const [selectedSlot, setSelectedSlot] = useState<{ timeSlotId: string, venueId: string } | null>(null)
	const [studentPhone, setStudentPhone] = useState('')
	const [studentNickname, setStudentNickname] = useState('')
	const [remarks, setRemarks] = useState('')
	const [showToast, setShowToast] = useState(false)
	const [selectedValueOption, setSelectedValueOption] = useState<string>('')
	const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>('')
	
	// 模拟教练数据库
	const coachDatabase = [
		{ id: '1', name: '张教练', avatar: '👨‍🏫', description: '适合初学' },
		{ id: '2', name: '李教练', avatar: '👩‍🏫', description: '活力型' },
		{ id: '3', name: '王教练', avatar: '🧑‍🏫', description: '激励型' },
		{ id: '4', name: '陈教练', avatar: '👨‍💼', description: '技巧专家' },
		{ id: '5', name: '刘教练', avatar: '👩‍💼', description: '耐心细致' },
		{ id: '6', name: '赵教练', avatar: '🧑‍💼', description: '战术分析' },
	]
	
	// 如果有编辑数据，预填充表单
	useEffect(() => {
		if (editData) {
			// 预填充门店  
			if (editData.store) {
				// 转换门店名称格式
				if (editData.store.includes('南油店')) {
					setSelectedStores(['TT网球（南山店）'])
				} else if (editData.store.includes('福田')) {
					setSelectedStores(['TT网球（福田店）'])
				}
			}
			
			// 预填充日期
			if (editData.date) {
				// 将日期格式转换为CalendarField组件期望的格式
				// editData.date 格式如 "2025年8月15日"
				// 需要转换为 "08月15日 星期X" 格式
				const dateMatch = editData.date.match(/(\d+)年(\d+)月(\d+)日/)
				if (dateMatch) {
					const year = parseInt(dateMatch[1])
					const month = parseInt(dateMatch[2])
					const day = parseInt(dateMatch[3])
					
					// 创建日期对象以获取星期几
					const dateObj = new Date(year, month - 1, day)
					const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
					const weekday = weekdays[dateObj.getDay()]
					
					// 格式化为 "08月15日 星期五" 格式
					const monthStr = month.toString().padStart(2, '0')
					const dayStr = day.toString().padStart(2, '0')
					const dateStr = `${monthStr}月${dayStr}日 ${weekday}`
					setSelectedDate(dateStr)
				}
			}
			
			// 预填充课程类型
			if (editData.course) {
				// 根据课程名称匹配课程ID
				const course = courseOptions.find(c => {
					if (editData.course.includes('1对2') && editData.course.includes('私教')) {
						return c.name === '1对2私教'
					} else if (editData.course.includes('1对2') && editData.course.includes('导师')) {
						return c.name === '1对2导师'
					}
					return false
				})
				if (course) {
					setSelectedCourse(course.id)
				}
			}
			
			// 预填充教练
			if (editData.coach) {
				const coach = coachDatabase.find(c => c.name === editData.coach)
				if (coach) {
					setSelectedCoach(coach.id)
				}
			}
		}
	}, [editData])
	
	const handleSlotSelect = (timeSlotId: string, venueId: string) => {
		setSelectedSlot({ timeSlotId, venueId })
	}
	
	const handleSubmit = () => {
		if (!studentPhone || !studentNickname) {
			alert('请填写联系方式和姓名')
			return
		}

		setShowToast(true)
		setTimeout(() => {
			if (editData) {
				// 如果是编辑模式，返回到"我的约课"页面
				navigate('/coach-booking')
			} else {
				// 如果是新建模式，导航到通知页面
				navigate('/coach-booking-notification', {
					state: {
						stores: selectedStores,
						date: selectedDate,
						course: selectedCourse,
						timeSlot: selectedSlot?.timeSlotId,
						venue: selectedSlot?.venueId,
						coach: selectedCoach,
						studentPhone,
						studentNickname,
						remarks
					}
				})
			}
		}, 2000)
	}
	
	return (
		<div className="page publish-coach-booking">
			<div className="publish-header">
				<button className="back-btn" onClick={() => navigate('/coach-booking')}>
					<IconArrowLeft />
				</button>
				<h1 className="publish-title">预约教练</h1>
				<div className="header-placeholder"></div>
			</div>
			
			<div className="publish-content">
				<CheckboxField 
					label="网球门店" 
					options={storeOptions}
					values={selectedStores}
					onChange={setSelectedStores}
					disabled={!!editData}
					singleSelect={true}
				/>
				
				<CalendarField 
					label="日期选择" 
					selectedDate={selectedDate}
					onDateSelect={setSelectedDate}
					disabled={!!editData}
				/>
				
				{selectedDate && (
					<TimeVenueGrid 
						selectedSlot={selectedSlot}
						onSlotSelect={handleSlotSelect}
					/>
				)}
				
				<CourseSelectionField 
					label="课程类型" 
					courses={courseOptions}
					selectedCourse={selectedCourse}
					onCourseSelect={setSelectedCourse}
					disabled={!!editData}
				/>
				
				<CoachSelectionField 
					label="指定教练 (选填)"
					coaches={coachDatabase}
					selectedCoach={selectedCoach}
					onCoachSelect={setSelectedCoach}
				/>
				
				{/* 学员信息 */}
				<div className="booking-section">
				<h3 className="section-title">学员信息</h3>
				
				<div className="form-field">
					<label className="field-label">联系方式</label>
					<div className="field-input">
						<input 
							type="tel" 
							className="input-text"
							placeholder="请输入手机号"
							value={studentPhone}
							onChange={(e) => setStudentPhone(e.target.value)}
						/>
					</div>
				</div>
				
				<div className="form-field">
					<label className="field-label">姓名</label>
					<div className="field-input">
						<input 
							type="text" 
							className="input-text"
							placeholder="请输入姓名"
							value={studentNickname}
							onChange={(e) => setStudentNickname(e.target.value)}
						/>
					</div>
				</div>
				
				<RemarkField 
					label="备注 (选填)" 
					placeholder="请输入备注"
					value={remarks}
					onChange={setRemarks}
				/>
			</div>
			
			{/* 优惠卡券 */}
			<div className="booking-section">
				<h3 className="section-title">优惠卡券</h3>
				
				<div className="coupon-item">
					<input
						type="radio"
						id="store-value"
						name="payment-method"
						className="coupon-checkbox"
						checked={selectedPaymentMethod === 'store-value'}
						onChange={() => setSelectedPaymentMethod('store-value')}
					/>
					<label htmlFor="store-value" className="coupon-label">储值并付款</label>
				</div>

				<div className="coupon-values">
					<span
						className={`value-option ${selectedValueOption === '500' ? 'selected' : ''}`}
						onClick={() => setSelectedValueOption(selectedValueOption === '500' ? '' : '500')}
					>
						充500赠100
					</span>
					<span
						className={`value-option ${selectedValueOption === '1000' ? 'selected' : ''}`}
						onClick={() => setSelectedValueOption(selectedValueOption === '1000' ? '' : '1000')}
					>
						充1000赠250
					</span>
				</div>

				<div className="coupon-item">
					<input
						type="radio"
						id="wechat-pay"
						name="payment-method"
						className="coupon-checkbox"
						checked={selectedPaymentMethod === 'wechat-pay'}
						onChange={() => setSelectedPaymentMethod('wechat-pay')}
					/>
					<label htmlFor="wechat-pay" className="coupon-label">微信支付</label>
				</div>
				
				<div className="refund-notice">
					<p className="notice-title">退课须知：</p>
					<p className="notice-text">距离开课时间大于6小时取消预约，支持全额退款；</p>
					<p className="notice-text">距离开课时间不满6小时，不可取消。</p>
				</div>
			</div>
			
			</div>
			
			<div className="publish-actions">
				<button className="save-btn" onClick={() => alert('已保存草稿')}>
					<IconSave />
					<span>保存</span>
				</button>
				<button className="publish-btn" onClick={handleSubmit}>
					<IconSend />
					<span>提交预约</span>
				</button>
			</div>
			
			{showToast && (
				<Toast 
					message={editData ? "更改成功" : "预约成功"} 
					type="success"
					onClose={() => setShowToast(false)}
				/>
			)}
		</div>
	)
}