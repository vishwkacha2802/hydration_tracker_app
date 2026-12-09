/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import notifee, { EventType } from '@notifee/react-native';

notifee.onBackgroundEvent(async ({ type, detail }) => {
    const { notification, pressAction } = detail;

    if (type === EventType.PRESS && pressAction?.id === 'default') {
        console.log('User tapped hydration notification on the background.');
        if (notification?.id) {
            await notifee.cancelNotification(notification.id);
        }
    }
    // 2. User tapped the "Log +200ml" action button
    if (type === EventType.ACTION_PRESS && pressAction?.id === 'drink-water') {
        console.log('User logged water from notification action.');
        // TODO: Save logged water to AsyncStorage / MMKV / database here

        if (notification?.id) {
            await notifee.cancelNotification(notification.id);
        }
    }
});

AppRegistry.registerComponent(appName, () => App);
