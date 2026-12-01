export type Reminder = {
    status: boolean;
    time?: string;
}

export type FrequecnyType = {
    type: string
    days?: string[]
    dates?: number[]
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
    startDate?: number
};
