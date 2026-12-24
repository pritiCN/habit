import React from 'react'
import { Image, SafeAreaView, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { useHabits } from '../context/HabitsContext'
import BackButton from '../components/BackButton'
import { IconComponent } from '../components/AppIcon'
import { useApp } from '../context/appContext'
import { ColorsSet } from '../constants/colorset'
import { IconsSet } from '../constants/iconset'
import { common } from '../styles/common'
import { colors } from '../styles/theme'
import { styles } from '../styles/HabitDetails.styles'
import Header from '../components/habit/habitDetails/Header'
import Statistics from '../components/habit/habitDetails/Statistics'
import Progress from '../components/habit/habitDetails/Progress'
import Activity from '../components/habit/habitDetails/Activity'

const HabitDetails = () => {
    const {currentHabit} = useHabits()
    
    const {getColor, setSelectedColor, setSelectedIcon, setSelectedLabel, setSelectedFrequency, setSelectedReminder, openModal} = useApp();
    const habitColor = getColor(currentHabit?.colorId ?? '');
    return (
        <SafeAreaView style={common.screen}>
            <ScrollView contentContainerStyle={styles.container}>
                <View style={[styles.hero, { backgroundColor: `${habitColor}0F` }]}>
                    <Image
                        source={require('../assets/img/header-wave.png')}
                        style={[styles.heroImage, { tintColor: habitColor }]}
                        resizeMode="cover"
                    />
                    <View style={styles.topRow}>
                        <BackButton />
                        <TouchableOpacity
                            style={[common.iconButton, common.iconButtonPlain]}
                            onPress={() => {
                                setSelectedColor(currentHabit?.colorId ?? ColorsSet[0].id)
                                setSelectedIcon(currentHabit?.iconId ?? IconsSet[0].id)
                                setSelectedLabel(currentHabit?.labelIds ?? [])
                                setSelectedFrequency(currentHabit?.frequency ?? {type: 'daily'})
                                setSelectedReminder(currentHabit?.reminder ?? {status: false})
                                openModal('EditHabitItemModal')
                            }}
                            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                        >
                            <Ionicons name="ellipsis-vertical" size={22} color={colors.text} />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.titleRow}>
                        <Text style={[common.title, styles.title]}>Habit Details</Text>
                        <IconComponent icon={currentHabit?.iconId ?? ''} color={habitColor} size={48} />
                    </View>
                </View>

                <Header />
                <Statistics />
                <Activity />
                <Progress />

            </ScrollView>
        </SafeAreaView>
    )
}

export default HabitDetails