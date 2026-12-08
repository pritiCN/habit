import React from 'react'
import { LabelType } from '../../types/label'
import { Text, TouchableOpacity, View } from 'react-native'
import { useApp } from '../../context/appContext'
import { styles } from '../../styles/LabelPickerModal.styles'
import { IconComponent } from '../AppIcon'
import { common } from '../../styles/common'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { colors } from '../../styles/theme'
import { useLabel } from '../../context/LabelContext'
import { ColorsSet } from '../../constants/colorset'
import { IconsSet } from '../../constants/iconset'
import { useHabits } from '../../context/HabitsContext'

const LabelItem = ({labelData}: {
    labelData: LabelType
}) => {
    const {getColor, openModal, setSelectedColor, setSelectedIcon, modalState, selectedLabel, setSelectedLabel} = useApp()
    const {setCurrentLabel} = useLabel();
    const {setCurrentHabit} = useHabits();
    const colorCode = getColor(labelData.colorId)
    
    const toggleSelect = (id: string) => {
        setSelectedLabel(
            selectedLabel.includes(id)
                ? selectedLabel.filter((i) => i !== id)
                : [...selectedLabel, id]
        )
    }
    const isSelected = selectedLabel.includes(labelData.id)
    const habitCount = labelData.habitIds?.length ?? 0
    
    return (
        <TouchableOpacity
            style={[
                styles.chip,
                { borderLeftColor: colorCode },
                isSelected && styles.chipSelected,
            ]}
            // Selecting only means something inside the label picker
            onPress={() => {
                if (modalState.currentModal === 'LabelPickerModal') toggleSelect(labelData.id)
            }}
        >
            {/* 8-digit hex: label color at ~10% opacity for the soft tint */}
            <View style={[styles.chipIconBox, { backgroundColor: `${colorCode}1A` }]}>
                <IconComponent icon={labelData.iconId} color={colorCode} size={24} />
            </View>
            <View style={styles.chipBody}>
                <Text style={styles.chipText}>{labelData.name}</Text>
                <Text style={styles.chipSubtext}>
                    {habitCount === 0 ? 'No habits yet' : `${habitCount} ${habitCount === 1 ? 'habit' : 'habits'}`}
                </Text>
            </View>
            {
                modalState.currentModal === "LabelPickerModal" && isSelected && (
                    <View style={styles.checkBadge}>
                        <Ionicons name="checkmark" size={14} color={colors.onPrimary} />
                    </View>
                )
            }
            {
                modalState.currentModal !== "LabelPickerModal" && (
                    <TouchableOpacity
                        style={[common.iconButton, common.iconButtonPlain]}
                        onPress={() => {
                            setCurrentHabit(undefined)
                            setCurrentLabel(labelData)
                            setSelectedColor(labelData.colorId ?? ColorsSet[0].id)
                            setSelectedIcon(labelData.iconId ?? IconsSet[0].id)
                            openModal('EditLabelModal')
                        }}
                        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                    >
                        <Ionicons name="ellipsis-vertical" size={18} color={colors.textMuted} />
                    </TouchableOpacity>
                )
            }
        </TouchableOpacity>
    )
}

export default LabelItem