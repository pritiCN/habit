import React, { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { loadHabits, saveHabits } from "../storage/habitStorage";
import { getDateMillis, milliSecToSring } from "../utils/date";
import { HabitType } from "../types/habit";
import { HabitsSet } from "../constants/habitSet";
import { useApp } from "./appContext";
import { FrequencyDaysSet } from "../constants/frequencyTypeSet";
import { cancelHabitReminder, scheduleHabitRemainder, setupNotifications } from "../notifications/reminders";
import { playCompleteSound } from "../utils/sounds";

const initialHabits: HabitType[] = HabitsSet;

type HabitsContextType = {
    storedHabits: HabitType[];
    completeToday: (id: string) => void;
    isDoneCurrentHabit: (completedDate: string[]) => boolean
    currentHabit: HabitType | undefined
    setCurrentHabit: (habit:HabitType | undefined) => void
    addHabit: (habit: HabitType) => void;
    updateHabit: (habit: HabitType) => void;
    deleteHabit: (id: string) => void;
    getFrequencyMessage: () => { text: string; isEmpty: boolean };
    habitPerDayCount: (step: number, habitId: string) => void
    updateHabitDayProgress: (habit: HabitType) => HabitType
}

const HabitsContext = createContext<HabitsContextType | undefined>(undefined)

export function HabitsProvider({ children }: { children: ReactNode }) {
    const [storedHabits, setStoredHabits] = useState<HabitType[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const {selectedFrequency} = useApp()
    const [currentHabit, setCurrentHabit] = useState<HabitType | undefined>(undefined)

    useEffect(() => {
        (async ()=> {
            const stored = await loadHabits();
            const habits = stored ?? initialHabits;
            setStoredHabits(habits)
            setIsLoaded(true);
            await setupNotifications();
            habits.forEach(scheduleHabitRemainder)
        })();
    },[]);

    useEffect(() => {
        if(isLoaded) {
            saveHabits(storedHabits)
        }
    }, [storedHabits, isLoaded])

    const completeToday = (habitId: string) => {
        const today = milliSecToSring(Date.now());
        setStoredHabits((prev) => 
            prev.map((habit) => {
                if(habit.id !== habitId) return habit
                console.log(habit);
                
                const dates = habit.completedDates ?? []
                const isDone = dates.includes(today)
                const startDate = habit.startDate ? habit.startDate : today

                return {
                    ...habit,
                    completedDates: isDone
                        ? dates.filter((d) => d !== today)   // un-complete
                        : [...dates, today],                 // complete
                    startDate
                }
            })
        )
    }

    const isDoneCurrentHabit = (completedDate: string[]) => {        
        const selectedDate = milliSecToSring(Date.now())
        return completedDate.includes(selectedDate) ?? false
    }

    const addHabit = (habit: HabitType) => {
        setStoredHabits((prev) => [...prev, habit])
        scheduleHabitRemainder(habit)
    }

    const updateHabit = (updated: HabitType) => {
        setStoredHabits((prev) => prev.map((h) => (h.id === updated.id ? updated : h)));
        scheduleHabitRemainder(updated)
    }

    const deleteHabit = (habitId: string) => {
        setStoredHabits((prev) => prev.filter((h) => h.id !== habitId))
        cancelHabitReminder(habitId)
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
                    .join(', ')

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

    const habitPerDayCount = (step: number, habitId: string) => {
        const today = milliSecToSring(Date.now())
        let reachTarget = false

        setStoredHabits((prev) =>
            prev.map((habit) => {
                if (habit.id !== habitId) return habit

                const target = habit.dayProgress?.[today]?.set ?? habit.timePerDay ?? 1
                const currentGet = habit.dayProgress?.[today]?.get ?? 0
                const nextGet = Math.min(target, Math.max(0, currentGet + step))
                if (nextGet === currentGet) return habit          // already at 0 or at target

                const dates = habit.completedDates ?? []
                const wasDone = dates.includes(today)
                const isDone = nextGet >= target

                let completedDates = dates
                if (isDone && !wasDone) {
                    completedDates = [...dates, today]
                    reachTarget = true
                } else if (!isDone && wasDone) {
                    completedDates = dates.filter((d) => d !== today)
                }

                return {
                    ...habit,
                    dayProgress: { ...habit.dayProgress, [today]: { set: target, get: nextGet } },
                    completedDates,
                }
            })
        )

        if (reachTarget) playCompleteSound()
    }

    const updateHabitDayProgress = (habit: HabitType) => {
        
        const today = milliSecToSring(Date.now())
        const day = habit.dayProgress?.[today]
        const target = habit.timePerDay ?? 1
        if(day && target !== day?.set) {
            const get = Math.min(day.get ?? 0, target);
            const dates = habit.completedDates ?? []
            const isDone = get >= target;

            habit.dayProgress = {
                ...habit.dayProgress,
                [today]: {
                    set: target,
                    get: get
                }
            }

            habit.completedDates = isDone 
                ? (dates.includes(today)) ? dates : [...dates, today] 
                : dates.filter((d) => d !== today)
        }

        return habit
    }
    
    // always use the latest saved version, not the copy from when it was opened
    const latestHabit = storedHabits.find((h) => h.id === currentHabit?.id) ?? currentHabit

    return (
        <HabitsContext.Provider value={{
            storedHabits, 
            completeToday,
            isDoneCurrentHabit,
            currentHabit: latestHabit,
            setCurrentHabit,
            addHabit, 
            updateHabit, 
            deleteHabit,
            getFrequencyMessage,
            habitPerDayCount, 
            updateHabitDayProgress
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