import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import Ionicons from 'react-native-vector-icons/Ionicons'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons'
import { headerStyles as styles } from '../../styles/HomeHeader.styles'
import { colors } from '../../styles/theme'
import { getGeeting } from '../../utils/date'

const HomeHeader = () => {
  return (
    <View style={styles.container}>
      {/* Decorative background */}
      <View style={styles.hillBack} />
      <View style={styles.hillFront} />
      <MaterialCommunityIcons
        name="sprout"
        size={44}
        color="#6cc28f"
        style={styles.sproutDecor}
      />

      {/* Avatar */}
      <View style={styles.avatar}>
        <MaterialCommunityIcons name="sprout" size={32} color={colors.primary} />
      </View>

      {/* Greeting */}
      <View style={styles.textBlock}>
        <Text style={styles.greeting}>{getGeeting()} 👋</Text>
        {/* <Text style={styles.name}>Happy {new Date().getDay()}</Text> */}
      </View>

      {/* Notifications */}
      <TouchableOpacity style={styles.bellButton} activeOpacity={0.8}>
        <Ionicons name="notifications-outline" size={24} color={colors.text} />
        <View style={styles.bellDot} />
      </TouchableOpacity>

      {/* Menu */}
      <TouchableOpacity style={[styles.bellButton, styles.menuButton]} activeOpacity={0.8}>
        <Ionicons name="menu" size={24} color={colors.text} />
      </TouchableOpacity>
    </View>
  )
}

export default HomeHeader
