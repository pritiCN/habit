export function getDateMillis(date: Date): number {
    const d = new Date(date)
    d.setHours(0, 0, 0, 0)
    return d.getTime();
}

export function getDayStatus(date: string): string {
    const today = milliSecToSring(Date.now())
    const tomorrowDate = new Date()
    tomorrowDate.setDate(tomorrowDate.getDate() + 1)
    const tomorrow = milliSecToSring(tomorrowDate.getTime())

    if(today === date) return 'today'
    if(tomorrow === date) return 'tomorrow'
    return 'custom'
}

// 'today' | 'tomorrow' → that day at 00:00 in ms
export function startOptionToDate(id: string): string {
    const d = new Date()
    
    if (id === 'tomorrow') d.setDate(d.getDate() + 1)    
    if (id === 'custom') d.setDate(d.getDate() + 2)
        
    return milliSecToSring(d.getTime())
}

export function milliSecToSring(date: number):string {
    const d = new Date(date)
    const year = d.getFullYear()
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
}

export function getGeeting(): string {
    const hour = new Date().getHours();

    if(hour < 12) return 'Good Morning';
    if(hour < 17) return 'Good Afternoon';
    if(hour < 21) return 'Good Evening';

    return 'Good Night'
}

export function to12Hour(time?: string): {hour: string, minute: string, period: string} {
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