import React from 'react'
import { useHabits } from '../../../context/HabitsContext'
import { useApp } from '../../../context/appContext'
import { Text, View } from 'react-native'
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { dayBefore, getweekChartData, getweekCompletedCount, getWeekDates, getWeeksBetweenDate, weekCompletionPercentage } from '../../../utils/habitStatus'
import { milliSecToSring } from '../../../utils/date'
import { common } from '../../../styles/common'
import { styles } from '../../../styles/HabitDetails.styles'
import { colors } from '../../../styles/theme'

const TabProgressWeek = () => {
    const {currentHabit: habit} = useHabits()
    const {getColor, selectedDate} = useApp()
    const colorCode = getColor(habit?.colorId ?? '')
    const weekDates = getWeekDates(selectedDate ?? milliSecToSring(Date.now()))
    const prevWeekDays = getWeekDates(dayBefore(weekDates[0]))
    const weeksBetweenDate = getWeeksBetweenDate(weekDates)
    if(!habit) return null
    const weekCompleteCount =  getweekCompletedCount(habit, weekDates)
    const chartData = getweekChartData(habit, weekDates)
    const prevChartData = getweekChartData(habit, prevWeekDays)
    const completionPercentage = weekCompletionPercentage(chartData)
    const prevCompletionPercentage = weekCompletionPercentage(prevChartData)
    const hasPrevData = prevChartData.some((day) => day.set > 0)
    const difference = completionPercentage - prevCompletionPercentage

    const trendColor = difference > 0 ? colors.success : difference < 0 ? colors.danger : colors.textMuted
    const trendIcon = difference > 0 ? 'arrow-up-right' : difference < 0 ? 'arrow-down-right' : 'minus'

    let comparisonText = 'Keep going to see how you compare next week.'
    if(hasPrevData) {
        if(difference > 0) comparisonText = `You're ${difference}% more consistent than the week before.`
        else if(difference < 0) comparisonText = `You're ${Math.abs(difference)}% less consistent than the week before.`
        else comparisonText = "You're as consistent as the week before."
    }

    return (
        <View style={[common.panel, styles.progressCard]}>
            {/* 86% [+12%] / Average completion rate */}
            <View>
                <View style={common.buttonRow}>
                    <Text style={[styles.countValue, { color: colorCode }]}>{completionPercentage}%</Text>
                    {
                        hasPrevData && (
                            <View style={[common.badge, { backgroundColor: `${trendColor}1A` }]}>
                                <Feather name={trendIcon} color={trendColor} size={14} />
                                <Text style={[common.badgeText, styles.completedText, { color: trendColor }]}>
                                    {`${difference > 0 ? '+' : ''}${difference}%`}
                                </Text>
                            </View>
                        )
                    }
                </View>
                <Text style={common.subtitle}>{`Average completion rate · ${weeksBetweenDate.start} - ${weeksBetweenDate.end}`}</Text>
            </View>

            {/* 7 bars, one per day */}
            <View style={styles.barChart}>
                {
                    chartData.map((day) => (
                        <View key={day.label} style={styles.barColumn}>
                            <View style={styles.barTrack}>
                                <View
                                    style={[
                                        styles.barFill,
                                        { height: `${day.set > 0 ? (day.get / day.set) * 100 : 0}%`, backgroundColor: colorCode },
                                    ]}
                                />
                            </View>
                            <Text style={common.label}>{day.label}</Text>
                            <Text style={common.subtitle}>{day.set > 0 ? `${day.get}/${day.set}` : '-'}</Text>
                        </View>
                    ))
                }
            </View>

            {/* [icon] 4 of 7 days completed / comparison */}
            <View style={[common.tile, common.buttonRow, styles.summaryTile]}>
                <View style={[common.iconButton, { backgroundColor: `${colorCode}1A` }]}>
                    <MaterialCommunityIcons name="bullseye-arrow" color={colorCode} size={20} />
                </View>
                <View style={common.rowMain}>
                    <Text style={common.label}>{`${weekCompleteCount.completed} of ${weekCompleteCount.total} days completed`}</Text>
                    <Text style={common.subtitle}>{comparisonText}</Text>
                </View>
            </View>
        </View>
    )
}

export default TabProgressWeek