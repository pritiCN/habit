import React from 'react'
import { View } from 'react-native'
import { Calendar, DateData } from 'react-native-calendars'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { common } from '../../styles/common'
import { colors } from '../../styles/theme'
import { useApp } from '../../context/appContext'

const CalenderPicker = () => {
    const {selectedFrequency, setSelectedFrequency} = useApp()
    const dates = selectedFrequency.dates ?? [];

    const toggleDate = (day: DateData) => {
        setSelectedFrequency({
            ...selectedFrequency,
            dates: dates.includes(day.timestamp)
                ? dates.filter((d) => d !== day.timestamp)
                : [...dates, day.timestamp]
        })
    }
    // turn [timestamp, timestamp] into { '2026-12-01': { selected: true }, ... }
    const markedDates: Record<string, { selected: boolean }> = {}
    dates.forEach((ms) => {
        const key = new Date(ms).toISOString().split('T')[0]
        markedDates[key] = { selected: true }
    })
    
    return (
        <>
            <View style={common.sheetHandle} />

            <Calendar
                minDate={new Date().toISOString().split('T')[0]}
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
