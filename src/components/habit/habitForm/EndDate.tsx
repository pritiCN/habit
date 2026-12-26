import React, { useEffect } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { common } from '../../../styles/common'
import { useApp } from '../../../context/appContext'
import { styles } from '../../../styles/form.styles'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../../../styles/theme'
import Toggle from '../../Toggle'

const EndDate = () => {
    const {openModal, selectedEndDate, setSelectedEndDate, selectedStartDate} = useApp()
    

    useEffect(() => {
        if(selectedEndDate.status && selectedEndDate.date && (selectedStartDate > selectedEndDate.date)) {
            setSelectedEndDate({...selectedEndDate, status: false, date: undefined})
        }
    }, [selectedStartDate, setSelectedEndDate])
    
    
    return (
        <View style={[common.panel, styles.fieldGroup]}>
            <View style={common.buttonRow}>
                <View style={[common.rowIcon, common.alignTop]}>
                    <MaterialCommunityIcons name="calendar-month-outline" size={22} color={colors.text} />
                </View>
                <View style={common.rowMain}>
                    <View style={[common.buttonRow, styles.spaceBetween]}>
                        <Text style={common.label}>End date</Text>
                        <Toggle status={selectedEndDate.status} onStatusChange={(status) => {
                            setSelectedEndDate({...selectedEndDate, status})
                        }} />
                    </View>
                    <TouchableOpacity
                        style={[common.valueField, styles.valueFieldRow]}
                        disabled={!selectedEndDate.status}
                        onPress={() => openModal('endDateCalenderPicker')}
                    >
                        <Ionicons name="calendar-outline" size={18} color={colors.text} />
                        <View style={common.rowMain}>
                            <Text style={[common.valueText, !selectedEndDate.status && common.textRegular]}>
                                {!selectedEndDate.status
                                    ? 'Off'
                                    : selectedEndDate.date
                                    ? selectedEndDate.date
                                    : 'Select date'}
                            </Text>
                        </View>
                        <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}

export default EndDate