import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { HabitType } from '../../types/habit'
import { useApp } from '../../context/appContext'
import { common } from '../../styles/common'
import { styles } from '../../styles/HomeScreen.styles'
import { IconComponent } from '../AppIcon'
import { useHabits } from '../../context/HabitsContext'
import { colors } from '../../styles/theme'
import { ColorsSet } from '../../constants/colorset'
import { IconsSet } from '../../constants/iconset'
import { useLabel } from '../../context/LabelContext'
import { playCompleteSound } from '../../utils/sounds'

const HabitItem = ({habitData}: {
    habitData: HabitType
}) => {
    const {getColor, openModal, setSelectedColor, setSelectedIcon, setSelectedLabel, setSelectedFrequency, setSelectedReminder} = useApp();
    const {completeToday, isDoneCurrentHabit, setCurrentHabit} = useHabits()
    const {setCurrentLabel} = useLabel()
    const habitColor = getColor(habitData.colorId ?? '');
    const isHabitDone = isDoneCurrentHabit(new Date, habitData.completedDates ?? [])
    
    return (
        <TouchableOpacity
            style={[common.card, styles.habitCard, { backgroundColor: `${habitColor}1A`, borderColor: `${habitColor}4D` }]}
        >
            <View style={[common.buttonRow, styles.habitInfo]}>
                <IconComponent icon={habitData.iconId ?? ''} color={habitColor} />
                <Text style={[common.bodyText, { color: habitColor }]}>{habitData.name}</Text>
            </View>
            <View style={common.buttonRow}>
                <TouchableOpacity
                    style={[styles.toggleButton, isHabitDone  && styles.toggleButtonDone ]}
                    onPress={() => {
                        if(!isHabitDone) playCompleteSound() 

                        completeToday(habitData.id)
                    }}
                >
                    <Ionicons name="checkmark" size={16} color={isHabitDone ? colors.onPrimary : colors.textMuted} />
                </TouchableOpacity>
                <TouchableOpacity
                    style={[common.iconButton, common.iconButtonPlain]}
                    onPress={() => {
                        setCurrentLabel(undefined)
                        setCurrentHabit(habitData)
                        setSelectedColor(habitData.colorId ?? ColorsSet[0].id)
                        setSelectedIcon(habitData.iconId ?? IconsSet[0].id)
                        setSelectedLabel(habitData.labelIds ?? [])
                        setSelectedFrequency(habitData.frequency ?? {type: 'daily'})
                        setSelectedReminder(habitData.reminder ?? {status: false})
                        openModal('EditHabitItemModal')
                    }}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                    <Ionicons name="ellipsis-vertical" size={18} color={colors.textMuted} />
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
    )
}

export default HabitItem