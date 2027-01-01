import React from 'react'
import { Calendar } from 'react-native-calendars';
import Ionicons from 'react-native-vector-icons/Ionicons'
import { colors } from '../../../styles/theme';
import { styles } from '../../../styles/HabitDetails.styles';
import { useHabits } from '../../../context/HabitsContext';
import { milliSecToSring } from '../../../utils/date';
import { useApp } from '../../../context/appContext';
import { Text, TouchableOpacity, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';


const TabActivityCalendar = () => {
    const {currentHabit: habit} = useHabits()
    const {getColor, selectedDate, setSelectedDate} = useApp()
    const markedDates: Record<string, any> = {}
    const habitColor = getColor(habit?.colorId ?? '');
    
    habit?.completedDates?.forEach((ms) => {
        markedDates[ms] = {
            customStyles: {
                container: {
                    backgroundColor: `${habitColor}33`,
                    borderRadius: 6,
                },
                text: {
                    color: habitColor,
                    fontWeight: '600',
                },
            },
        }
    })

    // Today: outline in the habit color, keeping the completed tint if it's done
    const todayKey = milliSecToSring(Date.now())
    const todayStyles = markedDates[todayKey]?.customStyles
    markedDates[todayKey] = {
        customStyles: {
            container: {
                ...todayStyles?.container,    // keeps the tinted background if today is completed
                borderWidth: 1.5,
                borderColor: habitColor,
                borderRadius: 6,
            },
            text: {
                ...todayStyles?.text,
                color: habitColor,
                fontWeight: '700',
            },
        },
    }

    return (
        <Calendar
            markingType="custom"
            // markedDates={markedDates}
            renderArrow={(direction) => (
                <Ionicons
                    name={direction === 'left' ? 'chevron-back' : 'chevron-forward'}
                    size={20}
                    color={colors.text}
                />
            )}
            dayComponent={({date, state}) => {
                if(!date) return null;
                if(state === 'disabled') return null

                const doneDates = habit?.completedDates
                const progressDates = habit?.dayProgress ?? {}
                const hasDone = doneDates?.includes(date.dateString)
                const hasProgress = progressDates[date.dateString] ?? false;
                let progressText = '';
                if(hasProgress && hasProgress.get !== hasProgress.set) {
                    progressText = `${hasProgress.get ?? 0}/${hasProgress.set}`
                }
                
                return (
                    <TouchableOpacity 
                        style={[
                            styles.calendarDay,
                            hasDone && { backgroundColor: '#4caf5033' },
                            selectedDate === date.dateString && { borderWidth: 1.5, borderColor: habitColor },
                            hasProgress && progressText !== '' && (hasProgress.get ?? 0) > 0 && { backgroundColor: '#ffc10733' }
                        ]}
                        onPress={() => setSelectedDate(date.dateString)}
                    >
                        <Text>{date.day}</Text>   
                        {hasDone && <MaterialCommunityIcons name="check" color="#4caf50" size={14} />}   
                        {progressText !== '' && <Text style={styles.calendarProgressText}>{progressText}</Text>}                  
                    </TouchableOpacity>
                )
            }}
        />
    )
}

export default TabActivityCalendar