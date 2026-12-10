// src/utils/storage.js
import { createAsyncStorage } from '@react-native-async-storage/async-storage';

const storage = createAsyncStorage('hydrationDB');

export const saveItem = async ( key, value ) => {
    try {
        await storage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.error('Error saving the data: ', e);
    }
}

// export const saveItem = async (key, value) => {
//     try {
//         await storage.setItem(key, JSON.stringify(value));
//     } catch (e) {
//         console.error('Error saving data:', e);
//     }
// };

export const getItem = async (key) => {
    try {
        const value = await storage.getItem(key);
        return value != null ? JSON.parse(value) : null;
    } catch (e) {
        console.error('Error reading data: ', e);
    }
} 

// export const getItem = async (key) => {
//     try {
//         const value = await storage.getItem(key);
//         return value != null ? JSON.parse(value) : null;
//     } catch (e) {
//         console.error('Error reading data:', e);
//     }
// };

export const removeItem = async (key) => {
    try {
        await storage.removeItem(key);
    } catch (e) {
        console.error('Error removing the data: ', e);
    }
}

// export const removeItem = async (key) => {
//     try {
//         await storage.removeItem(key);
//     } catch (e) {
//         console.error('Error removing data:', e);
//     }
// };

// removeItem('hydration_history');
// removeItem('user_alarms');
// removeItem('daily_water_target');