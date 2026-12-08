import React from 'react'
import { Image, SafeAreaView, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import LabelItems from '../components/label/LabelItems'
import { common } from '../styles/common'
import { styles } from '../styles/form.styles'
import BackButton from '../components/BackButton'
import { useLabel } from '../context/LabelContext'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { RootStackParamList } from '../types/navigation'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { colors } from '../styles/theme'

const Label = () => {  
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
    const {setCurrentLabel} = useLabel()  
    return (
        <SafeAreaView style={common.screen}>
            <ScrollView
                contentContainerStyle={styles.container}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.hero}>
                    <Image source={require('../assets/img/label.png')} style={styles.heroImage} resizeMode="cover" />
                    <BackButton />
                    <View style={styles.heroRow}>
                        <View style={[styles.header, styles.heroText]}>
                            <Text style={[common.title, styles.title]}>My Labels</Text>
                            <Text style={[common.subtitle, styles.subtitle]}>Organize your habits your way</Text>
                        </View>
                        <TouchableOpacity
                            style={styles.addButton}
                            accessibilityLabel="Create new label"
                            onPress={() => {
                                setCurrentLabel(undefined)
                                navigation.navigate('LabelForm')
                            }}
                        >
                            <Ionicons name="add" size={30} color={colors.onPrimary} />
                        </TouchableOpacity>
                    </View>
                </View>
                <LabelItems />
            </ScrollView>
        </SafeAreaView>
    )
}

export default Label