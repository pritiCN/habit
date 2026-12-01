import React from 'react'
import { Switch } from 'react-native'
import { useApp } from '../context/appContext'

// Same look on iOS and Android: coloured pill with a white round thumb
const Toggle = () => {
    const {selectedReminder, setSelectedReminder, selectedColor, getColor} = useApp()
    const activeColor = getColor(selectedColor)

    return (
        <>
        <Switch
            trackColor={{ false: '#767577', true: activeColor }}
            thumbColor={selectedReminder.status ? '#0066ff' : activeColor}
            ios_backgroundColor="#3e3e3e"
            onValueChange={(value) => {
                const now = new Date();
                const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
                setSelectedReminder({
                    ...selectedReminder,
                    status: value,
                    time: selectedReminder.time ?? currentTime,
                });
            }}
            value={selectedReminder.status}
        ></Switch>
        </>
    )
}

export default Toggle
