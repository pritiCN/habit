import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { common } from '../../../styles/common'
import { useApp } from '../../../context/appContext'
import { styles } from '../../../styles/form.styles'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../../../styles/theme'
import { milliSecToSring } from '../../../utils/date'

const StartDate = () => {
    const {selectedStartDate, openModal} = useApp()
    return (

        <TouchableOpacity style={[common.panel, styles.fieldGroup]} onPress={() => openModal('StartDateModal')}
        >
            <View style={common.buttonRow}>
                <View style={[common.rowIcon, common.alignTop]}>
                    <MaterialCommunityIcons name="calendar-month-outline" size={22} color={colors.text} />
                </View>
                <View style={common.rowMain}>
                    <Text style={[common.label, common.rowTitle]}>Start Date</Text>
                    <Text style={[common.valueText, {marginTop: 4}]}>
                        {milliSecToSring(selectedStartDate)}
                    </Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
            </View>
        </TouchableOpacity>
    )
}

export default StartDate