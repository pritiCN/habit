import { HabitType } from "../types/habit";
import { milliSecToSring } from "./date";

const ONE_DAY = 24 * 60 * 60 * 1000   // milliseconds in one day

// '2026-12-25' → that day at local midnight, in ms
const toMillis = (date: string) => new Date(`${date}T00:00:00`).getTime()
const toNoon = (date: string) => new Date(`${date}T12:00:00`)

export function dayBefore(date: string, ): string {
    const d = new Date(toMillis(date))
    d.setDate(d.getDate() - 1)
    return milliSecToSring(d.getTime())
}

export function getCurrentStreak(habit: HabitType): number {
    const doneDay = habit.completedDates ?? []
    let day = milliSecToSring(Date.now())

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
    const doneDays = [...(habit.completedDates ?? [])].sort()
    if (doneDays.length === 0) return 0

    let best = 1      // longest run found so far
    let run = 1       // current run we are counting

    for (let i = 1; i < doneDays.length; i++) {
        if (dayBefore(doneDays[i]) === doneDays[i - 1]) {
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

    const today = milliSecToSring(Date.now())
    const startDay = habit.startDate ?? [...doneDay].sort()[0]
    const totalDays = Math.round((toMillis(today) - toMillis(startDay)) / ONE_DAY) + 1

    if(totalDays <= 0) return 0                     // habit hasn't started yet

    const done = doneDay.filter((d) => d >= startDay && d <= today).length
    return Math.min(100, Math.round((done/totalDays) * 100))
}

function getAllDays(habit: HabitType): string[] {
    const doneDays = habit.completedDates ?? [];
    const progressDays = habit.dayProgress ?? {}
    const today = milliSecToSring(Date.now());
    const savedEnd = habit.endDate?.status ? habit.endDate.date : undefined
    const endDay = savedEnd && savedEnd < today ? savedEnd : today
    
    return [
        ...new Set([
            ...doneDays, 
            endDay, 
            habit?.startDate, 
            ...Object.keys(progressDays)
        ])
    ].filter((d): d is string => typeof d === 'string' && d <= today).sort();
}

type StatusType = {
  date: string;
  status: boolean;
};

function getDateRange(habit: HabitType): StatusType[] {
    const allDates = getAllDays(habit);
    const doneDays = habit.completedDates ?? []
    const start = toNoon(allDates[0])
    const end = toNoon(allDates[allDates.length - 1])
    const statusList:StatusType[] = []

    while(start <= end) {
        const date = milliSecToSring(start.getTime())
        
        statusList.push({
            date,
            status: doneDays.includes(date)
        })

        start.setDate(start.getDate() + 1)
    }    

    return statusList;
}

function isScheduled(date: string, frequency: HabitType['frequency']): boolean {
    if(frequency?.type === 'weekly') {
        const day = toNoon(date)
            .toLocaleDateString('en-US', { weekday: 'short' })
            .toLowerCase()               // 'mon', 'tue', ...
        return frequency.days?.includes(day) ?? false
    }

    if (frequency?.type === 'custom') {
        return frequency.dates?.includes(date) ?? false
    }
    return true
}

export function getHisrotyData(habit: HabitType): StatusType[] {
    const today = milliSecToSring(Date.now())

    return getDateRange(habit)
        .filter(({date, status}) => {
            if(date === today) return false
            if(status || habit.dayProgress?.[date]) return true   // always keep days with activity
            return isScheduled(date, habit.frequency)
        })
        .reverse()   // newest first
}

export function getWeekDates(date: string): string[] {
    const days: string[] = []
    
    for(let i = 0; i < 7; i++) {
        days.push(milliSecToSring(toMillis(date) - i * ONE_DAY))
    }

    return days.reverse()   // oldest first
}

export function getWeeksBetweenDate(dates: string[]): {start: string, end: string} {
    const startDate = toNoon(dates[0])
    const endDate = toNoon(dates[dates.length - 1])
    return {
        start: startDate.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
        }),
        end: endDate.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
        }),
    }
}

export function getweekCompletedCount(habit: HabitType, weekDates: string[]): {completed: number, total: number} {
    const habitHistory = getHisrotyData(habit)
    const compeletedDays = habitHistory.filter((item) => {
        return weekDates.includes(item.date) && item.status
    })

    const totalDays = habitHistory.filter((item) => {
        return weekDates.includes(item.date)
    })

    return {
        completed: compeletedDays.length,
        total: totalDays.length
    }
}

type chartValueType = {
    label: string, 
    get: number, 
    set: number
}

export function getweekChartData(habit: HabitType, weekDates: string[]): chartValueType[] {
    
    return weekDates.map((date) => {
        const {get, set} = (habit?.dayProgress && habit?.dayProgress[date]) ? habit?.dayProgress[date] : {set: 0, get: 0}
 
        return {
            label: toNoon(date).toLocaleDateString('en-US', { weekday: 'short' }),
            get: get ?? 0,
            set: set ?? 0
        }
    })
}

export function weekCompletionPercentage(charvalue: chartValueType[]) {
    let totalGet = 0
    let totalSet = 0
    
    charvalue.forEach((item) => {
        totalGet = totalGet + item.get
        totalSet = totalSet + item.set
    })

    if(totalSet === 0) return 0
    
    return Math.min(100, Math.round((totalGet/totalSet) * 100))
}
