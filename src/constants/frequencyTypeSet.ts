export type OptionType = {
    id: string,
    name: string,
    text: string,
    icon: string
}

export const FrequencyTypeSet: OptionType[] = [
    {id: 'daily', name: 'Daily', text: 'Every day', icon: 'calendar-outline'},
    {id: 'weekly', name: 'Weekly', text: 'Selected days', icon: 'calendar-outline'},
    {id: 'custom', name: 'Custom', text: 'Specific pattern', icon: 'calendar-number-outline'},]

export const FrequencyDaysSet = [
    {id: 'mon', short: 'Mon', long: 'Monday'},
    {id: 'tue', short: 'Tue', long: 'Tuesday'},
    {id: 'wed', short: 'Wed', long: 'Wednesday'},
    {id: 'thu', short: 'Thu', long: 'Thursday'},
    {id: 'fri', short: 'Fri', long: 'Friday'},
    {id: 'sat', short: 'Sat', long: 'Saturday'},
    {id: 'sun', short: 'Sun', long: 'Sunday'}
]

export const StartOptions: OptionType[] = [
    { id: 'today', icon: 'calendar-outline', name: 'Today', text: 'Start tracking from today.' },
    { id: 'tomorrow', icon: 'calendar-number-outline', name: 'Tomorrow', text: 'Begin the habit from the next day.' },
    { id: 'custom', icon: 'calendar-clear-outline', name: 'Choose a date', text: 'Pick a specific date using a calendar.' },
]