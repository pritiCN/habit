import React from 'react'
import { View } from 'react-native'
import { Calendar, DateData } from 'react-native-calendars'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { common } from '../../styles/common'
import { colors } from '../../styles/theme'
import { useApp } from '../../context/appContext'
import { milliSecToSring } from '../../utils/date'

const CalenderPicker = ({}: {
    // mindate?: number
}) => {
    const {selectedFrequency, setSelectedFrequency, modalState} = useApp()

    const dates = selectedFrequency.dates ?? []
    const toggleDate = (day: DateData) => {
        const date = day.dateString
        setSelectedFrequency({
            ...selectedFrequency,
            dates: dates.includes(date)
                ? dates.filter((d) => d !== date)
                : [...dates, date]
        })
    }
    // turn [timestamp, timestamp] into { '2026-12-01': { selected: true }, ... }
    const markedDates: Record<string, { selected: boolean; disabled?: boolean }> = {}
    dates.forEach((date) => {
        markedDates[date] = { selected: true }
    })
    
    return (
        <>
            {
                modalState.currentModal !== 'endDateCalenderPicker' && (
                    <View style={common.sheetHandle} />
                )
            }
            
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
