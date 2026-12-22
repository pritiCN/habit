import { HabitType } from "../types/habit";
import { getDateMillis } from "./date";

const ONE_DAY = 24 * 60 * 60 * 1000   // milliseconds in one day

const dayBefore = (date: number) => {
    const d = new Date(date)
    d.setDate(d.getDate() - 1)
    return getDateMillis(d)
}

export function getCurrentStreak(habit: HabitType): number {
    const doneDay = habit.completedDates ?? []
    let day = getDateMillis(new Date())
    
    if(!doneDay.includes(day)) {
        day = dayBefore(day)
    }
    
    let streak = 0;

    while(doneDay.includes(day)) {
        streak++
        day = dayBefore(day)
    }

    return streak;
}

export function getBestStreak(habit: HabitType): number {
    // Sort the done days from oldest to newest
    const doneDays = [...(habit.completedDates ?? [])].sort((a, b) => a - b)
    if (doneDays.length === 0) return 0

    let best = 1      // longest run found so far
    let run = 1       // current run we are counting

    for (let i = 1; i < doneDays.length; i++) {
        const gap = Math.round((doneDays[i] - doneDays[i - 1]) / ONE_DAY)

        if (gap === 1) {
            run++               // next day → the run continues
        } else {
            run = 1             // a day was missed → start a new run
        }

        if (run > best) best = run
    }

    return best
}

export function getCompletionRate(habit: HabitType): number {
    const doneDay = habit.completedDates ?? []
    if(doneDay.length === 0) return 0
    const startDay = habit.startDate ?? Math.min(...doneDay)
    const today = getDateMillis(new Date())
    const totalDays = Math.round(((today - startDay) / ONE_DAY) + 1)
    if(totalDays <= 0) return 0                     // habit hasn't started yet

    const done = doneDay.filter((d) => d >= startDay && d <= today).length
    return Math.min(100, Math.round((done/totalDays) * 100))
}