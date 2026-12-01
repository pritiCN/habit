import React, { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { loadHabits, saveHabits } from "../storage/habitStorage";
import { getTodayMillis } from "../utils/date";
import { HabitType } from "../types/habit";
import { HabitsSet } from "../constants/habitSet";
import { useApp } from "./appContext";
import { FrequencyDaysSet } from "../constants/frequencyTypeSet";

const initialHabits: HabitType[] = HabitsSet;

type HabitsContextType = {
    storedHabits: HabitType[];
    completeToday: (id: string) => void;
    isDoneCurrentHabit: (date: Date, completedDate: number[]) => boolean
    currentHabit: HabitType | undefined
    setCurrentHabit: (habit:HabitType | undefined) => void
    addHabit: (habit: HabitType) => void;
    updateHabit: (habit: HabitType) => void;
    deleteHabit: (id: string) => void;
    getFrequencyMessage: () => { text: string; isEmpty: boolean };
    to12Hour: (time?: string) => { hour: string; minute: string; period: string }
    // toMilliSec: (date: string) => number
    // milliSecToSring: (date: number) => string
}

const HabitsContext = createContext<HabitsContextType | undefined>(undefined)

export function HabitsProvider({ children }: { children: ReactNode }) {
    const [storedHabits, setStoredHabits] = useState<HabitType[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const {getDateMillis, selectedFrequency} = useApp()
    const [currentHabit, setCurrentHabit] = useState<HabitType | undefined>(undefined)

    useEffect(() => {
        (async ()=> {
            const stored = await loadHabits();
            setStoredHabits(stored ?? initialHabits)
            setIsLoaded(true);
        })();
    },[]);

    useEffect(() => {
        if(isLoaded) {
            saveHabits(storedHabits)
        }
    }, [storedHabits, isLoaded])

    const completeToday = (habitId: string) => {
        const today = getDateMillis(new Date());
        setStoredHabits((prev) => 
            prev.map((habit) => {
                if(habit.id !== habitId) return habit

                const dates = habit.completedDates ?? []
                const isDone = dates.includes(today)

                return {
                    ...habit,
                    completedDates: isDone
                        ? dates.filter((d) => d !== today)   // un-complete
                        : [...dates, today],                 // complete
                }
            })
        )
    }

    const isDoneCurrentHabit = (date: Date, completedDate: number[]) => {
        const selectedDate = getDateMillis(date)
        return completedDate.includes(selectedDate) ?? false
    }

    const addHabit = (habit: HabitType) => {
        setStoredHabits((prev) => [...prev, habit])
    }

    const updateHabit = (updated: HabitType) => {
        setStoredHabits((prev) => prev.map((h) => (h.id === updated.id ? updated : h)));
    }

    const deleteHabit = (habitId: string) => {
        setStoredHabits((prev) => prev.filter((h) => h.id !== habitId))
    }

    const getFrequencyMessage = () => {
        const {type, days, dates} = selectedFrequency;
        
        switch (type) {
            case 'daily':
                return { text: 'Every day', isEmpty: false };
            case 'weekly':{
                const selectedDays = FrequencyDaysSet
                    .filter((d) => days?.includes(d.id))
                    .map((d) => d.short)
                    .join(',')

                return selectedDays
                    ? { text: `Every ${selectedDays}`, isEmpty: false }
                    : { text: 'Please select at least one day', isEmpty: true };
            }

            case 'custom': {
                const count = dates?.length ?? 0
                return count
                    ? { text: `${count} ${count === 1 ? 'date' : 'dates'} selected`, isEmpty: false }
                    : { text: 'Please select at least one date', isEmpty: true };
            }
            default:
                return { text: 'Frequency not set. Tap to choose how often', isEmpty: true };
        }
    }

    // const toMilliSec = (date: string) => {
    //     const [year, month, day] = date.split('-').map(Number)
    //     return new Date(year, month - 1, day).getTime()
    // }

    // const milliSecToSring = (date: number) => {
    //     const d = new Date(date)
    //     const year = d.getFullYear()
    //     const month = String(d.getMonth() + 1).padStart(2, '0')
    //     const day = String(d.getDate()).padStart(2, '0')
    //     return `${year}-${month}-${day}`
    // }

    const to12Hour = (time?: string) => {
        const now = new Date();
        const [h, m] = time
            ? time.split(':').map(Number)
            : [now.getHours(), now.getMinutes()];

        return {
            hour: String(h % 12 || 12).padStart(2, '0'),
            minute: String(m).padStart(2, '0'),
            period: h >= 12  ? 'PM' : 'AM'
        }
    }
    
    return (
        <HabitsContext.Provider value={{
            storedHabits, 
            completeToday,
            isDoneCurrentHabit,
            currentHabit,
            setCurrentHabit,
            addHabit, 
            updateHabit, 
            deleteHabit,
            getFrequencyMessage,
            to12Hour,
            // toMilliSec,
            // milliSecToSring,
        }}>
            {children}
        </HabitsContext.Provider>
    )
}

export function useHabits() {
  const context = useContext(HabitsContext);
  if (context === undefined) {
    throw new Error('useHabits must be used within a HabitsProvider');
  }
  return context;
}