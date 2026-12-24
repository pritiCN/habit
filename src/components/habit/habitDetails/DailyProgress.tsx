import React from 'react'
import { getDateMillis } from '../../../utils/date'
import { useHabits } from '../../../context/HabitsContext'
import { Text, TouchableOpacity, View } from 'react-native'
import { useApp } from '../../../context/appContext'
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { common } from '../../../styles/common';
import { styles } from '../../../styles/HabitDetails.styles';
import { colors } from '../../../styles/theme';

const DailyProgress = ({date}: {
    date?: number
}) => {
    const today = getDateMillis(new Date())
    date = date ?? today
    const {currentHabit, habitPerDayCount, storedHabits} = useHabits()
    const {getColor} = useApp()
    const habit = storedHabits.find((h) => h.id === currentHabit?.id)
    const colorCode = getColor(habit?.colorId ?? '')
    const day = habit?.dayProgress?.[date];
    const get = day?.get ?? 0;
    const set = day?.set ?? 1;
    const percent = set > 0 ? Math.round((get/set) * 100) : 0
    const rest = set - get;

    if(!habit || !day) return null

    return (
        <View style={[common.panel, styles.progressCard]}>
            {/* [icon] Today's Progress */}
            <View style={common.buttonRow}>
                <View style={[common.iconSquareSm, {backgroundColor: `${colorCode}1A`}]}>
                    <Feather name="target" color={colorCode} size={20} />
                </View>
                <Text style={common.heading}>Today's Progress</Text>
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
                        <Text style={common.subtitle}>{`${rest} more to reach today's goal.`}</Text>
                    </View>
                )
            }

            {
                today === date && (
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

export default DailyProgress
