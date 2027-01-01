import React from 'react'
import { milliSecToSring } from '../../../utils/date'
import { useHabits } from '../../../context/HabitsContext'
import { Text, TouchableOpacity, View } from 'react-native'
import { useApp } from '../../../context/appContext'
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { common } from '../../../styles/common';
import { styles } from '../../../styles/HabitDetails.styles';
import { colors } from '../../../styles/theme';

const TabProgressDaily = () => {
    const {selectedDate} = useApp()
    const {currentHabit: habit, habitPerDayCount} = useHabits()
    const {getColor} = useApp()
    const today = milliSecToSring(Date.now())
    const date = selectedDate ? selectedDate : today
    const isToday = date === today
    const day = habit?.dayProgress?.[date];
    const colorCode = getColor(habit?.colorId ?? '')
    const get = day?.get ?? 0;
    const set = day?.set ?? habit?.timePerDay ?? 1;
    const percent = set > 0 ? Math.round((get/set) * 100) : 0
    const rest = set - get;

    if(!habit || (!day && !isToday)) return null

    return (
        <View style={[common.panel, styles.progressCard]}>
            {/* [icon] Today's Progress / Daily Progress */}
            <View style={common.buttonRow}>
                <View style={[common.iconSquareSm, {backgroundColor: `${colorCode}1A`}]}>
                    <Feather name="target" color={colorCode} size={20} />
                </View>
                <Text style={common.heading}>{isToday ? "Today's Progress" : 'Daily Progress'}</Text>
            </View>

            {/* 6 / 8 (75%) ........ [75% Completed] */}
            <View style={common.rowBetween}>
                <View style={styles.countRow}>
                    <Text style={styles.countValue}>{`${get} / ${set}`}</Text>
                    <Text style={styles.countPercent}>{`(${percent}%)`}</Text>
                </View>
                <View style={[common.badge, styles.completedBadge]}>
                    <MaterialCommunityIcons name="chart-line" color={colors.success} size={16} />
                    <Text style={[common.badgeText, common.textSuccess, styles.completedText]}>
                        {`${percent}% Completed`}
                    </Text>
                </View>
            </View>

            <View style={common.progressTrack}>
                <View style={[common.progressFill, { width: `${percent}%`, backgroundColor: colorCode }]} />
            </View>

            {
                rest !== 0 && (
                    <View style={common.buttonRow}>
                        <Feather name="target" color={colorCode} size={16} />
                        <Text style={common.subtitle}>
                            {isToday ? `${rest} more to reach today's goal.` : `${rest} short of the goal.`}
                        </Text>
                    </View>
                )
            }

            {
                isToday && rest > 0 && (
                    <TouchableOpacity
                        style={[common.buttonOutline, { borderColor: colorCode, backgroundColor: `${colorCode}1A` }]}
                        onPress={() => habitPerDayCount(1, habit.id)}
                    >
                        <Feather name="plus" color={colorCode} size={20} />
                        <Text style={[common.buttonText, common.buttonLgText, { color: colorCode }]}>Log Progress</Text>
                    </TouchableOpacity>
                )
            }
        </View>
    )
}

export default TabProgressDaily
