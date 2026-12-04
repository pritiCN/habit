import React from 'react'
import { SafeAreaView, ScrollView } from 'react-native'
import LabelItems from '../components/label/LabelItems'
import { common } from '../styles/common'
import { styles } from '../styles/form.styles'

const Label = () => {
  return (
    <SafeAreaView style={common.screen}>
        <ScrollView
            contentContainerStyle={styles.container}
            keyboardShouldPersistTaps="handled"
        >
            <LabelItems />
        </ScrollView>
    </SafeAreaView>
  )
}

export default Label