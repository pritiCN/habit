import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { common } from '../../styles/common'
import { colors } from '../../styles/theme'
import { useHabits } from '../../context/HabitsContext'
import { useApp } from '../../context/appContext'
import OptionsRow from './OptionsRow'
import DayPicker from '../picker/DayPicker'
import CalenderPicker from '../picker/CalenderPicker'
import { FrequencyTypeSet } from '../../constants/frequencyTypeSet'

const FrequencyPickerModal = () => {    
    const {closeModal, selectedFrequency, modalState} = useApp();
    const {currentHabit, updateHabit, setCurrentHabit, getFrequencyMessage} = useHabits();
    const {isEmpty, text} = getFrequencyMessage();

    const handleDone = () => {
        if (!currentHabit) return;
        if (isEmpty) return;

        const updated = {...currentHabit, frequency: selectedFrequency} 
        updateHabit(updated)
        setCurrentHabit(updated)
        closeModal();
    }
    
    return (
        <>        
            <View style={common.buttonRow}>
                <TouchableOpacity 
                    onPress={closeModal}
                >
                    <Ionicons name="arrow-back" size={22} color={colors.text} />
                </TouchableOpacity>
                <Text style={[common.label, common.headerTitle]}>Frequency</Text>
                {
                    modalState.prev === 'EditHabitItemModal' && (
                        <TouchableOpacity 
                            onPress={handleDone}
                        >
                            <Text style={[common.label, common.textSuccess]}>Done</Text>
                        </TouchableOpacity>
                    )
                }
            </View>
            <View>
                <Text style={[common.subtitle, isEmpty && common.textDanger]}>
                    {text}
                </Text>
            </View>
            <View style={common.section}>
                <Text style={[common.heading, common.rowTitle]}>Set Frequency</Text>
                <Text style={common.subtitle}>How often do you want to do this habit?</Text>
            </View>

            <OptionsRow optionsData={FrequencyTypeSet} />
            { selectedFrequency.type === 'weekly' && <DayPicker /> }
            
            { selectedFrequency.type === 'custom' && <CalenderPicker /> }
        </>
    )
}

export default FrequencyPickerModal
