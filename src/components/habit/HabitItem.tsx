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
import { getDateMillis } from '../../utils/date'

const HabitItem = ({habitData}: {
    habitData: HabitType
}) => {
    const {getColor, openModal, setSelectedColor, setSelectedIcon, setSelectedLabel, setSelectedFrequency, setSelectedReminder} = useApp();
    const {completeToday, isDoneCurrentHabit, setCurrentHabit, updateHabit} = useHabits()
    const {setCurrentLabel} = useLabel()
    const habitColor = getColor(habitData.colorId ?? '');
    const isHabitDone = isDoneCurrentHabit(new Date, habitData.completedDates ?? [])
    const today = getDateMillis(new Date())
    const target = habitData.timePerDay?.set ?? 1
    // saved count only counts for today; any other day starts again at 0
    const count = habitData.timePerDay?.date === today ? (habitData.timePerDay?.get ?? 0) : 0
    const progress = target > 0 ? count / target : 0   // 0 → 1
    const isComplete = count >= target

    const changeNumber = (step: number) => {
        const next = Math.min(target, Math.max(0, count + step))

        if (next === count) return            // already at 0 or at target

        updateHabit({...habitData, timePerDay: {...habitData.timePerDay, get: next, date: today}})
        if (next >= target && !isHabitDone) {
            playCompleteSound()
            completeToday(habitData.id)           // reached target: mark done
        } else if (next < target && isHabitDone) {
            completeToday(habitData.id)           // dropped below target: un-mark
        }
    }
    return (
        <TouchableOpacity
            style={[common.card, styles.habitCard, { backgroundColor: `${habitColor}1A`, borderColor: `${habitColor}4D` }]}
        >
            <View style={[common.buttonRow, styles.habitInfo]}>
                <IconComponent icon={habitData.iconId ?? ''} color={habitColor} />
                <Text style={[common.bodyText, { color: habitColor }]}>{habitData.name}</Text>
            </View>
            <View style={common.buttonRow}>
                {
                    target === 1 && (
                        <TouchableOpacity
                            style={[styles.toggleButton, isHabitDone  && styles.toggleButtonDone ]}
                            onPress={() => {
                                if(!isHabitDone) playCompleteSound() 

                                completeToday(habitData.id)
                            }}
                        >
                            <Ionicons name="checkmark" size={16} color={isHabitDone ? colors.onPrimary : colors.textMuted} />
                        </TouchableOpacity>
                    )
                 }

                 {
                    target !== 1 && (
                        <View style={common.buttonRow}>
                            <TouchableOpacity onPress={() => changeNumber(-1)}>
                                <Ionicons name="remove" size={16} color={habitColor} />
                            </TouchableOpacity>
                            <View style={[styles.toggleButton, styles.countCircle]}>
                                {/* fill rising from the bottom */}
                                <View
                                    style={[
                                        styles.countFill,
                                        {
                                            height: `${progress * 100}%`,
                                            backgroundColor: isComplete ? habitColor : `${habitColor}40`,
                                        },
                                    ]}
                                />
                                <Text style={[common.label, {color: isComplete ? colors.onPrimary : habitColor}]}>
                                    {count}
                                </Text>
                            </View>
                            <TouchableOpacity  onPress={() => changeNumber(1)}>
                                <Ionicons name="add" size={16} color={habitColor} />
                            </TouchableOpacity>
                        </View>
                    )
                 }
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