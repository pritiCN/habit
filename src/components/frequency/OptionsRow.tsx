import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { common } from '../../styles/common'
import { colors } from '../../styles/theme'
import { useApp } from '../../context/appContext'
import { OptionType } from '../../constants/frequencyTypeSet'
import { getDayStatus, startOptionToMillis } from '../../utils/date'

const OptionsRow = ({optionsData}: {
    optionsData: OptionType[]
}) => {
    const {selectedFrequency, setSelectedFrequency, modalState, selectedStartDate, setSelectedStartDate, selectedEndDate, setSelectedEndDate} = useApp();
    
    const handleSelect = (id: string) => {
        if(modalState.currentModal === 'FrequencyPickerModal') {
            setSelectedFrequency({type: id})
        }

        if(modalState.currentModal === 'StartDateModal') {
            const ms = startOptionToMillis(id)
            setSelectedStartDate(ms)
            // an end date before the new start date is no longer valid
            if(selectedEndDate.date && selectedEndDate.date < ms) {
                setSelectedEndDate({...selectedEndDate, date: undefined})
            }
        }
    }

    let selectedOptions = '';
    
    if(modalState.currentModal === 'FrequencyPickerModal') {
        selectedOptions = selectedFrequency.type;
    } 

    if(modalState.currentModal === 'StartDateModal') {
        selectedOptions = getDayStatus(selectedStartDate)
    }
    
    return (    
        <>
            {
                optionsData.map((type) => {
                    const isActive = selectedOptions === type.id
                    
                    return(
                        <TouchableOpacity
                            activeOpacity={0.8}
                            style={[common.optionRow, isActive && common.tileActive]}
                            key={type.id}
                            onPress={() => handleSelect(type.id)}
                        >
                            <Ionicons
                                name={type.icon}
                                size={26}
                                color={isActive ? colors.primary : colors.text}
                            />
                            <View style={common.rowMain}>
                                <Text style={[common.label, common.rowTitle]}>{type.name}</Text>
                                <Text style={common.subtitle}>{type.text}</Text>
                            </View>
                            <View style={[common.radio, 
                                isActive && common.radioActive
                                ]}>
                                {isActive && <View style={common.radioDot} />}
                            </View>
                        </TouchableOpacity>
                    )
                })
            }
        </>
    )
}

export default OptionsRow
