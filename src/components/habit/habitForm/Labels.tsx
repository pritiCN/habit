import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { common } from '../../../styles/common'
import { styles } from '../../../styles/form.styles'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../../../styles/theme';
import { useApp } from '../../../context/appContext';
import { useLabel } from '../../../context/LabelContext';
import { IconComponent } from '../../AppIcon';

const Labels = () => {
    const {selectedLabel, setSelectedLabel, openModal, selectedColor, getColor} = useApp()
    const {storedLabel} = useLabel()
    const habitColor = getColor(selectedColor)
    return (
        <View style={[common.panel, styles.fieldGroup]}>
            <View style={common.fieldHeader}>
                <View style={common.rowIcon}>
                    <MaterialCommunityIcons name="tag-outline" size={22} color={colors.text} />
                </View>
                <Text style={common.label}>Labels</Text>
            </View>

            <View style={common.buttonRow}>
                <View style={[common.chipWrap, common.rowMain]}>
                    {
                        selectedLabel.length === 0 ? (
                            <Text style={common.subtitle}>Organize your habit with labels</Text>
                        ) : (
                            selectedLabel.map((item) => {
                                const label = storedLabel.find((l) => l.id === item)
                                if (!label) return null
                                const labelColor = getColor(label.colorId)
                                return (
                                    <View key={label.id} style={[common.chip, {backgroundColor: `${labelColor}1A`}]}>
                                        <IconComponent icon={label.iconId} color={labelColor} size={16} />
                                        <Text style={[common.chipText, {color: labelColor}]}>{label.name}</Text>
                                        <TouchableOpacity
                                            hitSlop={8}
                                            onPress={() => 
                                                    setSelectedLabel(selectedLabel.filter((id) => id !== label.id))
                                            }
                                        >
                                            <Ionicons name="close" size={16} color={labelColor} />
                                        </TouchableOpacity>
                                    </View>
                                )
                            })
                        )
                    }
                </View>
                <TouchableOpacity
                    style={[
                        common.chip, 
                        {backgroundColor: `${habitColor}1A`}
                    ]}
                    onPress={() => openModal('LabelPickerModal')}
                >
                    <Ionicons name="add" size={16} color={habitColor} />
                    <Text style={[common.chipText, {color: habitColor}]}>
                        {selectedLabel.length === 0 ? 'Add Labels' : 'Edit Labels'}
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default Labels