import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { common } from '../../styles/common'
import { FrequencyDaysSet } from '../../constants/frequencyTypeSet'
import { useApp } from '../../context/appContext'

const DayPicker = () => {
    const {selectedFrequency, setSelectedFrequency} = useApp();
    
    return (
        <>
            <Text style={[common.heading, common.section]}>Select Days</Text>
            <View style={common.circleRow}>
                {
                    FrequencyDaysSet.map((item) => {
                        const isActive = selectedFrequency.days?.includes(item.id)
                        return (
                            <TouchableOpacity
                                key={item.id}
                                activeOpacity={0.8}
                                onPress={() => {
                                    const days = selectedFrequency.days ?? []
                                    setSelectedFrequency({
                                        ...selectedFrequency,
                                        days: days.includes(item.id)
                                            ? days.filter((d) => d !== item.id)
                                            : [...days, item.id]
                                    })
                                }}
                                style={[common.circle, isActive && common.circleActive]}
                            >
                                <Text style={[common.label, isActive && common.textOnPrimary]}>{item.short}</Text>
                            </TouchableOpacity>
                        )
                    })
                }
            </View>
        </>
    )
}

export default DayPicker