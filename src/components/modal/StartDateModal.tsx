import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { StartOptions } from '../../constants/frequencyTypeSet'
import { common } from '../../styles/common'
import { colors } from '../../styles/theme'
import { useApp } from '../../context/appContext'
import OptionsRow from '../frequency/OptionsRow'
import { getDayStatus } from '../../utils/date'
import CalenderPicker from '../picker/CalenderPicker'

const StartDateModal = () => {
    const {closeModal, selectedStartDate} = useApp()
    const dayStatus = getDayStatus(selectedStartDate);
        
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
                dayStatus === 'custom' && <CalenderPicker />
            }
        </>
    )
}

export default StartDateModal
