export type Reminder = {
    status: boolean;
    time?: string;
}

export type FrequecnyType = {
    type: string
    days?: string[]
    dates?: number[]
}

export type EndDateType = {
    status: boolean
    date?: number
}

export type DayProgressType = {
    set?: number
    get?: number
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
    endDate?: EndDateType,
    timePerDay?: number,
    active?: boolean
    dayProgress?: Record<number, DayProgressType>  // key is date in millis
};

