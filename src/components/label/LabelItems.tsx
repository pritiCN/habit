import React, { useEffect, useState } from 'react'
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { inputStyles } from '../../styles/input.styles'
import { colors } from '../../styles/theme'
import Ionicons from 'react-native-vector-icons/Ionicons'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons'
import { styles } from '../../styles/LabelPickerModal.styles'
import { useLabel } from '../../context/LabelContext'
import LabelItem from './LabelItem'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { RootStackParamList } from '../../types/navigation'
import { useApp } from '../../context/appContext'
import { LabelType } from '../../types/label'

const LabelItems = () => {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
    const [search, setSearch] = useState('')
    const [activeFilter, setActiveFilter] = useState('All')
    const {storedLabel, setCurrentLabel} = useLabel()
    const {closeModal, modalState, setSelectedLabel} = useApp();
    
    const searched = storedLabel.filter((item) => {
        return item.name.toLowerCase().includes(search.trim().toLowerCase())
    })

    // Unique habits across all labels
    const labelHabit = Array.from(new Set(storedLabel.flatMap((item) => item.habitIds ?? [])))
    const habitCount = (label: LabelType) => label.habitIds?.length ?? 0 
    const filteredLabels = 
        activeFilter === 'Most Used' 
            ? [...searched].sort((a, b) => habitCount(b) - habitCount(a) ) 
        : activeFilter === 'Unused'
            ? searched.filter((label) => habitCount(label) === 0) 
        : activeFilter === 'Recent Used'
            ? searched.sort((a, b) => (b.lastUsedAt ?? 0) - (a.lastUsedAt ?? 0)) 
        : searched
    
    useEffect(() => {
        if(!modalState.currentModal) {
            setSelectedLabel([])
        }
    }, [])
    
    return (
        <View>
            <View style={inputStyles.searchBar}>
                <Ionicons name="search" size={18} color={colors.textMuted} />
                <TextInput
                    style={inputStyles.searchInput}
                    placeholder='Search labels...'
                    placeholderTextColor={colors.textMuted}
                    value={search}
                    onChangeText={setSearch}
                />
            </View>
            <View style={styles.statsRow}>
                <MaterialCommunityIcons name="tag-outline" size={20} color={colors.textMuted} />
                <Text style={styles.statsCount}>{storedLabel.length} labels</Text>
                <Text style={styles.statsMuted}> · {labelHabit.length} habits organized</Text>
            </View>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.filterRow}
            >
                {['All', 'Recent Used', 'Most Used', 'Unused'].map((filter) => {
                    const isActive = activeFilter === filter
                    return (
                        <TouchableOpacity
                            key={filter}
                            style={[styles.filterPill, isActive && styles.filterPillActive]}
                            onPress={() => setActiveFilter(filter)}
                        >
                            <Text style={[styles.filterText, isActive && styles.filterTextActive]}>{filter}</Text>
                        </TouchableOpacity>
                    )
                })}
            </ScrollView>
            <View style={styles.chipGrid}>
            {
                filteredLabels.map((label) => {
                    return(
                        <LabelItem
                            key={label.id}
                            labelData={label}
                        />
                    )
                })
            }
            {
                filteredLabels.length === 0 && (
                    <Text style={{ color: colors.textMuted }}>No labels found</Text>
                )
            }
            </View>
        </View>
    )
}

export default LabelItems