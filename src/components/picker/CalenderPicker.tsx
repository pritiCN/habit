import React from 'react'
import { View } from 'react-native'
import { Calendar, DateData } from 'react-native-calendars'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { common } from '../../styles/common'
import { colors } from '../../styles/theme'
import { useApp } from '../../context/appContext'
import { milliSecToSring } from '../../utils/date'

const CalenderPicker = () => {
    const {selectedFrequency, setSelectedFrequency, selectedStartDate, setSelectedStartDate, modalState} = useApp()
    const isStartDate = modalState.currentModal === 'StartDateModal';
    const dates: number[] = isStartDate
        ? (selectedStartDate ? [selectedStartDate] : [])
        : (selectedFrequency.dates ?? [])
    const toggleDate = (day: DateData) => {
        const ms = new Date(day.year, day.month - 1, day.day).getTime() // local midnight
        if(isStartDate) {
            setSelectedStartDate(ms)
            return
        }
        setSelectedFrequency({
            ...selectedFrequency,
            dates: dates.includes(ms)
                ? dates.filter((d) => d !== ms)
                : [...dates, ms]
        })
    }
    // turn [timestamp, timestamp] into { '2026-12-01': { selected: true }, ... }
    const markedDates: Record<string, { selected: boolean }> = {}
    dates.forEach((ms) => {
        markedDates[milliSecToSring(ms)] = { selected: true }
    })
    
    return (
        <>
            <View style={common.sheetHandle} />
            
            <Calendar
                minDate={milliSecToSring(Date.now())}
                onDayPress={toggleDate}
                markedDates={markedDates}
                renderArrow={(direction) => (
                    <Ionicons
                        name={direction === 'left' ? 'chevron-back' : 'chevron-forward'}
                        size={20}
                        color={colors.text}
                    />
                )}
                theme={{
                    calendarBackground: colors.surface,
                    monthTextColor: colors.text,
                    textMonthFontWeight: '700',
                    textSectionTitleColor: colors.textMuted,
                    dayTextColor: colors.text,
                    textDisabledColor: colors.border,
                    todayTextColor: colors.primary,
                    selectedDayBackgroundColor: colors.primary,
                    selectedDayTextColor: colors.onPrimary,
                }}
            />
        </>
    )
}

export default CalenderPicker
