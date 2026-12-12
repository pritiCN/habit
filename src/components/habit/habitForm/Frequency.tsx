import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { common } from '../../../styles/common'
import { styles } from '../../../styles/form.styles'
import { useApp } from '../../../context/appContext'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useHabits } from '../../../context/HabitsContext'
import { colors } from '../../../styles/theme'

const Frequency = () => {
    const {openModal} = useApp()
    const {getFrequencyMessage} = useHabits()
    const frequencyMessage = getFrequencyMessage()
    return (
        <TouchableOpacity style={[common.panel, styles.fieldGroup]} 
            onPress={() => openModal('FrequencyPickerModal')}
            >
            <View style={common.buttonRow}>
                <View style={[common.rowIcon, common.alignTop]}>
                    <MaterialCommunityIcons name="calendar-clock-outline" size={22} color={colors.text} />
                </View>
                <View style={common.rowMain}>
                    <Text style={[common.label, common.rowTitle]}>Frequency<Text style={common.textDanger}> *</Text></Text>
                    <Text style={[common.valueText, frequencyMessage.isEmpty && common.textDanger]}>
                        {frequencyMessage.text}
                    </Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
            </View>
        </TouchableOpacity>
    )
}

export default Frequency