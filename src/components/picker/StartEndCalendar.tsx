import React from 'react'
import { Calendar } from 'react-native-calendars'
import { calendarTheme, colors } from '../../styles/theme'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { useApp } from '../../context/appContext'

const StartEndCalendar = ({current, minDate, markedDates, onSelectDate}: {
    current: string
    minDate: string
    markedDates: Record<string, any>
    onSelectDate: (date: string) => void
}) => {
    const {closeModal} = useApp();
    return (
        <Calendar 
            current={current}
            theme={calendarTheme}
            minDate={minDate}
            renderArrow={(direction) => (
                <Ionicons
                    name={direction === 'left' ? 'chevron-back' : 'chevron-forward'}
                    size={20}
                    color={colors.text}
                />
            )}
            markedDates={markedDates}
            onDayPress={(date) => {
                onSelectDate(date.dateString)
                closeModal();
            }}
        />
    )
}

export default StartEndCalendar