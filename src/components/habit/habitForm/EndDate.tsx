import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { common } from '../../../styles/common'
import { useApp } from '../../../context/appContext'
import { styles } from '../../../styles/form.styles'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../../../styles/theme'
import { to12Hour } from '../../../utils/date'

const EndDate = () => {
    const {selectedReminder, openModal} = useApp()
    return (
        <View style={[common.panel, styles.fieldGroup]}>
            <View style={common.buttonRow}>
                <View style={[common.rowIcon, common.alignTop]}>
                    <MaterialCommunityIcons name="calendar-month-outline" size={22} color={colors.text} />
                </View>
                <View style={common.rowMain}>
                    <View style={[common.buttonRow, styles.spaceBetween]}>
                        <Text style={common.label}>End date</Text>
                        {/* <Toggle /> */}
                    </View>
                    <TouchableOpacity
                        style={[common.valueField, styles.valueFieldRow]}
                        disabled={!selectedReminder.status}
                        onPress={() => openModal('TimePicker')}
                    >
                        <Ionicons name="time-outline" size={18} color={colors.text} />
                        <View style={common.rowMain}>
                            {
                                selectedReminder.status ? (() => {
                                    const t = to12Hour(selectedReminder.time)
                                    return <Text style={common.valueText}>{`${t.hour}:${t.minute} ${t.period}`}</Text>
                                })() : (
                                    <Text style={[common.valueText, common.textRegular]}>Off</Text>
                                )
                            }
                        </View>
                        <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}

export default EndDate