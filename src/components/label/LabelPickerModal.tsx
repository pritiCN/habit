import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { common } from '../../styles/common'
import { colors } from '../../styles/theme'
import LabelItems from './LabelItems'
import { useApp } from '../../context/appContext'
import { useHabits } from '../../context/HabitsContext'

const LabelPickerModal = () => {
  const {closeModal, selectedLabel, modalState} = useApp();
  const {updateHabit, currentHabit, setCurrentHabit} = useHabits()
  const handleDone = () => {
    if(modalState.prev === 'EditHabitItemModal' && currentHabit) {
      const updated = {...currentHabit, labelIds: selectedLabel};
      updateHabit(updated)
      setCurrentHabit(updated);
    }
    
    closeModal()
  }

  return (
    <>
      <View style={common.buttonRow}>
        <TouchableOpacity onPress={closeModal}>
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </TouchableOpacity>
        <Text style={[common.label, common.headerTitle]}>Select Labels</Text>
        <TouchableOpacity onPress={handleDone}>
          <Text style={[common.label, common.textSuccess]}>Done ({selectedLabel.length})</Text>
        </TouchableOpacity>
      </View>
      <LabelItems />
    </>
  )
}

export default LabelPickerModal