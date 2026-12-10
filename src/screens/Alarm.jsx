import { KeyboardAvoidingView, StyleSheet, Text, View, ScrollView, Pressable, TouchableOpacity, Image } from 'react-native';
import React, { useState, useCallback, useEffect } from 'react';
import { useFocusEffect, useStateForPath } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getItem, saveItem } from '../utlis/storage';

// components
import Header from '../components/Header';
import Footer from '../components/Footer';
import Tracker from '../components/Tracker';
import AlarmButtons from '../components/AlarmButtons';
// import { stopAllReminders } from '../services/HydrationNotification';

// images 
const alarm = require('../assets/images/alarm.png');
const water = require('../assets/images/water.png');
const coffee = require('../assets/images/coffee.png');
const sand = require('../assets/images/sandClock.png');
const ellipsis = require('../assets/images/ellipsis-vertical.png');

import { ChevronDown, SquarePaddingVertical } from 'lucide-react';
import Ionicons from '@react-native-vector-icons/ionicons';

// const formatTimestamp12Hour = (timestamp) => {
// const date = new Date(timestamp);
// let hours = date.getHours();
// const mins = date.getMinutes();
// const period = hours >= 12 ? 'PM' : 'AM';
// hours = hours % 12 === 0 ? 12 : hours % 12;
// return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')} ${period}`;
// };
const Alarm = () => {

    const todayStr = new Date().toDateString();
    const targetWater = 2210;
    const [currentWater, setCurrentWater] = useState(0);

    const [savedAlarms, setSavedAlarms] = useState([]);

    // 1. Format the date directly from item.id (which is a Date.now() timestamp)
    const formatDateFromId = (id) => {
        const parsedDate = new Date(Number(id));
        const validDate = isNaN(parsedDate.getTime()) ? new Date() : parsedDate;

        const day = String(validDate.getDate()).padStart(2, '0');
        const month = String(validDate.getMonth() + 1).padStart(2, '0');
        const year = validDate.getFullYear();
        return `${day}/${month}/${year}`;
    };

    // delete alarm from ui & storage
    // const handleAlarmDelete = async (alarmId) => {
    //     try{
    //         const updatedAlarms = savedAlarms.filter((alarm) => alarm.id !== alarmId);
    //         setSavedAlarms(updatedAlarms);
    //         await saveItem('user_alarm', updatedAlarms);
    //     } catch (e) {
    //         console.error('Error deleting alarm', e);
    //     }
    // };

    useFocusEffect(
    useCallback(() => {
        const loadAlarmData = async () => {
            const history = await getItem('hydration_history');
            setCurrentWater(history?.[todayStr] ?? 0);

            const alarmsList = await getItem('user_alarms');
            setSavedAlarms(alarmsList || []); // Always update state, even if null
        };
        loadAlarmData();
    }, [todayStr])
);

    const handleAlarmDelete = async (alarmId) => {
        try {
            const updatedAlarms = savedAlarms.filter((alarm) => alarm.id !== alarmId);
            setSavedAlarms(updatedAlarms);
            await saveItem('user_alarms', updatedAlarms); // Note the 's' in 'user_alarms'
        } catch (e) {
            console.error('Error deleting alarm', e);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView style={{ flex: 1 }}>

                <ScrollView style={{ flex: 1 }}>

                    <View>

                        <Header title={'Reminders'} />

                        <View style={styles.waterTracking}>

                            <Tracker currentWater={currentWater} targetWater={targetWater} />

                            <View style={styles.timeContainer}>
                                <View style={styles.dayButtonContainer}>
                                    <Pressable>
                                        <Text style={styles.dayButton}>
                                            Today
                                        </Text>
                                    </Pressable>
                                    <Ionicons name={'caret-down'} size={24} />
                                </View>
                                <View style={styles.timeButtonContainer}>
                                    <Pressable>
                                        <Text style={styles.timeButton}>
                                            03:00 PM
                                        </Text>
                                    </Pressable>
                                    <Text>
                                        —
                                    </Text>
                                    <Text style={styles.timeButton}>
                                        2h
                                    </Text>
                                    <Text>
                                        —
                                    </Text>
                                    <Pressable>
                                        <Text style={styles.timeButton}>
                                            05:00 PM
                                        </Text>
                                    </Pressable>
                                </View>
                            </View>

                            <View style={styles.buttonTextHolder}>

                                <Text style={styles.text}>
                                    Today's records
                                </Text>

                                <View style={styles.buttonContainer}>

                                    {savedAlarms.map((item) => (
                                        <AlarmButtons
                                            key={item.id}
                                            id={item.id}
                                            logo={alarm}
                                            title={item.time}
                                            subTitle={item.date || formatDateFromId(item.id)}
                                            text={item.amount}
                                            image={'hourglass'}
                                            size={26}
                                            color={'#f59e0b'}
                                            nextTriggerTime={item.nextTriggerTime}
                                            intervalMs={item.intervalMs}
                                            intervalMinutes={item.intervalMinutes}
                                            onDelete={handleAlarmDelete}
                                        // onDelete={handleStopAlarm}
                                        // onDelete={handleAlarmDelete}
                                        />
                                    ))}

                                    {/* <AlarmButtons logo={alarm} title={'05:00 PM'} subTitle={'Next time'} text={'200ml'} image={'hourglass'} size={26} color={'#f59e0b'} />

                                    <AlarmButtons logo={water} title={'03:00 PM'} subTitle={'Water'} text={'200ml'} image={'ellipsis-vertical'} size={22} color={'black'} />

                                    <AlarmButtons logo={coffee} title={'01:00 PM'} subTitle={'Coffee'} text={'200ml'} image={'ellipsis-vertical'} size={22} color={'black'} /> */}

                                </View>

                            </View>

                        </View>

                    </View>

                </ScrollView>

                {/* <Footer /> */}

            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}

export default Alarm

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#D6F3FA',
    },

    waterTracking: {
        paddingVertical: 30,
        gap: 40,
    },

    timeContainer: {
        alignItems: 'center',
        marginHorizontal: 20,
        // backgroundColor: 'white',
        gap: 20,
    },

    dayButtonContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },

    dayButton: {
        fontSize: 20,
        fontWeight: '500',
    },

    timeButtonContainer: {
        flexDirection: 'row',
        gap: 10,
        alignItems: 'center',
    },

    timeButton: {
        borderRadius: 20,
        backgroundColor: 'white',
        paddingHorizontal: 10,
        paddingVertical: 5,
    },

    image: {
        width: 20,
        height: 20,
        borderRadius: 20,
    },

    buttonTextHolder: {
        padding: 20,
        gap: 20,
    },

    textHolder: {
        // alignItems: 'center',
        // justifyContent: 'center',

    },

    text: {
        fontSize: 18,
        fontWeight: '700',
    },

    buttonContainer: {
        gap: 15,
    },

})