import React, { useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import DailyProgress from './DailyProgress'

const Progress = () => {
    const [tab, setTab] = useState('daily')
    const tabs = [
        {key: 'daily', label: 'Daily'},
        {key: 'week', label: 'Week'},
        {key: 'month', label: 'Month'},
        {key: 'year', label: 'Year'}
    ]
    return (
        <>
            <View>
                {
                    tabs.map((t) => {
                        return(
                            <TouchableOpacity key={t.key} onPress={() => setTab(t.key)}>
                                <Text>{t.label}</Text>
                            </TouchableOpacity>
                        )
                    })
                }
            </View>
            {tab === 'daily' && <DailyProgress />}
        </>
    )
}

export default Progress