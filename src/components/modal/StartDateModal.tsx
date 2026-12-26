import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { StartOptions } from '../../constants/frequencyTypeSet'
import { common } from '../../styles/common'
import { colors } from '../../styles/theme'
import { useApp } from '../../context/appContext'
import OptionsRow from '../frequency/OptionsRow'
import { getDayStatus, milliSecToSring } from '../../utils/date'
import StartEndCalendar from '../picker/StartEndCalendar'

const StartDateModal = () => {
    const {closeModal, selectedStartDate, setSelectedStartDate} = useApp()    
    const dayStatus = getDayStatus(selectedStartDate);
    const today = milliSecToSring(Date.now())
    const currentDate = selectedStartDate ?? today
    const markedDates: Record<string, { selected: boolean; disabled?: boolean }> = {}
    markedDates[currentDate] = {selected: true}
    return (
        <>
            <View style={[common.buttonRow, common.section]}>
                <View style={common.rowMain}>
                    <Text style={[common.heading, common.rowTitle]}>Start from</Text>
                    <Text style={common.subtitle}>When do you want to begin this habit?</Text>
                </View>
                <TouchableOpacity style={common.iconButton} onPress={closeModal} >
                    <Ionicons name="close" size={20} color={colors.text} />
                </TouchableOpacity>
            </View>
            <OptionsRow optionsData={StartOptions} />
            {
                dayStatus === 'custom' && (
                    <StartEndCalendar 
                        current={currentDate} 
                        minDate={today}
                        markedDates={markedDates}
                        onSelectDate={setSelectedStartDate}
                    />
                )
            }
        </>
    )
}

export default StartDateModal
