import React, { useEffect, useState } from 'react'
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { common } from '../styles/common';
import { Image, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { styles } from '../styles/form.styles';
import BackButton from '../components/BackButton';
import { useHabits } from '../context/HabitsContext';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../styles/theme';
import { inputStyles } from '../styles/input.styles';
import ColorField from '../components/ColorField';
import IconField from '../components/IconField';
import { HabitType } from '../types/habit';
import { ColorsSet } from '../constants/colorset';
import { IconsSet } from '../constants/iconset';
import { useApp } from '../context/appContext';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { IconComponent } from '../components/AppIcon';
import { useLabel } from '../context/LabelContext';
import Toggle from '../components/Toggle';
import { getDateMillis, milliSecToSring } from '../utils/date';

type Props = NativeStackScreenProps<RootStackParamList, 'HabitForm'>;

const HabitForm = ({navigation}: Props) => {
    const {
        selectedColor, 
        setSelectedColor, 
        selectedIcon, 
        setSelectedIcon, 
        getColor, 
        openModal, 
        selectedLabel, 
        setSelectedLabel, 
        selectedFrequency, 
        setSelectedFrequency,
        selectedReminder,
        setSelectedReminder,
        selectedStartDate,
        setSelectedStartDate,
        selectedTimePerDay,
        setSelectedTimePerDay
    } = useApp()
    const {currentHabit, updateHabit, addHabit, getFrequencyMessage, to12Hour} = useHabits();
    const {storedLabel, updateLabelHabitIds} = useLabel();
    const hasHabit = currentHabit !== undefined 
    const [name, setName] = useState(currentHabit?.name ?? '');
    const [description, setDescription] = useState(currentHabit?.description ?? '')
    const habitColor = getColor(selectedColor)
    const frequencyMessage = getFrequencyMessage()
        
    const handleSave = () => {
        const trimmed = name.trim();
        if(trimmed === '') return;

        const newHabit: HabitType = {
            ...currentHabit,
            id: currentHabit?.id ??  Date.now().toString(),
            name: trimmed,
            colorId: selectedColor,
            description: description,
            iconId: selectedIcon,
            completedDates: currentHabit?.completedDates ??  [],
            labelIds: selectedLabel,
            frequency: selectedFrequency,
            reminder: selectedReminder,
            startDate: selectedStartDate,
            timePerDay: selectedTimePerDay
        }

        if(frequencyMessage.isEmpty) return;
        
        updateLabelHabitIds(newHabit);
        if(currentHabit) {
            updateHabit(newHabit)
        } else {
            addHabit(newHabit)
        }        

        navigation.goBack()
    }

    const changeNumber = (step: number) => {
        const set = selectedTimePerDay.set ?? 1
        const get = selectedTimePerDay.get ?? 0
        const counter = Math.min(10, Math.max(1, set + step))
        setSelectedTimePerDay({set: counter, get})
    }
    
    useEffect(() => {
        setSelectedColor(currentHabit?.colorId ?? ColorsSet[0].id)
    },[currentHabit?.colorId])

    useEffect(() => {
        setSelectedIcon(currentHabit?.iconId ?? IconsSet[0].id)
    }, [currentHabit?.iconId])

    useEffect(() => {
        setSelectedLabel(currentHabit?.labelIds ?? [])
    }, [currentHabit?.labelIds])

    useEffect(() => {
        setSelectedFrequency(currentHabit?.frequency ?? { type: 'daily' })
    }, [currentHabit?.frequency])

    useEffect(() => {
        setSelectedReminder(currentHabit?.reminder ?? { status: false })
    }, [currentHabit?.reminder])  

    useEffect(() => {
        setSelectedStartDate(currentHabit?.startDate ?? getDateMillis(new Date()))
    }, [currentHabit?.startDate])  

    useEffect(() => {
        setSelectedTimePerDay(currentHabit?.timePerDay ?? {set: 1, get: 0})
    }, [currentHabit?.timePerDay])  
      
    
    return (
        <SafeAreaView style={common.screen}>
            <ScrollView
                contentContainerStyle={styles.container}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.hero}>
                    <Image source={require('../assets/img/header-wave.png')} style={styles.heroImage} resizeMode="cover" />
                    <BackButton />
                    <View style={styles.header}>
                        <Text style={[common.title, styles.title]}>{hasHabit ? 'Edit' : 'Create New'} Habit</Text>
                        <Text style={[common.subtitle, styles.subtitle]}>{hasHabit ? 'Update or remove this habit.' : 'Small steps. Big changes.'}</Text>
                    </View>
                </View>

                <>
                    {/* Habit name (required) */}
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
                            value={name}
                            onChangeText={setName}
                            maxLength={50}
                        />
                        <Text style={[inputStyles.charCount, name.length >= 50 && inputStyles.charCountLimit]}>
                            {name.length}/{50}
                        </Text>
                    </View>
                    
                    <ColorField />

                    <IconField />
                    
                    {/* Description */}
                                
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
                            value={description}
                            multiline={true}
                            onChangeText={setDescription}
                            maxLength={100}
                        />
                        <Text style={[inputStyles.charCount, description.length >= 100 && inputStyles.charCountLimit]}>{description.length}/100</Text>
                    </View>
                    
                    {/* Labels */}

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

                    {/* Frequency */}

                    <TouchableOpacity style={[common.panel, styles.fieldGroup]} 
                        onPress={() => openModal('FrequencyPickerModal')}
                        >
                        <View style={common.buttonRow}>
                            <View style={[common.rowIcon, common.alignTop]}>
                                <MaterialCommunityIcons name="calendar-clock-outline" size={22} color={colors.text} />
                            </View>
                            <View style={common.rowMain}>
                                <Text style={[common.label, common.rowTitle]}>Frequency<Text style={common.textDanger}> *</Text></Text>
                                <Text style={[common.valueText, frequencyMessage.isEmpty && common.textDanger]}>
                                    {frequencyMessage.text}
                                </Text>
                            </View>
                            <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
                        </View>
                    </TouchableOpacity>

                    {/* { Time Per Day} */}

                    <View style={[common.panel, styles.fieldGroup]}>
                        <View style={common.fieldHeader}>
                            <View style={common.rowIcon}>
                                <MaterialCommunityIcons name="repeat" size={22} color={colors.text} />
                            </View>
                            <Text style={common.label}>Time Per Day</Text>
                        </View>
                        <View style={common.centerRow}>
                            <TouchableOpacity style={common.stepperButton} onPress={() => changeNumber(-1)}>
                                <Ionicons name="remove" size={20} color={colors.text} />
                            </TouchableOpacity>
                            <View style={common.stepperValue}>
                                <Text style={common.valueText}>{selectedTimePerDay.set}</Text>
                            </View>
                            <TouchableOpacity style={common.stepperButton} onPress={() => changeNumber(1)}>
                                <Ionicons name="add" size={20} color={colors.text} />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Reminder */}

                    <View style={[common.panel, styles.fieldGroup]}>
                        <View style={common.buttonRow}>
                            <View style={[common.rowIcon, common.alignTop]}>
                                <Ionicons name="notifications-outline" size={22} color={colors.text} />
                            </View>
                            <View style={common.rowMain}>
                                <View style={[common.buttonRow, styles.spaceBetween]}>
                                    <Text style={common.label}>Reminder</Text>
                                    <Toggle />
                                </View>
                                <TouchableOpacity
                                    style={[common.valueField, styles.valueFieldRow]}
                                    disabled={!selectedReminder.status}
                                    onPress={() => openModal('TimePicker')}
                                >
                                    <Ionicons name="time-outline" size={18} color={colors.text} />
                                    <View style={common.rowMain}>
                                        {
                                            selectedReminder.status ? (() => {
                                                const t = to12Hour(selectedReminder.time)
                                                return <Text style={common.valueText}>{`${t.hour}:${t.minute} ${t.period}`}</Text>
                                            })() : (
                                                <Text style={[common.valueText, common.textRegular]}>Off</Text>
                                            )
                                        }
                                    </View>
                                    <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>

                    {/* Start From */}

                    <TouchableOpacity style={[common.panel, styles.fieldGroup]} onPress={() => openModal('StartDateModal')}
                    >
                        <View style={common.buttonRow}>
                            <View style={[common.rowIcon, common.alignTop]}>
                                <MaterialCommunityIcons name="calendar-month-outline" size={22} color={colors.text} />
                            </View>
                            <View style={common.rowMain}>
                                <Text style={[common.label, common.rowTitle]}>Start Date</Text>
                                <Text style={[common.valueText, {marginTop: 4}]}>
                                    {milliSecToSring(selectedStartDate)}
                                </Text>
                            </View>
                            <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
                        </View>
                    </TouchableOpacity>
                    
                    <View style={common.buttonStack}>
                        <TouchableOpacity
                            style={[common.button, styles.saveButton, {backgroundColor: habitColor}]}
                            onPress={handleSave}
                        >
                            <Text style={[common.buttonText, common.buttonLgText]}>
                                {currentHabit ? 'Save Changes' : 'Create Habit'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </>
            </ScrollView>
        </SafeAreaView>
    )
}

export default HabitForm