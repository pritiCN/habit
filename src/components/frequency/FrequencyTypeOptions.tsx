import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { common } from '../../styles/common'
import { colors } from '../../styles/theme'
import { FrequencyTypeSet } from '../../constants/frequencyTypeSet'
import { useApp } from '../../context/appContext'

const FrequencyTypeOptions = () => {
    const {selectedFrequency, setSelectedFrequency} = useApp();
    
  return (    
    <>
        {
            FrequencyTypeSet.map((type) => {
                const isActive = selectedFrequency.type === type.id
                
                return(
                    <TouchableOpacity
                        activeOpacity={0.8}
                        style={[common.optionRow, isActive && common.tileActive]}
                        key={type.id}
                        onPress={() => setSelectedFrequency({type: type.id})}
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

export default FrequencyTypeOptions
