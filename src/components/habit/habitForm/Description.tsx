import React from 'react'
import { Text, TextInput, View } from 'react-native'
import { common } from '../../../styles/common'
import { styles } from '../../../styles/form.styles'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../../styles/theme';
import { inputStyles } from '../../../styles/input.styles';
import { useApp } from '../../../context/appContext';

const Description = () => {
    const {selectedDescription, setSelectedDescription} = useApp()
    return (                                    
        <View style={[common.panel, styles.fieldGroup]}>
            <View style={common.fieldHeader}>
                <View style={common.rowIcon}>
                    <MaterialCommunityIcons name="file-document-outline" size={22} color={colors.text} />
                </View>
                <Text style={common.label}>Description <Text style={common.textRegular}>(Optional)</Text></Text>
            </View>
            <TextInput
                style={[inputStyles.input, inputStyles.textArea]}
                placeholderTextColor={colors.textMuted}
                placeholder='Add a short note about your habit...'
                value={selectedDescription}
                multiline={true}
                onChangeText={setSelectedDescription}
                maxLength={100}
            />
            <Text style={[inputStyles.charCount, selectedDescription.length >= 100 && inputStyles.charCountLimit]}>
                {selectedDescription.length}/100
            </Text>
        </View>
  )
}

export default Description