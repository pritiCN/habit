import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react'
import { LabelType } from '../types/label';
import { loadLabels, saveLabels } from '../storage/labelStorage';
import { Labelset } from '../constants/labelset';
import { useHabits } from './HabitsContext';
import { HabitType } from '../types/habit';

const initialLabel: LabelType[] = Labelset
type LabelContextType = {
    storedLabel: LabelType[];
    currentLabel: LabelType | undefined
    setCurrentLabel: (label: LabelType | undefined) => void
    updateLabel: (updated: LabelType) => void;
    deleteLabel: (id: string) => void;
    addLabel: (label: LabelType) => void;
    updateLabelHabitIds: (habit: HabitType, isDeleted?: boolean) => void
}

const LabelContext = createContext<LabelContextType | undefined>(undefined);

export function LabelProvider({children}: {children: ReactNode}) {
    const [storedLabel, setStoredLabel] = useState<LabelType[]>([])
    const [isLoaded, setIsLoaded] = useState(false);
    const [currentLabel, setCurrentLabel] = useState<LabelType | undefined>(undefined)
    const {storedHabits, updateHabit} = useHabits()

    useEffect(() => {
        (async () => {
            const stored = await loadLabels()
            setStoredLabel(stored ?? initialLabel)
            setIsLoaded(true);
        })();
    }, [])

    useEffect(() => {
        if (isLoaded) saveLabels(storedLabel)
    }, [storedLabel, isLoaded])

    const updateLabel = (updated: LabelType) => {
        setStoredLabel((prev) => prev.map((l) => (l.id === updated.id) ? updated : l))
    }

    const updateLabelHabitIds = (habit: HabitType, isDeleted = false) => {
        setStoredLabel((prev) => 
            prev.map((label) => {
                const labelHasHabit = label.habitIds?.includes(habit.id);
                const habitWantsLabel = habit.labelIds?.includes(label.id)
                const ids = label.habitIds ?? [];

                if(isDeleted) return labelHasHabit ? {...label, habitIds: ids.filter((id) => id !== habit.id)} : label                 
                if(!labelHasHabit && habitWantsLabel) return {...label, habitIds:[...ids, habit.id], lastUsedAt: Date.now()}
                if(labelHasHabit && !habitWantsLabel) return {...label, habitIds: ids.filter((id) => id !== habit.id )}
                return label;
            })
        )        
    }

    const deleteLabel = (id: string) => {
        storedHabits.map((habit) => {
            const {labelIds} = habit;
            if(habit.labelIds?.includes(id)) {
                const updatedLabelIds = labelIds?.filter((l) => l !== id)
                updateHabit({...habit, labelIds: updatedLabelIds})
            }
        })
        
        setStoredLabel((prev) => prev.filter((l) => l.id !== id))
    }

    const addLabel = (label: LabelType) => {
        setStoredLabel((prev) => [...prev, label])
    }

    return (
        <LabelContext.Provider value={{
            storedLabel,
            currentLabel,
            setCurrentLabel,
            updateLabel,
            deleteLabel,
            addLabel,
            updateLabelHabitIds
        }}>
            {children}
        </LabelContext.Provider>
    )
}

export function useLabel() {
    const context = useContext(LabelContext);
    if (context === undefined) {
        throw new Error('useLabel must be used within a LabelProvider');
    }
    return context;
}
