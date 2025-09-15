import React, { useState } from 'react'
import './BookingPage.css'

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
  price59: number
  price44: number
}

// 定义预订数据类型
interface BookingSlot {
  timeSlotId: string
  venueId: string
  available: boolean
  bookedBy?: string
}

// 定义日期类型
interface DateOption {
  id: string
  label: string
  date: string
  isSelected: boolean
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

// 模拟时段数据 - 24小时覆盖
const timeSlots: TimeSlot[] = [
  // 凌晨时段 (00:00 - 06:00) - 价格较低
  { id: '0000-0030', start: '00:00', end: '00:30', price59: 39, price44: 39 },
  { id: '0030-0100', start: '00:30', end: '01:00', price59: 39, price44: 39 },
  { id: '0100-0130', start: '01:00', end: '01:30', price59: 39, price44: 39 },
  { id: '0130-0200', start: '01:30', end: '02:00', price59: 39, price44: 39 },
  { id: '0200-0230', start: '02:00', end: '02:30', price59: 39, price44: 39 },
  { id: '0230-0300', start: '02:30', end: '03:00', price59: 39, price44: 39 },
  { id: '0300-0330', start: '03:00', end: '03:30', price59: 39, price44: 39 },
  { id: '0330-0400', start: '03:30', end: '04:00', price59: 39, price44: 39 },
  { id: '0400-0430', start: '04:00', end: '04:30', price59: 39, price44: 39 },
  { id: '0430-0500', start: '04:30', end: '05:00', price59: 39, price44: 39 },
  { id: '0500-0530', start: '05:00', end: '05:30', price59: 39, price44: 39 },
  { id: '0530-0600', start: '05:30', end: '06:00', price59: 39, price44: 39 },

  // 早上时段 (06:00 - 12:00) - 中等价格
  { id: '0600-0630', start: '06:00', end: '06:30', price59: 49, price44: 49 },
  { id: '0630-0700', start: '06:30', end: '07:00', price59: 49, price44: 49 },
  { id: '0700-0730', start: '07:00', end: '07:30', price59: 49, price44: 49 },
  { id: '0730-0800', start: '07:30', end: '08:00', price59: 49, price44: 49 },
  { id: '0800-0830', start: '08:00', end: '08:30', price59: 49, price44: 49 },
  { id: '0830-0900', start: '08:30', end: '09:00', price59: 49, price44: 49 },
  { id: '0900-0930', start: '09:00', end: '09:30', price59: 49, price44: 49 },
  { id: '0930-1000', start: '09:30', end: '10:00', price59: 49, price44: 49 },
  { id: '1000-1030', start: '10:00', end: '10:30', price59: 49, price44: 49 },
  { id: '1030-1100', start: '10:30', end: '11:00', price59: 49, price44: 49 },
  { id: '1100-1130', start: '11:00', end: '11:30', price59: 49, price44: 49 },
  { id: '1130-1200', start: '11:30', end: '12:00', price59: 49, price44: 49 },

  // 下午时段 (12:00 - 18:00) - 高峰价格
  { id: '1200-1230', start: '12:00', end: '12:30', price59: 59, price44: 59 },
  { id: '1230-1300', start: '12:30', end: '13:00', price59: 59, price44: 59 },
  { id: '1300-1330', start: '13:00', end: '13:30', price59: 59, price44: 59 },
  { id: '1330-1400', start: '13:30', end: '14:00', price59: 59, price44: 59 },
  { id: '1400-1430', start: '14:00', end: '14:30', price59: 59, price44: 59 },
  { id: '1430-1500', start: '14:30', end: '15:00', price59: 59, price44: 59 },
  { id: '1500-1530', start: '15:00', end: '15:30', price59: 59, price44: 59 },
  { id: '1530-1600', start: '15:30', end: '16:00', price59: 59, price44: 59 },
  { id: '1600-1630', start: '16:00', end: '16:30', price59: 59, price44: 59 },
  { id: '1630-1700', start: '16:30', end: '17:00', price59: 59, price44: 59 },
  { id: '1700-1730', start: '17:00', end: '17:30', price59: 59, price44: 59 },
  { id: '1730-1800', start: '17:30', end: '18:00', price59: 59, price44: 59 },

  // 晚上时段 (18:00 - 22:00) - 高峰价格
  { id: '1800-1830', start: '18:00', end: '18:30', price59: 59, price44: 59 },
  { id: '1830-1900', start: '18:30', end: '19:00', price59: 59, price44: 59 },
  { id: '1900-1930', start: '19:00', end: '19:30', price59: 59, price44: 59 },
  { id: '1930-2000', start: '19:30', end: '20:00', price59: 59, price44: 59 },
  { id: '2000-2030', start: '20:00', end: '20:30', price59: 0, price44: 0 }, // 不可预定
  { id: '2030-2100', start: '20:30', end: '21:00', price59: 0, price44: 0 }, // 不可预定
  { id: '2100-2130', start: '21:00', end: '21:30', price59: 0, price44: 0 }, // 不可预定
  { id: '2130-2200', start: '21:30', end: '22:00', price59: 59, price44: 59 },

  // 夜晚时段 (22:00 - 24:00) - 低价格
  { id: '2200-2230', start: '22:00', end: '22:30', price59: 44, price44: 44 },
  { id: '2230-2300', start: '22:30', end: '23:00', price59: 44, price44: 44 },
  { id: '2300-2330', start: '23:00', end: '23:30', price59: 44, price44: 44 },
  { id: '2330-2400', start: '23:30', end: '24:00', price59: 44, price44: 44 },
]

// 日期选项
const dateOptions: DateOption[] = [
  { id: '0915', label: '周一09/15', date: '2025-09-15', isSelected: false },
  { id: '0916', label: '周二09/16', date: '2025-09-16', isSelected: true },
  { id: '0917', label: '周三09/17', date: '2025-09-17', isSelected: false },
]

// 生成24小时预订状态数据的函数
const generateMockBookings = (): BookingSlot[] => {
  const bookings: BookingSlot[] = []
  const unavailableSlots = ['2000-2030', '2030-2100', '2100-2130'] // 维护期不可预定的时段

  timeSlots.forEach(timeSlot => {
    venues.forEach(venue => {
      const isUnavailable = unavailableSlots.includes(timeSlot.id)
      bookings.push({
        timeSlotId: timeSlot.id,
        venueId: venue.id,
        available: !isUnavailable
      })
    })
  })

  return bookings
}

// 模拟预订状态数据 - 24小时覆盖
const mockBookings: BookingSlot[] = generateMockBookings()

export const BookingPage: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState('0916') // 默认选择周二
  const [selectedSlots, setSelectedSlots] = useState<{ timeSlotId: string, venueId: string }[]>([])

  // 获取特定时段和场地的预订状态
  const getBookingStatus = (timeSlotId: string, venueId: string) => {
    return mockBookings.find(b => b.timeSlotId === timeSlotId && b.venueId === venueId)
  }

  // 处理时段选择/取消选择
  const handleSlotSelect = (timeSlotId: string, venueId: string) => {
    const booking = getBookingStatus(timeSlotId, venueId)
    if (!booking?.available) return

    const slotKey = `${timeSlotId}-${venueId}`
    const isSelected = selectedSlots.some(slot => slot.timeSlotId === timeSlotId && slot.venueId === venueId)

    if (isSelected) {
      // 取消选择
      setSelectedSlots(prev => prev.filter(slot => !(slot.timeSlotId === timeSlotId && slot.venueId === venueId)))
    } else {
      // 添加选择
      setSelectedSlots(prev => [...prev, { timeSlotId, venueId }])
    }
  }

  // 计算总价
  const calculateTotal = () => {
    return selectedSlots.reduce((total, slot) => {
      const timeSlot = timeSlots.find(ts => ts.id === slot.timeSlotId)
      if (!timeSlot) return total
      return total + timeSlot.price59 // 使用price59作为默认价格
    }, 0)
  }

  // 处理日期选择
  const handleDateSelect = (dateId: string) => {
    setSelectedDate(dateId)
    setSelectedSlots([]) // 切换日期时清空选择
  }

  // 处理立即预定
  const handleBookNow = () => {
    if (selectedSlots.length === 0) {
      alert('请选择时段和场地')
      return
    }
    alert(`预定成功！共${selectedSlots.length}个时段，总计¥${calculateTotal()}`)
  }

  return (
    <div className="booking-page">
      {/* 顶部标题 */}
      <div className="page-header">
        <h1>订场</h1>
      </div>

      {/* 店铺选择头部 */}
      <div className="store-header">
        <div className="store-info">
          <div className="store-name">南油店</div>
          <div className="store-address">深圳市南山区南山大道南油第四工业区A栋3楼</div>
        </div>
        <button className="refresh-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
          </svg>
          刷新
        </button>
      </div>

      {/* 日期选择 */}
      <div className="date-selector">
        {dateOptions.map(date => (
          <button
            key={date.id}
            className={`date-option ${selectedDate === date.id ? 'selected' : ''}`}
            onClick={() => handleDateSelect(date.id)}
          >
            {date.label}
          </button>
        ))}
      </div>

      {/* 时段和场地选择表格 */}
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
                {timeSlot.start}
                <br />
                ~
                <br />
                {timeSlot.end}
              </div>
            </div>
            {venues.map(venue => {
              const booking = getBookingStatus(timeSlot.id, venue.id)
              const isSelected = selectedSlots.some(slot => slot.timeSlotId === timeSlot.id && slot.venueId === venue.id)
              const isAvailable = booking?.available ?? true
              const price = timeSlot.price59 || timeSlot.price44

              return (
                <div
                  key={venue.id}
                  className={`venue-cell ${!isAvailable ? 'unavailable' : ''} ${isSelected ? 'selected' : ''}`}
                  onClick={() => handleSlotSelect(timeSlot.id, venue.id)}
                >
                  {isAvailable && price > 0 ? (
                    <div className="available-slot">
                      ¥ {price}
                    </div>
                  ) : !isAvailable ? (
                    <div className="unavailable-slot">
                      不可预定
                    </div>
                  ) : null}
                </div>
              )
            })}
          </div>
        ))}
      </div>

      {/* 底部预定信息和按钮 */}
      <div className="booking-footer">
        <div className="booking-info">
          <span>预定{selectedSlots.length}，合计¥{calculateTotal()}</span>
        </div>
        <button
          className="book-now-btn"
          onClick={handleBookNow}
        >
          立即预定
        </button>
      </div>
    </div>
  )
}
