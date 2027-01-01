import React, { createContext, ReactNode, useContext, useState } from 'react'
import { ColorsSet } from '../constants/colorset'
import { EndDateType, FrequecnyType, Reminder } from '../types/habit'
import { milliSecToSring } from '../utils/date'

type modalType = {
    currentModal: string
    prev?: string
}

type AppContextType = {
    getColor: (colorId: string, text?: boolean) => string;
    openModal: (modalType: string) => void
    modalState: modalType
    closeModal: () => void
    selectedName: string
    setSelectedName: (name: string) => void
    setSelectedColor: (colorId: string) => void
    selectedColor: string
    setSelectedIcon: (iconId: string) => void
    selectedIcon: string
    selectedDescription: string
    setSelectedDescription: (desc: string) => void
    selectedLabel: string[]
    setSelectedLabel: (label: string[]) => void
    selectedFrequency: FrequecnyType
    setSelectedFrequency: (t: FrequecnyType) => void
    selectedReminder: Reminder
    setSelectedReminder: (r: Reminder) => void
    selectedStartDate: string
    setSelectedStartDate: (d: string) => void
    selectedTimePerDay: number
    setSelectedTimePerDay: (n: number) => void
    selectedEndDate: EndDateType
    setSelectedEndDate: (d: EndDateType) => void
    selectedDate: string
    setSelectedDate: (d: string) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export const AppProvider = ({ children }: { children: ReactNode }) => {
    const [modalState, setModalState] = useState<modalType>({currentModal: ''})
    const [selectedName, setSelectedName] = useState<string>('')
    const [selectedColor, setSelectedColor] = useState<string>('')
    const [selectedIcon, setSelectedIcon] = useState<string>('')
    const [selectedDescription, setSelectedDescription] = useState<string>('')
    const [selectedLabel, setSelectedLabel] = useState<string[]>([])
    const [selectedFrequency, setSelectedFrequency] = useState<FrequecnyType>({type: 'daily'})
    const [selectedReminder, setSelectedReminder] = useState<Reminder>({status: false})
    const [selectedStartDate, setSelectedStartDate] = useState('')
    const [selectedEndDate, setSelectedEndDate] = useState<EndDateType>({status: false})
    const [selectedTimePerDay, setSelectedTimePerDay] = useState(1)
    const [selectedDate, setSelectedDate] = useState<string>(milliSecToSring(Date.now()))

    const getColor = (colorId: string, text?: boolean) => {
        const colorObj = ColorsSet.find((c) => c.id === colorId);
        if(text) {
            return colorObj ? colorObj.blackColor ? '#000000' : colorObj.color  : '#000000'
        }
        
        return colorObj ? colorObj.color : '#000000'; // default to black if not found
    }

    const openModal = (modalType: string) => {
        setModalState({currentModal: modalType, prev: modalState.currentModal})
    }

    const closeModal = () => {
        setModalState((s) => ({ currentModal: s.prev ?? '', prev: undefined }))
    } 

    return (
        <AppContext.Provider value={{
            getColor,
            modalState,
            openModal,
            closeModal,
            selectedName,
            setSelectedName,
            setSelectedColor,
            selectedColor,
            setSelectedIcon,
            selectedIcon,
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
            setSelectedTimePerDay,
            selectedDate,
            setSelectedDate
        }}>
            {children}
        </AppContext.Provider>
    )
}

export const useApp = () => {
    const context = useContext(AppContext)
    if (!context) {
        throw new Error('useApp must be used within an AppProvider')
    }
    return context
}
