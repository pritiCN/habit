import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { IconComponent } from '../../AppIcon'
import { useHabits } from '../../../context/HabitsContext'
import { useApp } from '../../../context/appContext'
import { FrequencyTypeSet } from '../../../constants/frequencyTypeSet'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../../styles/theme'
import { milliSecToSring } from '../../../utils/date'
import { useLabel } from '../../../context/LabelContext'
import Ionicons from 'react-native-vector-icons/Ionicons';
import { common } from '../../../styles/common'
import { styles } from '../../../styles/HabitDetails.styles'

const Header = () => {
    const {currentHabit, updateHabit, setCurrentHabit} = useHabits()
    const {storedLabel, updateLabelHabitIds} = useLabel()
    const {getColor, setSelectedLabel, selectedLabel} = useApp();
    const habitColor = getColor(currentHabit?.colorId ?? '');
    const frequency = FrequencyTypeSet.find((f) => f.id === currentHabit?.frequency?.type)?.name ?? 'Daily'
    const startDate = milliSecToSring(currentHabit?.startDate ? currentHabit?.startDate : Date.now());
    const isActive = currentHabit?.active ?? true
    
    if(!currentHabit) return null
    const statusColor = isActive ? colors.success : colors.textMuted
    return (
        <View style={common.panel}>
            <View style={styles.cardRow}>
                <View style={[styles.iconBox, { backgroundColor: `${habitColor}1A` }]}>
                    <IconComponent icon={currentHabit?.iconId ?? ''} color={habitColor} size={48} />
                </View>
                <View style={styles.info}>
                    <View style={styles.nameRow}>
                        <Text style={styles.name} numberOfLines={2}>{currentHabit?.name}</Text>
                        <TouchableOpacity
                            style={[styles.statusBadge, { backgroundColor: `${statusColor}1A` }]}
                            onPress={() => {
                                const updated = {...currentHabit, active: !currentHabit.active}
                                updateHabit(updated)
                                setCurrentHabit(updated)
                            }}
                        >
                            <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
                            <Text style={[styles.statusText, { color: statusColor }]}>{ isActive ? 'Active' : 'Inactive' }</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.metaRow}>
                        <MaterialCommunityIcons name="calendar-month-outline" size={16} color={colors.textMuted} />
                        <Text style={styles.metaText}>{frequency} · Started {startDate}</Text>
                    </View>
                    <View style={common.chipWrap}>
                        {
                            selectedLabel?.map((labelId) => {
                                const label = storedLabel.find((l) => l.id === labelId) ?? undefined
                                if (!label) return null
                                const labelColor = getColor(label.colorId)
                                return (
                                    <View key={label.id} style={[common.chip, { backgroundColor: `${labelColor}1A` }]}>
                                        <IconComponent icon={label.iconId} color={labelColor} size={16} />
                                        <Text style={[common.chipText, { color: labelColor }]}>{label.name}</Text>
                                        <TouchableOpacity
                                            hitSlop={8}
                                            onPress={() => {
                                                const newSelectedLabel = selectedLabel.filter((id) => id !== label.id)
                                                if(newSelectedLabel.length === 0) return
                                                setSelectedLabel(newSelectedLabel)
                                                const updated = {...currentHabit, labelIds: newSelectedLabel}
                                                updateLabelHabitIds(updated)
                                                updateHabit(updated)
                                                setCurrentHabit(updated)
                                            }}
                                        >
                                            <Ionicons name="close" size={16} color={labelColor} />
                                        </TouchableOpacity>
                                    </View>
                                )
                            })
                        }
                    </View>
                </View>
            </View>
            <Text style={styles.description}>
                {
                    currentHabit.description ? currentHabit.description : 'Small steps. Big changes.'
                }
            </Text>
        </View>
    )
}

export default Header