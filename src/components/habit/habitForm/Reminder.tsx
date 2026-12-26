import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native';
import { common } from '../../../styles/common';
import { styles } from '../../../styles/form.styles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../../../styles/theme';
import Toggle from '../../Toggle';
import { useApp } from '../../../context/appContext';
import { to12Hour } from '../../../utils/date';
import { askNotificationPermission } from '../../../notifications/reminders';

const Reminder = () => {
    const {selectedReminder, setSelectedReminder, openModal} = useApp()
    return (
        <View style={[common.panel, styles.fieldGroup]}>
            <View style={common.buttonRow}>
                <View style={[common.rowIcon, common.alignTop]}>
                    <Ionicons name="notifications-outline" size={22} color={colors.text} />
                </View>
                <View style={common.rowMain}>
                    <View style={[common.buttonRow, styles.spaceBetween]}>
                        <Text style={common.label}>Reminder</Text>
                        <Toggle status={selectedReminder.status} onStatusChange={async (status) => {
                            if (status && !(await askNotificationPermission())) return;
                            // default to "now" so a reminder switched on without picking a time still gets scheduled
                            const now = new Date();
                            const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
                            setSelectedReminder({...selectedReminder, status, time: selectedReminder.time ?? currentTime});
                        }} />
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

export default Reminder