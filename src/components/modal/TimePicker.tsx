import React, { useEffect, useRef, useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { common } from '../../styles/common'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { colors } from '../../styles/theme'
import { useApp } from '../../context/appContext'
import { useHabits } from '../../context/HabitsContext'
import { askNotificationPermission } from '../../notifications/reminders'

const useRepeatPress = (action: () => void, delay = 400, interval = 80) => {
    const timeout = useRef<ReturnType<typeof setTimeout> | null>(null)
    const repeat = useRef<ReturnType<typeof setInterval> | null>(null)

    const stop = () => {
        if (timeout.current) clearTimeout(timeout.current)
        if (repeat.current) clearInterval(repeat.current)
        timeout.current = null
        repeat.current = null
    }

    const start = () => {
        action()
        timeout.current = setTimeout(() => {
            repeat.current = setInterval(action, interval)
        }, delay)
    }

    useEffect(() => stop, [])

    return { onPressIn: start, onPressOut: stop }
}

const TimePicker = () => {
    const {closeModal, selectedReminder, setSelectedReminder, modalState} = useApp()
    const {currentHabit, setCurrentHabit, updateHabit} = useHabits()
    const now = new Date();
    const [h, m] = selectedReminder.time 
      ? selectedReminder.time.split(':').map(Number)
      : [now.getHours(), now.getMinutes()];
    const [hour, setHour] = useState(h % 12 || 12);
    const [period, setPeriod] = useState<'AM' | 'PM'>(h >= 12 ? 'PM' : 'AM')
    const [minute, setMinute] = useState(m)    
    const changeHours = (step: number) => setHour((hour + step + 11) % 12 + 1)
    const changeMinutes = (step: number) => setMinute(prev => (prev + step + 60) % 60)
    const minuteUp = useRepeatPress(() => changeMinutes(1))
    const minuteDown = useRepeatPress(() => changeMinutes(-1))

    const handleDone = async () => {
        const hour24 = (hour % 12) + (period === 'PM' ? 12 : 0)
        const time = `${String(hour24).padStart(2, '0')}:${String(minute).padStart(2, '0')}`
        const fromEditMenu = modalState.prev === 'EditHabitItemModal'
        if (fromEditMenu && !(await askNotificationPermission())) return

        const updated = {
            ...selectedReminder,
            time,
            // the Edit menu has no toggle, so choosing a time there turns the reminder on
            status: fromEditMenu ? true : selectedReminder.status,
        }
        setSelectedReminder(updated)

        if (fromEditMenu && currentHabit) {
            const updatedHabit = { ...currentHabit, reminder: updated }
            updateHabit(updatedHabit)
            setCurrentHabit(updatedHabit)
        }

        closeModal()
    }
  
  return (
    <>
      <View style={[common.buttonRow, common.section]}>
          <View style={common.rowMain}>
              <Text style={[common.heading, common.rowTitle]}>Reminder time</Text>
              <Text style={common.subtitle}>When should we remind you?</Text>
          </View>
          <TouchableOpacity style={common.iconButton} 
            onPress={closeModal}
          >
            <Ionicons name="close" size={20} color={colors.text} />
          </TouchableOpacity>
      </View>

      <View style={[common.centerRow, common.section]}>
        {/* Hour */}
        <View style={common.stepperColumn}>
          <TouchableOpacity style={common.stepperButton} onPress={() => changeHours(1)} >
            <Ionicons name="chevron-up" size={20} color={colors.text} />
          </TouchableOpacity>
          <Text style={common.bigValue}> {String(hour).padStart(2, '0')} </Text>
            <TouchableOpacity style={common.stepperButton} onPress={() => changeHours(-1)}
            >
                <Ionicons name="chevron-down" size={20} color={colors.text} />
            </TouchableOpacity>
        </View>

          <Text style={common.bigValue}>:</Text>
          {/* Minute */}
          <View style={common.stepperColumn}>
            <TouchableOpacity style={common.stepperButton} {...minuteUp} >
              <Ionicons name="chevron-up" size={20} color={colors.text} />
            </TouchableOpacity>
              <Text style={common.bigValue}>{String(minute).padStart(2, '0')}</Text>
              <TouchableOpacity style={common.stepperButton} {...minuteDown} >
                <Ionicons name="chevron-down" size={20} color={colors.text} />
              </TouchableOpacity>
          </View>

          {/* AM / PM */}
          <View style={common.stepperColumn}>
            {(['AM', 'PM'] as const).map((p) => (
              <TouchableOpacity key={p} style={[common.stepperValue, period === p && common.tileActive]} onPress={() => setPeriod(p)} >
                <Text style={[common.label, period === p && common.textPrimary ]}>{p}</Text>
              </TouchableOpacity>
            ))}
          </View>
      </View>

      <TouchableOpacity style={common.button} onPress={handleDone} >
          <Text style={common.buttonText}>Done</Text>
      </TouchableOpacity>
    </>
  )
}

export default TimePicker