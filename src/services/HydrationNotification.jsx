// hydrationNotification.js (or keep .jsx)
import { Alert } from 'react-native';
import notifee, {
    AndroidImportance,
    RepeatFrequency,
    TriggerType,
    AuthorizationStatus,
    AndroidNotificationSetting,
} from '@notifee/react-native';
import { saveItem, getItem, removeItem } from '../utlis/storage.js';

const CHANNEL_ID = 'hydration_reminders';

export const scheduleHydrationReminders = async (
    hours = 0,
    minutes = 0,
    wakeHour = 8,
    sleepHour = 22,
    cupSizeMl = 200
) => {

    // sets the interval
    const intervalMinutes = (Number(hours) * 60) + Number(minutes);

    // checks if the interval is valid input or not
    if (intervalMinutes <= 0) {
        Alert.alert('Invalid Interval', 'Please scroll the wheel to select at least 1 minute.');
        return false;
    }

    // 1. Check & Request Permission for the app from settings 
    const settings = await notifee.requestPermission();
    if (
        settings.authorizationStatus === AuthorizationStatus.DENIED ||
        settings.android.alarm === AndroidNotificationSetting.DISABLED
    ) {
        Alert.alert(
            'Permission Required',
            'Please allow notifications and alarms so hydration reminders can fire on time.',
            [{ text: 'Open Settings', onPress: () => notifee.openAlarmPermissionSettings() }]
        );
        return false;
    }

    // 2. Clear previous hydration triggers only
    await stopAllReminders(true);

    // 3. Create Notification Channel (Android)
    const channelId = await notifee.createChannel({
        id: CHANNEL_ID,
        name: 'Hydration Reminders',
        importance: AndroidImportance.HIGH,
        sound: 'default',
    });

    const awakeMinutes = (sleepHour - wakeHour) * 60;
    const totalReminders = Math.floor(awakeMinutes / intervalMinutes);
    if (awakeMinutes <= 0 || intervalMinutes <= 0) return false;

    // Ensure at least 1 reminder is scheduled even if the interval is large (i.e. 10 hours)
    const remindersToSchedule = Math.max(1, totalReminders);
    const now = Date.now();
    let scheduledCount = 0;


    for (let i = 1; i <= remindersToSchedule; i++) {
        const triggerDate = new Date(now + i * intervalMinutes * 60 * 1000);
        const triggerHour = triggerDate.getHours();

        if (i > 1 && triggerHour >= sleepHour || triggerHour < wakeHour) {
            continue;
        }

        // if (targetHour * 60 + targetMinute > sleepHour * 60) break;

        const formatedTime = triggerDate.toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
        }); 

        await notifee.createTriggerNotification(
            {
                id: `hydration_${i}_${triggerDate.getHours()}_${triggerDate.getMinutes()}`,
                title: `💧 Time to Hydrate  ${formatedTime}`,
                body: `Drink ${cupSizeMl}ml of water to stay on track!`,
                data: {
                    amount: String(cupSizeMl),
                },
                android: {
                    channelId,
                    smallIcon: 'ic_launcher',
                    importance: AndroidImportance.HIGH,
                    sound: 'default',
                    pressAction: { id: 'default' },
                    actions: [
                        {
                            title: `Log +${cupSizeMl}ml`,
                            pressAction: { id: 'drink-water' },
                        },
                    ],
                },
            },
            {
                type: TriggerType.TIMESTAMP,
                timestamp: triggerDate.getTime(),
                repeatFrequency: RepeatFrequency.DAILY,
                alarmManager: { allowWhileIdle: true },
            }
        );
        scheduledCount++;
    }

    return true;

    // const scheduledIds = await notifee.getTriggerNotificationIds();
    // Alert.alert(
    //     'Reminders Scheduled',
    //     `Set ${scheduledIds.length} daily reminders every ${intervalMinutes} mins (${wakeHour}:00 - ${sleepHour}:00).`
    // );
    // return true;
};

export const stopAllReminders = async (silent = false) => {
    const ids = await notifee.getTriggerNotificationIds();
    const hydrationIds = ids.filter((id) => id.startsWith('hydration_'));

    if (hydrationIds.length > 0) {
        await notifee.cancelTriggerNotifications(hydrationIds);
        if (!silent) Alert.alert('Stopped', 'All hydration reminders cancelled.');
    } else if (!silent) {
        Alert.alert('Stopped', 'No hydration reminders are active.');
    }
    await removeItem('user_alarms');
};