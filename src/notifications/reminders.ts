import { Alert, Linking } from 'react-native'
import notifee, { AndroidImportance, AuthorizationStatus, RepeatFrequency, TimestampTrigger, TriggerType } from '@notifee/react-native'
import { HabitType } from '../types/habit';

const CHANNEL_ID = 'habit-reminder';
const WEEKDAY: Record<string, number> = { sun: 0, mon: 1, tue: 2, wed: 3, thu: 4, fri: 5, sat: 6 };

export async function setupNotifications() {
  await notifee.requestPermission();
  await notifee.createChannel({
    id: CHANNEL_ID,
    name: 'Habit Reminder',
    importance: AndroidImportance.HIGH
  })
}

// true if notifications are allowed; otherwise asks, then points the user to settings
export async function askNotificationPermission(): Promise<boolean> {
  const settings = await notifee.requestPermission();
  if (settings.authorizationStatus >= AuthorizationStatus.AUTHORIZED) return true;

  Alert.alert(
    'Allow notifications',
    'To get habit reminders, please allow notifications for this app.',
    [
      { text: 'Not now', style: 'cancel' },
      { text: 'Open Settings', onPress: () => Linking.openSettings() },
    ]
  );
  return false;
}

function nextTrigger(time: string, startDate?: string, weekday?: number): number {
  const [h, m] = time.split(':').map(Number);
  const startMs = startDate ? new Date(`${startDate}T00:00:00`).getTime() : 0
  const d = new Date(Math.max(Date.now(), startMs));
  d.setHours(h, m, 0, 0);
  if (d.getTime() <= Date.now()) d.setDate(d.getDate() + 1);
  if (weekday !== undefined) {
    while (d.getDay() !== weekday) d.setDate(d.getDate() + 1);
  }
  return d.getTime();
}

export async function cancelHabitReminder(habitId: string) {
  try {
    const ids = await notifee.getTriggerNotificationIds();
    await notifee.cancelTriggerNotifications(ids.filter((id) => id.startsWith(`${habitId}-`)));        
  } catch (e) {
    console.error('Failed to cancel reminder:', e);
  }
    
}

export async function scheduleHabitRemainder(habit: HabitType) {    
  await cancelHabitReminder(habit.id);
  const time = habit.reminder?.time
  
  if(!time || !habit.reminder?.status) return;

  const schedule = (suffix: string, timestamp: number, repeatFrequency?: RepeatFrequency) => {
    const trigger: TimestampTrigger = { type: TriggerType.TIMESTAMP, timestamp, repeatFrequency}

    return notifee.createTriggerNotification(
      {
        id: `${habit.id}-${suffix}`,
        title: habit.name,
        body: habit.description || 'Time for your habit',
        android: { channelId: CHANNEL_ID, pressAction: { id: 'default' } }
      }, trigger
    );
  }

  try {
    const { type, days, dates } = habit.frequency ?? { type: 'daily' };

    if (type === 'daily') {
      await schedule('daily', nextTrigger(time, habit.startDate), RepeatFrequency.DAILY);
    } else if (type === 'weekly') {
      await Promise.all(
        (days ?? []).map((day) =>
          schedule(day, nextTrigger(time, habit.startDate, WEEKDAY[day]), RepeatFrequency.WEEKLY),
        ),
      );
    } else if (type === 'custom') {
      const [h, m] = time.split(':').map(Number);
      await Promise.all(
        (dates ?? [])
          .map((ms) => { const d = new Date(ms); d.setHours(h, m, 0, 0); return d.getTime(); })
          .filter((ts) => ts > Date.now())
          .map((ts) => schedule(String(ts), ts)),
      );
    }
  } catch (e) {
    console.error('Failed to schedule reminder:', e);
  }
    
}