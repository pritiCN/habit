export type Reminder = {
    status: boolean;
    time?: string;
}

export type FrequecnyType = {
    type: string
    days?: string[]
    dates?: string[]
}

export type EndDateType = {
    status: boolean
    date?: string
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
    completedDates?: string[]
    labelIds?: string[]
    frequency?: FrequecnyType
    reminder?: Reminder
    startDate?: string,
    endDate?: EndDateType,
    timePerDay?: number,
    active?: boolean
    dayProgress?: Record<string, DayProgressType>  // key is date in millis
};

