import React from 'react'
import { Calendar } from 'react-native-calendars';
import Ionicons from 'react-native-vector-icons/Ionicons'
import { colors } from '../../../styles/theme';
import { styles } from '../../../styles/HabitDetails.styles';
import { useHabits } from '../../../context/HabitsContext';
import { getDateMillis, milliSecToSring } from '../../../utils/date';
import { useApp } from '../../../context/appContext';
import { Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';


const TabActivityCalendar = () => {
    const {storedHabits, currentHabit} = useHabits()
    const {getColor} = useApp()
    const markedDates: Record<string, any> = {}
    const habit = storedHabits.find((h) => h.id === currentHabit?.id)
    const habitColor = getColor(habit?.colorId ?? '');
    
    console.log(habit);
    habit?.completedDates?.forEach((ms) => {
        markedDates[milliSecToSring(ms)] = {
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

                const {year, month, day} = date;
                const timestamp = getDateMillis(new Date(year, month - 1, day));
                const doneDates = habit?.completedDates
                const progressDates = habit?.dayProgress ?? {}
                const hasDone = doneDates?.includes(timestamp)
                const hasProgress = progressDates[timestamp] ?? false;
                let progressText = '';
                if(hasProgress && hasProgress.get !== hasProgress.set) {
                    progressText = `${hasProgress.get ?? 0}/${hasProgress.set}`
                }
                
                return (
                    <View style={[
                        styles.calendarDay,
                        hasDone && { backgroundColor: '#4caf5033' },
                        hasProgress && progressText !== '' && (hasProgress.get ?? 0) > 0 && { backgroundColor: '#ffc10733' }
                    ]}>
                        <Text>{date.day}</Text>   
                        {hasDone && <MaterialCommunityIcons name="check" color="#4caf50" size={14} />}   
                        {progressText !== '' && <Text style={styles.calendarProgressText}>{progressText}</Text>}                  
                    </View>
                )
            }}
        />
    )
}

export default TabActivityCalendar