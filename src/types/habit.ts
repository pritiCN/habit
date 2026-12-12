export type Reminder = {
    status: boolean;
    time?: string;
}

export type FrequecnyType = {
    type: string
    days?: string[]
    dates?: number[]
}

export type timePerDayType = {
    set?: number
    get?: number
    date?: number   // day `get` belongs to (getDateMillis); count resets on a new day
}

export type endDateType = {
    status: boolean
    date?: number
}

export type HabitType = {
    id: string;
    name: string;
    colorId?: string;
    iconId?: string;
    description?: string;
    completedDates?: number[]
    labelIds?: string[]
    frequency?: FrequecnyType
    reminder?: Reminder
    startDate?: number,
    endDate?: endDateType,
    timePerDay?: timePerDayType
};
