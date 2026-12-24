import React from 'react'
import { Text, View } from 'react-native'
import { useHabits } from '../../../context/HabitsContext';
import { useApp } from '../../../context/appContext';
import { getBestStreak, getCompletionRate, getCurrentStreak } from '../../../utils/streak';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { common } from '../../../styles/common';
import { styles } from '../../../styles/HabitDetails.styles';

// One stat box: [tinted icon] [title / big value / caption]
const StatTile = ({icon, color, title, value, caption}: {
    icon: string
    color: string
    title: string
    value: string
    caption?: string
}) => (
    <View style={[common.gridTwoCell, common.tile, styles.statTile, { backgroundColor: `${color}0D`, borderColor: `${color}26` }]}>
        <View style={[common.iconSquare, { backgroundColor: `${color}26` }]}>
            <MaterialCommunityIcons name={icon} color={color} size={26} />
        </View>
        <View style={styles.statText}>
            <Text style={common.label}>{title}</Text>
            <Text style={styles.statValue}>{value}</Text>
            {caption && <Text style={common.subtitle}>{caption}</Text>}
        </View>
    </View>
)

const Statistics = () => {
    const {currentHabit, storedHabits} = useHabits()
    const {getColor} = useApp()
    const habit = storedHabits.find((h) => h.id === currentHabit?.id)
    if(!habit) return null;
    const habitColor = getColor(habit.colorId ?? '')
    const current = getCurrentStreak(habit)
    const best = getBestStreak(habit);
    const total = habit.completedDates?.length ?? 0
    const percent = getCompletionRate(habit)

    return (
        <View style={[common.panel, styles.statsCard]}>
            <View style={common.buttonRow}>
                <View style={[common.iconSquare, { backgroundColor: `${habitColor}1A` }]}>
                    <MaterialCommunityIcons name="chart-box-outline" color={habitColor} size={24} />
                </View>
                <View>
                    <Text style={common.heading}>Habit Statistics</Text>
                    <Text style={common.subtitle}>Your progress at a glance</Text>
                </View>
            </View>

            <View style={common.gridTwo}>
                <StatTile
                    icon="fire"
                    color="#F4511E"
                    title="Current Streak"
                    value={`${current} day${current === 1 ? '' : 's'}`}
                    caption={current > 0 ? 'Keep it going' : undefined}
                />
                <StatTile
                    icon="trophy"
                    color="#F5A300"
                    title="Best Streak"
                    value={`${best} day${best === 1 ? '' : 's'}`}
                    caption={best > 0 && current === best ? 'Personal best' : undefined}
                />
                <StatTile
                    icon="check-circle-outline"
                    color="#2E9E44"
                    title="Total Completions"
                    value={`${total}`}
                    caption={`Time${total === 1 ? '' : 's'} completed`}
                />
                <StatTile
                    icon="chart-line"
                    color="#7B5CF0"
                    title="Completion Rate"
                    value={`${percent}%`}
                    caption="Since you started"
                />
            </View>
        </View>
    )
}

export default Statistics
