import React, { useEffect, useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import TabProgressDaily from './TabProgressDaily'
import { common } from '../../../styles/common'
import { useHabits } from '../../../context/HabitsContext'
import { useApp } from '../../../context/appContext'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from '../../../styles/HabitDetails.styles'
import { milliSecToSring } from '../../../utils/date'

const Progress = () => {
    const {currentHabit: habit} = useHabits()
    const {getColor, selectedDate} = useApp()
    const [activeTab, setActiveTab] = useState('daily')
    const habitColor = getColor(habit?.colorId ?? '');
    const today = milliSecToSring(Date.now())
    const showDaily = selectedDate === today || habit?.dayProgress?.[selectedDate] !== undefined

    useEffect(() => {
        setActiveTab('daily')
    }, [selectedDate])

    const tabs = [
        {key: 'daily', label: 'Daily'},
        {key: 'week', label: 'Week'},
        {key: 'month', label: 'Month'},
        {key: 'year', label: 'Year'}
    ]

    if(!habit) return null
    if(!showDaily) {
        tabs.splice(0, 1)
    }
    const currentTab = !showDaily && activeTab === 'daily' ? 'week' : activeTab

    return (
        <View style={[common.panel]}>
            <View style={common.buttonRow}>
                <View style={[common.iconSquare, { backgroundColor: `${habitColor}1A` }]}>
                    <MaterialCommunityIcons name="chart-line" color={habitColor} size={24} />
                </View>
                <View>
                    <Text style={common.heading}>Progress</Text>
                    <Text style={common.subtitle}>Track your progress and past performance.</Text>
                </View>
            </View>
            <View style={styles.tabBar}>
                {
                    tabs.map((tab) => {
                        const isActive = currentTab === tab.key
                        return(
                            <TouchableOpacity
                                key={tab.key}
                                style={[styles.tab, isActive && styles.tabActive]}
                                onPress={() => setActiveTab(tab.key)}
                            >
                                <Text>{tab.label}</Text>
                            </TouchableOpacity>
                        )
                    })
                }
            </View>
            {currentTab === 'daily' && <TabProgressDaily />}
        </View>
    )
}

export default Progress