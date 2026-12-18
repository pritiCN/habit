import React from 'react'
import { View } from 'react-native'
import { Calendar, DateData } from 'react-native-calendars'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { common } from '../../styles/common'
import { colors } from '../../styles/theme'
import { useApp } from '../../context/appContext'
import { getDateMillis, milliSecToSring } from '../../utils/date'

const CalenderPicker = ({}: {
    // mindate?: number
}) => {
    const {selectedFrequency, setSelectedFrequency, selectedStartDate, setSelectedStartDate, selectedEndDate, setSelectedEndDate, modalState} = useApp()
    const isStartDate = modalState.currentModal === 'StartDateModal';
    const isEndDate = modalState.currentModal === 'endDateCalenderPicker';
    const dates: number[] = isStartDate
        ? (selectedStartDate ? [selectedStartDate] : [])
        : isEndDate
        ? (selectedEndDate.date ? [selectedEndDate.date] : [])
        : (selectedFrequency.dates ?? [])
    const toggleDate = (day: DateData) => {
        const ms = new Date(day.year, day.month - 1, day.day).getTime() // local midnight
        if(isStartDate) {
            setSelectedStartDate(ms)
            // an end date before the new start date is no longer valid
            if(selectedEndDate.date && selectedEndDate.date < ms) {
                setSelectedEndDate({...selectedEndDate, date: undefined})
            }
            return
        }

        if(isEndDate) {
            setSelectedEndDate({...selectedEndDate, date: ms})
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
    const markedDates: Record<string, { selected: boolean; disabled?: boolean }> = {}
    dates.forEach((ms) => {
        markedDates[milliSecToSring(ms)] = { selected: true }
    })
    const today = getDateMillis(new Date())
    // end date can't be before the start date, or before today
    const minMs = isEndDate ? Math.max(selectedStartDate, today) : today
    const minimumDate = milliSecToSring(minMs)
    // the library never greys out today by itself
    if (minMs > today) {
        markedDates[milliSecToSring(today)] = { selected: false, disabled: true }
    }
    
    return (
        <>
            {
                modalState.currentModal !== 'endDateCalenderPicker' && (
                    <View style={common.sheetHandle} />
                )
            }
            
            <Calendar
                minDate={minimumDate}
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
