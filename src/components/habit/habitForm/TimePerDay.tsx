import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { common } from '../../../styles/common'
import { styles } from '../../../styles/form.styles'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../../../styles/theme';
import { useApp } from '../../../context/appContext';

const TimePerDay = () => {
    const {selectedTimePerDay, setSelectedTimePerDay} = useApp()
    const changeNumber = (step: number) => {
        const set = selectedTimePerDay.set ?? 1
        const counter = Math.min(10, Math.max(1, set + step))
        // keep get/date so today's progress survives editing the target
        setSelectedTimePerDay({...selectedTimePerDay, set: counter})
    }

    return (
        <View style={[common.panel, styles.fieldGroup]}>
            <View style={common.fieldHeader}>
                <View style={common.rowIcon}>
                    <MaterialCommunityIcons name="repeat" size={22} color={colors.text} />
                </View>
                <Text style={common.label}>Time Per Day</Text>
            </View>
            <View style={common.centerRow}>
                <TouchableOpacity style={common.stepperButton} onPress={() => changeNumber(-1)}>
                    <Ionicons name="remove" size={20} color={colors.text} />
                </TouchableOpacity>
                <View style={common.stepperValue}>
                    <Text style={common.valueText}>{selectedTimePerDay.set}</Text>
                </View>
                <TouchableOpacity style={common.stepperButton} onPress={() => changeNumber(1)}>
                    <Ionicons name="add" size={20} color={colors.text} />
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default TimePerDay