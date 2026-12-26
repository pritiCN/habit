import React, { useEffect } from 'react'
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { common } from '../styles/common';
import { Alert, Image, SafeAreaView, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { styles } from '../styles/form.styles';
import BackButton from '../components/BackButton';
import { useHabits } from '../context/HabitsContext';
import ColorField from '../components/ColorField';
import IconField from '../components/IconField';
import { HabitType } from '../types/habit';
import { ColorsSet } from '../constants/colorset';
import { IconsSet } from '../constants/iconset';
import { useApp } from '../context/appContext';
import { useLabel } from '../context/LabelContext';
import { milliSecToSring } from '../utils/date';
import HabitName from '../components/habit/habitForm/HabitName';
import Description from '../components/habit/habitForm/Description';
import Labels from '../components/habit/habitForm/Labels';
import Frequency from '../components/habit/habitForm/Frequency';
import TimePerDay from '../components/habit/habitForm/TimePerDay';
import Reminder from '../components/habit/habitForm/Reminder';
import StartDate from '../components/habit/habitForm/StartDate';
import EndDate from '../components/habit/habitForm/EndDate';

type Props = NativeStackScreenProps<RootStackParamList, 'HabitForm'>;

const HabitForm = ({navigation}: Props) => {
    const {
        getColor, 
        selectedName,
        setSelectedName,
        selectedColor, 
        setSelectedColor, 
        selectedIcon, 
        setSelectedIcon, 
        selectedDescription,
        setSelectedDescription,
        selectedLabel, 
        setSelectedLabel, 
        selectedFrequency, 
        setSelectedFrequency,
        selectedReminder,
        setSelectedReminder,
        selectedStartDate,
        setSelectedStartDate,
        selectedEndDate,
        setSelectedEndDate,
        selectedTimePerDay,
        setSelectedTimePerDay
    } = useApp()
    const {currentHabit, updateHabit, addHabit, getFrequencyMessage, updateHabitDayProgress} = useHabits();
    const {updateLabelHabitIds} = useLabel();
    const hasHabit = currentHabit !== undefined 
    const habitColor = getColor(selectedColor)
    const frequencyMessage = getFrequencyMessage()
        
    const handleSave = () => {
        const trimmed = selectedName.trim();
        if(trimmed === '') {
            Alert.alert('Habit name is required')
            return
        }
        if(frequencyMessage.isEmpty) {
            Alert.alert(frequencyMessage.text)
            return
        }

        const newHabit: HabitType = {
            ...currentHabit,
            id: currentHabit?.id ??  Date.now().toString(),
            name: trimmed,
            colorId: selectedColor,
            description: selectedDescription,
            iconId: selectedIcon,
            completedDates: currentHabit?.completedDates ??  [],
            labelIds: selectedLabel,
            frequency: selectedFrequency,
            reminder: selectedReminder,
            startDate: selectedStartDate,
            endDate: selectedEndDate.date ? selectedEndDate : { status: false },
            timePerDay: selectedTimePerDay
        }

        updateLabelHabitIds(newHabit);
        if(currentHabit) {
            updateHabit(updateHabitDayProgress(newHabit))
        } else {
            addHabit(newHabit)
        }        

        navigation.goBack()
    }    
    
    // Load the form every time the screen opens: the habit's values when editing,
    // defaults when creating (so nothing carries over from the previous habit)
    useEffect(() => {
        setSelectedName(currentHabit?.name ?? '')
        setSelectedColor(currentHabit?.colorId ?? ColorsSet[0].id)
        setSelectedIcon(currentHabit?.iconId ?? IconsSet[0].id)
        setSelectedDescription(currentHabit?.description ?? '')
        setSelectedLabel(currentHabit?.labelIds ?? [])
        setSelectedFrequency(currentHabit?.frequency ?? { type: 'daily' })
        setSelectedReminder(currentHabit?.reminder ?? { status: false })
        setSelectedStartDate(currentHabit?.startDate ?? milliSecToSring(Date.now()))
        setSelectedEndDate(currentHabit?.endDate ?? { status: false })
        setSelectedTimePerDay(currentHabit?.timePerDay ?? 1)
    }, [])

    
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

                <HabitName />

                <ColorField />

                <IconField />

                <Description />

                <Labels />

                <Frequency />

                <TimePerDay />

                <Reminder />

                <StartDate />

                <EndDate />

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
            </ScrollView>
        </SafeAreaView>
    )
}

export default HabitForm