import React, { useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { common } from '../../../styles/common'
import { styles } from '../../../styles/HabitDetails.styles'
import { colors } from '../../../styles/theme'
import { useHabits } from '../../../context/HabitsContext'
import { useApp } from '../../../context/appContext'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import TabActivityCalendar from './TabActivityCalendar'
import TabActivityHistory from './TabActivityHistory'
import { milliSecToSring } from '../../../utils/date'

const Activity = () => {
    const {currentHabit: habit} = useHabits()
    const {getColor, setSelectedDate} = useApp()
    const [activeTab, setActiveTab] = useState('calendar')
    const habitColor = getColor(habit?.colorId ?? '');
    const tabs = [
        {key: 'calendar', label: 'Calendar', icon: 'calendar-blank-outline'},
        {key: 'history', label: 'History', icon: 'format-list-checkbox'}
    ]
    return (
        <View style={[common.panel]}>
            <View style={common.buttonRow}>
                <View style={[common.iconSquare, { backgroundColor: `${habitColor}1A` }]}>
                    <MaterialCommunityIcons name="calendar-check-outline" color={habitColor} size={24} />
                </View>
                <View>
                    <Text style={common.heading}>Activity</Text>
                    <Text style={common.subtitle}>See how far you've come, one day at a time.</Text>
                </View>
            </View>
            <View style={styles.tabBar}>
                {
                    tabs.map((tab) => {
                        const isActive = activeTab === tab.key
                        const tint = isActive ? habitColor : colors.textMuted
                        return(
                            <TouchableOpacity
                                key={tab.key}
                                style={[styles.tab, isActive && styles.tabActive]}
                                onPress={() => {
                                    setActiveTab(tab.key)
                                    setSelectedDate(milliSecToSring(Date.now()))
                                }}
                            >
                                <MaterialCommunityIcons name={tab.icon} size={18} color={tint} />
                                <Text style={[styles.tabText, isActive && [styles.tabTextActive, { color: habitColor }]]}>{tab.label}</Text>
                            </TouchableOpacity>
                        )
                    })
                }
            </View>
            {activeTab === 'calendar' && <TabActivityCalendar />}
            {activeTab === 'history' && <TabActivityHistory />}
        </View>
    )
}

export default Activity