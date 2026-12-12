import React from 'react'
import { Text, TextInput, View } from 'react-native'
import { common } from '../../../styles/common'
import { styles } from '../../../styles/form.styles'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { inputStyles } from '../../../styles/input.styles';
import { colors } from '../../../styles/theme';
import { useApp } from '../../../context/appContext';

const HabitName = () => {
    const {selectedName, setSelectedName} = useApp()
    return (
        <View style={[common.panel, styles.fieldGroup]}>
            <View style={common.fieldHeader}>
                <View style={common.rowIcon}>
                    <MaterialCommunityIcons name="alpha-t-box-outline" size={22} color={colors.text} />
                </View>
                <Text style={common.label}>Habit Name<Text style={common.textDanger}> *</Text></Text>
            </View>
            <TextInput
                style={inputStyles.input}
                placeholderTextColor={colors.textMuted}
                placeholder='e.g. Drink Water'
                value={selectedName}
                onChangeText={setSelectedName}
                maxLength={50}
            />
            <Text style={[inputStyles.charCount, selectedName.length >= 50 && inputStyles.charCountLimit]}>
                {selectedName.length}/{50}
            </Text>
        </View>
    )
}

export default HabitName