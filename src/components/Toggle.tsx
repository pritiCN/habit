import React from 'react'
import { Switch } from 'react-native'
import { useApp } from '../context/appContext'

// Same look on iOS and Android: coloured pill with a white round thumb
const Toggle = ({ status, onStatusChange }: {
    status: boolean
    onStatusChange: (status: boolean) => void
}) => {
    const {selectedReminder, setSelectedReminder, selectedColor, getColor} = useApp()
    const activeColor = getColor(selectedColor)

    return (
        <>
        <Switch
            trackColor={{ false: '#767577', true: activeColor }}
            thumbColor="#ffffff"
            ios_backgroundColor="#3e3e3e"
            onValueChange={(value) => {
                onStatusChange(value);
            }}
            value={status}
        ></Switch>
        </>
    )
}

export default Toggle
