import { KeyboardAvoidingView, Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View, TextInput, Modal, Alert } from 'react-native';
// import { TouchableOpacity } from 'react-native-gesture-handler';
import React, { useState, useEffect, useCallback } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
// import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../assets/theme/colors.ts';
import { Image } from 'react-native';
import * as Progress from 'react-native-progress';
import { saveItem, getItem, removeItem } from '../utlis/storage.js';
import { useFocusEffect } from '@react-navigation/native';
import notifee, { TriggerType, AndroidImportance, TimeUnit } from '@notifee/react-native';

// components
import SearchBar from '../components/SearchBar.jsx';
import Card from '../components/Card.jsx';
import Footer from '../components/Footer.jsx';
import HorizontalRule from '../components/HorizontalRule.jsx';
// import TimePicker from '../components/ReminderTimePicker.jsx';
import { CircleChevronDown, Droplet } from 'lucide-react';
import Ionicons from '@react-native-vector-icons/ionicons';
import { scheduleHydrationReminders } from '../services/HydrationNotification.jsx';
import TimeWheelPicker from '../components/WheelPicker.jsx';
import HoursSelector from '../components/HoursSelector.jsx';

//Images
const bell = require('../assets/images/bell.png');
const avatar = require('../assets/images/avatar.jpeg');
const calender = require('../assets/images/calendar-days.png');
const flame = require('../assets/images/flame.png');
const clock = require('../assets/images/clock.png');
const ellipsis = require('../assets/images/ellipsis-vertical.png');
const water = require('../assets/images/water.png');
// const house = require('../assets/images/house.png');
// const alarm = require('../assets/images/alarm-clock.png');
// const water = require('../assets/images/droplet.png');
// const statistic = require('../assets/images/chart-pie.png');
// const settings = require('../assets/images/bolt.png');

// const Home = ({navigation}) => {
const Home = () => {

    // for week days on home page
    // const now = new Date();
    // const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const today = new Date();
    // Optional: Allows users to tap and select other days in the week
    const [selectedDate, setSelectedDate] = useState(today.toDateString());
    const [waterHistory, setWaterHistory] = useState({});

    // 1. Format Header ("Today, 26 Oct 2026")
    const day = String(today.getDate()).padStart(2, '0');
    const month = today.toLocaleString('en-US', { month: 'short' });
    const year = today.getFullYear();
    const headerText = `Today, ${day} ${month} ${year}`;

    // 2. Generate the current week (Sunday to Saturday)
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay()); // Rewind to Sunday

    const weekDays = Array.from({ length: 7 }, (_, index) => {
        const date = new Date(startOfWeek);
        date.setDate(startOfWeek.getDate() + index);
        return {
            fullDate: date.toDateString(),
            dayName: date.toLocaleString('en-US', { weekday: 'short' }), // Sun, Mon...
            dayNumber: String(date.getDate()).padStart(2, '0'), // 25, 26...
        };
    });

    // 3. Load saved data from AsyncStorage when Home screen opens for water storing
    useFocusEffect(
        useCallback(() => {
            const loadWater = async () => {
                const SavedData = await getItem('hydration_history');
                if (SavedData) {
                    setWaterHistory(SavedData);
                }
            };
            loadWater();
        }, [])
    );

    // Load saved data from AsyncStorage when Home screen opens for water target storing
    useEffect(() => {
        const loadWaterTarget = async () => {

            const savedTarget = await getItem('daily_water_target');
            if (savedTarget !== null) {
                setTargetWater(Number(savedTarget));
            };
        };
        loadWaterTarget();
    }, []);


    // this add the water in ml to the hydration_history that stores the data in the hydrationDB
    const handleDrinkWater = async (amount = 200) => {
        const existingAmount = waterHistory[selectedDate] ?? 0;
        const newAmount = existingAmount + amount;

        const updatedHistory = {
            ...waterHistory,
            [selectedDate]: newAmount,
        };

        // await scheduleHydrationNotification({
        //     intervalMinutes: 60,
        //     wakeHour: 8,
        //     sleepHour: 22,
        //     cupSizeMl: 200,
        // });

        // Update UI immediately
        setWaterHistory(updatedHistory);
        // Save permanently to AsyncStorage
        await saveItem('hydration_history', updatedHistory);
    };

    const confirmDrinkWater = (amount) => {
        Alert.alert(
            'Add Water',
            `Do you want to add ${amount} ml.`,
            [
                {
                    text: 'cancel',
                    style: 'cancel',
                },
                {
                    text: 'Add',
                    onPress: () => { handleDrinkWater(amount) },
                }
            ]
        )
    }

    const currentWater = waterHistory[selectedDate] ?? 0;
    const glassCount = Math.floor(currentWater / 200);
    const [targetWater, setTargetWater] = useState(2000); // default value for targetWater
    const [tempTarget, setTempTarget] = useState(0); // stores the target value in this for updating the value into the ui at last 

    const OpenModal = () => {
        setTempTarget(String(targetWater));
        setTargetWaterModal(true);
    }

    const [targetWaterModal, setTargetWaterModal] = useState(false);
    const progress = Math.min(currentWater / targetWater, 1);

    const [inputError, setInputError] = useState('');

    const handleTargetChange = (text) => {
        const cleanNumber = text.replace(/[^0-9]/g, '');

        if (/[^0-9]/.test(text)) {
            setInputError('Please enter numbers only.');
        } else {
            setInputError('');
        }

        if (Number(cleanNumber) > 5000) {
            Alert.alert(
                'Limit Exceeded',
                'Daily water target cannot be exceed 5,000 ml.'
            );
            return;
        }

        setTempTarget(cleanNumber);
    }

    const handleSaveTarget = async () => {

        const parsed = Number(tempTarget);
        if (parsed > 0) {
            setTargetWater(parsed); // <-- Updates your state here
            await saveItem('daily_water_target', String(parsed));
            setTargetWaterModal(false);
            Alert.alert('Water Target!', `Daily target set to ${parsed} ml per day`);
        } else {
            Alert.alert('Invalid', 'Please enter a valid water target.');
        }
    }

    // for alarm 
    const [modalVisible, setModalVisible] = useState(false);
    const [drinkAmount, setDrinkAmount] = useState('200ml');
    // const [selectedInterval, setSelectedInterval] = useState(60);
    const [activeTimerId, setActiveTimerId] = useState(null);

    const [wakeHour, setWakeHour] = useState(null);
    const [sleepHour, setSleepHour] = useState(null);
    const [wakeModalVisible, setWakeModalVisible] = useState(false);
    const [sleepModalVisible, setSleepModalVisible] = useState(false);

    useEffect(() => {
        const loadSetHours = async () => {
            const savedWake = await getItem('wake_hour');
            const savedSleep = await getItem('sleep_hour');
            if ( savedWake ) setWakeHour(savedWake);
            if ( savedSleep ) setSleepHour(savedSleep);
        };
        loadSetHours();
    }, []);

    const handleSaveWakeHour = async () => {
        await saveItem('wake_hour', wakeHour);
        setWakeModalVisible(false);
        Alert.alert(
            'Wake Hour Set!',
            `Wake Hour set at ${wakeHour} AM`
        )
    };


    const handleSaveSleepHour = async () => {
        await saveItem('sleep_hour', sleepHour);
        setSleepModalVisible(false);
        Alert.alert(
            'Sleep Hour Set!',
            `Sleep Hour set at ${sleepHour} PM`
        )
    };

    const remindSetHours = () => {
        if (!wakeHour) {
            Alert.alert(
                'Add Wake Hour!',
                'Please add wake hour.',
                [
                    {
                        text: 'okay',
                        onPress: () => { setModalVisible(false) },
                    }
                ]
            )
        } else if (!sleepHour) {
            Alert.alert(
                'Add Sleep Hour!',
                'Please add sleep hour.',
                [
                    {
                        text: 'okay',
                        onPress: () => { setModalVisible(false) },
                    }
                ]
            )
        } else {
            setModalVisible(true);
        }
    }

    // const intervalOptions = [
    //     { label: '30min', minutes: 30 },
    //     { label: '1h', minutes: 60 },
    //     { label: '1.5h', minutes: 90 },
    //     { label: '2h', minutes: 120 },
    //     // { label: '2.5h', minutes: 150 },
    //     { label: '3h', minutes: 180 },
    // ]

    // Cleanup timer when screen unmounts
    useEffect(() => {
        return () => {
            if (activeTimerId) clearInterval(activeTimerId);
        };
    }, [activeTimerId]);

    const startWaterReminder = (minutes, amount) => {
        // Clear any existing timer so they don't overlap
        if (activeTimerId) {
            clearInterval(activeTimerId);
        }

        // this is used for poping up a message of drinking water while the app is open 
        // const milliseconds = minutes * 60 * 1000;
        // // To test quickly without waiting 30 mins, temporarily use:
        // // const milliseconds = 10000; // 10 seconds

        // const timer = setInterval(() => {
        //     Alert.alert(
        //         '💧 Time to Hydrate!',
        //         `It has been ${minutes} mins. Drink ${amount} of water!`,
        //         [
        //             { text: 'Snooze', style: 'cancel' },
        //             {
        //                 text: `Drink ${amount}`,
        //                 onPress: () => {
        //                     const numericAmount = parseInt(amount, 10) || 200;
        //                     handleDrinkWater(numericAmount);
        //                 }
        //             },
        //         ]
        //     );
        // }, milliseconds);

        // setActiveTimerId(timer);
    };

    const [selectedHours, setSelectedHours] = useState(0);
    const [selectedMinutes, setSelectedMinutes] = useState(0);
    const [alarms, setAlarms] = useState([]);

    useEffect(() => {
        const loadAlarms = async () => {
            const savedAlarms = await getItem('user_alarms');
            if (savedAlarms) {
                setAlarms(savedAlarms);
            }
        };
        loadAlarms();
    }, []);



    const handleSaveAlarm = async () => {

        const totalMinutes = (selectedHours * 60) + selectedMinutes;

        if (totalMinutes <= 0) {
            Alert.alert('Invalid Interval', 'Please select at least 1 minute.');
            return;
        }

        const existingAlarms = (await getItem('user_alarms')) || [];

        if (existingAlarms.length > 0) {
            Alert.alert(
                'Existing Reminder Found!',
                'You already have an active water reminder. Do you want to update it with these new reminder settings?',
                [
                    {
                        text: 'cancel',
                        style: 'cancel',
                    },
                    {
                        text: 'Update',
                        onPress: () => proceedWithSaving(totalMinutes, existingAlarms, true),
                    }
                ]
            );
        } else {
            proceedWithSaving(totalMinutes, existingAlarms, false)
        }
    };

    const proceedWithSaving = async (totalMinutes, existingAlarms, isUpdate) => {

        const amount = drinkAmount.trim() || '200ml';
        const parsedAmount = parseInt(drinkAmount, 10) || 200;

        const success = await scheduleHydrationReminders(
            selectedHours,
            selectedMinutes,
            wakeHour,
            sleepHour,
            parsedAmount
        );

        if (!success) return;

        // 2. Format a clean label for the UI & Alert (e.g., "1 hr 30 mins" or "45 mins")
        const hourPart = selectedHours > 0 ? `${selectedHours} hr${selectedHours > 1 ? 's' : ''}` : '';
        const minPart = selectedMinutes > 0 ? `${selectedMinutes} min${selectedMinutes > 1 ? 's' : ''}` : '';
        const formattedInterval = [hourPart, minPart].filter(Boolean).join(' ');

        // 4. Create the new interval alarm object
        const intervalMs = totalMinutes * 60 * 1000;

        const alarmData = {
            id: isUpdate ? existingAlarms[0].id : Date.now().toString(),
            intervalMinutes: totalMinutes,
            intervalMs: intervalMs,
            nextTriggerTime: Date.now() + intervalMs, // Exact timestamp when timer hits 00:00
            time: `Every ${formattedInterval}`,
            label: 'Water Reminder',
            amount: amount,
        };

        let updatedAlarms;

        if (isUpdate) {
            updatedAlarms = [alarmData, ...existingAlarms.slice(1)];
        } else {
            updatedAlarms = [alarmData, ...existingAlarms];
        }

        await saveItem('user_alarms', updatedAlarms);
        setAlarms(updatedAlarms);

        // 6. Start the active timer with totalMinutes
        startWaterReminder(totalMinutes, amount);

        // 7. Close modal and confirm
        setModalVisible(false);
        Alert.alert(
            isUpdate ? 'Reminder Updated!' : 'Reminder Active!',
            `We will remind you every ${formattedInterval} to drink ${amount}.`
        );
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <KeyboardAvoidingView style={{ flex: 1 }}>
                <ScrollView
                    contentContainerStyle={{ flexGrow: 1, paddingBottom: 20 }} showVerticalScrollIndicator={false}
                >
                    <View style={styles.mainView}>

                        <View style={styles.header}>
                            <View style={styles.headerGreetings}>
                                <View>
                                    <Image source={avatar} style={styles.avatarImage} />
                                </View>
                                <View>
                                    <Text style={styles.headerTextGreeting}>
                                        Good Morning
                                    </Text>
                                    <Text style={styles.headerTextName}>
                                        Brooklyn Simmons
                                    </Text>
                                </View>
                            </View>
                            <View style={styles.notification}>
                                <Pressable>
                                    <Ionicons name={'notifications'} size={30} style={styles.notificationImage} />
                                </Pressable>
                            </View>
                        </View>

                        <View style={styles.selection}>

                            <View style={styles.searchContainer}>
                                <SearchBar />
                            </View>

                            <View style={styles.calenderContainer}>
                                <Pressable style={styles.calenderImgContainer} >
                                    <Ionicons name={'calendar'} size={30} style={styles.calenderImg} />
                                </Pressable>
                            </View>
                        </View>

                        <View style={styles.weekContainer}>
                            <Text>{headerText}</Text>
                            <View style={styles.weekRow}>
                                {weekDays.map((item) => {
                                    const isSelected = item.fullDate === selectedDate;

                                    return (
                                        <TouchableOpacity
                                            key={item.fullDate}
                                            onPress={() => setSelectedDate(item.fullDate)}
                                            activeOpacity={0.8}
                                            style={[styles.dayPill, isSelected && styles.activePill]}
                                        >
                                            <Text style={[styles.dayName, isSelected && styles.activeDayName]}>
                                                {item.dayName}
                                            </Text>

                                            <View style={styles.numberCircle}>
                                                <Text style={styles.dayNumber}>{item.dayNumber}</Text>
                                            </View>
                                        </TouchableOpacity>
                                    );
                                })}
                            </View>
                            <View style={styles.cards}>
                                <Card logo={'flame'} size={20} image={'ellipsis-vertical'} num={'140'} title={'Kcal'} subNote={'Calories Burn'} />

                                <Card logo={'pulse'} size={20} image={'ellipsis-vertical'} num={'200'} title={'Bpm'} subNote={'Heart Rate'} />

                                <Card logo={'time'} size={20} image={'ellipsis-vertical'} num={'03:00'} title={'min'} subNote={'Workout Time'} />
                            </View>
                        </View>

                        <View style={styles.addWater}>
                            <View style={styles.addWaterTitle}>
                                <View>
                                    <Text numberOfLines={1} style={styles.waterTitle}>
                                        Daily Drink Target
                                    </Text>
                                    <Text style={styles.waterSubTitle}>
                                        {/* {currentWater} ml  */}
                                        {glassCount} {glassCount === 1 ? 'Glass' : 'Glasses'}
                                    </Text>
                                </View>
                                <View style={styles.waterButtons}>
                                    <TouchableOpacity activeOpacity={0.7} onPress={() => confirmDrinkWater(200)} style={styles.waterButtonHandler}>
                                        <Text style={styles.waterButtonText}>
                                            Drink 200 ml
                                        </Text>
                                        <Image source={water} style={styles.waterButtonImage} />
                                    </TouchableOpacity>
                                    <TouchableOpacity activeOpacity={0.7} onPress={() => confirmDrinkWater(200)}>
                                    </TouchableOpacity>
                                </View>
                            </View>
                            <View style={styles.progressContainer}>

                                <View style={styles.circleContainer}>
                                    <Progress.Circle
                                        pointerEvents="none"
                                        style={styles.progressBar}
                                        size={150}
                                        progress={progress}
                                        // endAngle={0.75}
                                        color='#48cae4'
                                        unfilledColor='#ade8f4'
                                        borderWidth={0}
                                        thickness={10}
                                        textStyle={styles.waterText}
                                        strokeCap='round'
                                    // formatText={() => `${currentWater}/${targetWater}`}
                                    />

                                    <View style={styles.circle}>
                                        <Text style={styles.circleText1}>
                                            {currentWater} ml
                                        </Text>
                                        <View
                                            style={{
                                                height: 1,
                                                width: '100%',
                                                backgroundColor: colors.gray[200],
                                                marginVertical: 2,
                                            }}
                                        />

                                        <TouchableOpacity activeOpacity={0.7} onPress = {OpenModal } style={{ flexDirection: 'row', gap: 5, alignItems: 'center', zIndex: 10 }}>
                                            <Text style={styles.circleText2} >
                                                {targetWater} ml
                                            </Text>
                                            <Ionicons name='pencil' size={16} color='#0284C7' />
                                        </TouchableOpacity>
                                    </View>
                                </View>

                            </View>
                        </View>

                        <Modal visible={targetWaterModal} transparent={true} animationType='slide' style={{ zIndex: 20 }}>
                            <View style={styles.modalOverlay}>
                                <View style={styles.modalBox}>
                                    <Text style={styles.modalTitle}>
                                        Set the Target
                                    </Text>

                                    <Text style={styles.inputLabel}>
                                        Target Amount (ml)
                                    </Text>

                                    <TextInput value={tempTarget} keyboardType='numeric' style={styles.input} onChangeText={handleTargetChange} placeholder='e.g. 2500' placeholderTextColor={'gray'} />

                                    {inputError ? (<Text style={styles.errorMessage}>{inputError}</Text>) : null}

                                    <View style={styles.modalButtons}>
                                        <TouchableOpacity activeOpacity={0.7} style={styles.cancelBtn} onPress={() => setTargetWaterModal(false)}>
                                            <Text style={styles.cancelText}>
                                                Cancel
                                            </Text>
                                        </TouchableOpacity>
                                        <TouchableOpacity activeOpacity={0.6} style={styles.saveBtn} onPress={handleSaveTarget}>
                                            <Text style={styles.saveText}>
                                                Save Target
                                            </Text>
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            </View>
                        </Modal>

                        <View style={styles.reminderContainer}>
                            <View>
                                <Text style={styles.columnText}>
                                    Add Reminders Here
                                </Text>
                                <View>
                                    <TouchableOpacity style={styles.addAlarmBtn} onPress={() => remindSetHours(true)}>
                                        <Text style={styles.addAlarmBtnText}>+ Set Water Alarm</Text>
                                    </TouchableOpacity>
                                </View>

                                {/* Popup Modal to Enter Alarm Details */}
                                <Modal visible={modalVisible} transparent={true} animationType="slide">
                                    <KeyboardAvoidingView behavior='padding' style={styles.modalOverlay}>
                                        <View style={styles.modalBox}>
                                            <Text style={styles.modalTitle}>Set New Reminder</Text>

                                            <Text style={styles.inputLabel}>Remind me every:</Text>

                                            <View style={styles.intervalRow}>
                                                <TimeWheelPicker
                                                    hours={selectedHours}
                                                    minutes={selectedMinutes}
                                                    onTimeChange={({ hours, minutes }) => {
                                                        setSelectedHours(hours);
                                                        setSelectedMinutes(minutes);
                                                    }}
                                                />
                                            </View>

                                            <Text style={styles.inputLabel}>Water Amount</Text>
                                            <TextInput
                                                keyboardType='numeric'
                                                style={styles.input}
                                                // value={drinkAmount}
                                                onChangeText={setDrinkAmount}
                                                placeholder="200ml"
                                                placeholderTextColor={'gray'}
                                            />

                                            <View style={styles.modalButtons}>
                                                <TouchableOpacity
                                                    style={styles.cancelBtn}
                                                    onPress={() => setModalVisible(false)}
                                                >
                                                    <Text style={styles.cancelText}>Cancel</Text>
                                                </TouchableOpacity>
                                                <TouchableOpacity style={styles.saveBtn} onPress={handleSaveAlarm}>
                                                    <Text style={styles.saveText}>Start Timer</Text>
                                                </TouchableOpacity>
                                                {/* <TouchableOpacity onPress={stopAllReminders} style={styles.stopButton}>
                                                <Text style={styles.stopButtonText}>Stop Hydration Reminders</Text>
                                            </TouchableOpacity> */}
                                            </View>
                                        </View>
                                    </KeyboardAvoidingView>
                                </Modal>
                            </View>
                        </View>

                        <View style={styles.hoursSelector}>
                            <View>
                                <View style={styles.hours}>
                                    <Text style={styles.columnText}>
                                        Add Wake Hour
                                    </Text>
                                    <Text style={{ fontWeight: '400', fontSize: 14 }}>
                                        Wake Hour: {wakeHour ? `${wakeHour}` : 'Not Set Yet'}
                                    </Text>
                                </View>

                                <View>
                                    <TouchableOpacity style={styles.saveHourBtn} onPress={() => setWakeModalVisible(true)}>
                                        <Text style={styles.hourBtn}>Wake Hour</Text>
                                    </TouchableOpacity>
                                </View>
                                <Modal visible={wakeModalVisible} transparent={true} animationType="slide">
                                    <View style={styles.modalOverlay}>
                                        <View style={styles.modalBox}>
                                            <HoursSelector label={'Select Wake Hour'} initialHour={wakeHour}
                                                onHourChange={(hour) => setWakeHour(hour)}
                                            />
                                            <View style={styles.modalButtons}>
                                                <TouchableOpacity
                                                    style={styles.cancelBtn}
                                                    onPress={() => setWakeModalVisible(false)}
                                                >
                                                    <Text style={styles.cancelText}>Cancel</Text>
                                                </TouchableOpacity>
                                                <TouchableOpacity style={styles.saveBtn} onPress={handleSaveWakeHour}>
                                                    <Text style={styles.saveText}>Set Wake Hour</Text>
                                                </TouchableOpacity>
                                            </View>
                                        </View>
                                    </View>
                                </Modal>
                            </View>
                        </View>

                        <View style={styles.hoursSelector}>
                            <View>
                                <View style={styles.hours}>
                                    <Text style={styles.columnText}>
                                        Add Sleep Hour
                                    </Text>
                                    <Text style={{ fontWeight: '400', fontSize: 14 }}>
                                        Sleep Hour: {sleepHour ? `${sleepHour}` : 'Note Set Yet'}
                                    </Text>
                                </View>

                                <View style={styles.button}>
                                    <TouchableOpacity style={styles.saveHourBtn} onPress={() => setSleepModalVisible(true)}>
                                        <Text style={styles.hourBtn}>Sleep Hour</Text>
                                    </TouchableOpacity>
                                </View>

                                <Modal visible={sleepModalVisible} transparent={true} animationType="slide">
                                    <View style={styles.modalOverlay}>
                                        <View style={styles.modalBox}>
                                            <HoursSelector label={'Select Sleep Hour'} initialHour={sleepHour}
                                                onHourChange={(hour) => setSleepHour(hour)}
                                            />
                                            <View style={styles.modalButtons}>
                                                <TouchableOpacity
                                                    style={styles.cancelBtn}
                                                    onPress={() => setSleepModalVisible(false)}
                                                >
                                                    <Text style={styles.cancelText}>Cancel</Text>
                                                </TouchableOpacity>
                                                <TouchableOpacity style={styles.saveBtn} onPress={handleSaveSleepHour}>
                                                    <Text style={styles.saveText}>Set Sleep Hour</Text>
                                                </TouchableOpacity>
                                            </View>
                                        </View>
                                    </View>
                                </Modal>
                            </View>
                        </View>

                    </View>
                </ScrollView>

                {/* <Footer /> */}

            </KeyboardAvoidingView >
        </SafeAreaView >
    )
}

export default Home

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.gray[100],
    },

    mainView: {
        paddingTop: 20,
        gap: 10,
    },

    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
    },

    headerGreetings: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },

    headerTextGreeting: {
        fontSize: 15,
        color: colors.gray[500],
    },

    headerTextName: {
        fontSize: 18,
        fontWeight: '600',
    },

    avatarImage: {
        width: 50,
        height: 50,
        borderRadius: 30,
    },

    notification: {
        backgroundColor: 'white',
        paddingVertical: 10,
        paddingHorizontal: 10,
        borderRadius: 30,
        // marginHorizontal: 40,
    },

    notificationImage: {
        width: 30,
        height: 30,
    },

    selection: {
        flexDirection: 'row',
        alignItems: 'center',
        // justifyContent: 'center',
        width: '100%',
        paddingHorizontal: 5,
    },

    searchContainer: {
        flex: 1,
    },

    calenderContainer: {
        padding: 10,
    },

    calenderImgContainer: {
        borderRadius: 30,
        padding: 15,
        backgroundColor: 'white',
    },

    calenderImg: {
        width: 20,
        height: 20,
    },

    weekContainer: {
        marginHorizontal: 15,
        // marginTop: 10,
        gap: 15,
        paddingVertical: 20,
        paddingHorizontal: 20,
        backgroundColor: '#90E0EF',
        borderRadius: 20,
    },

    weekRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },

    dayPill: {
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#FFFFFF',
        paddingVertical: 10,
        paddingHorizontal: 6,
        borderRadius: 24,
        width: 44,
        height: 66,
        gap: 2,
    },

    activePill: {
        backgroundColor: '#00B4D8',
    },

    dayName: {
        fontSize: 12,
        fontWeight: '500',
        color: '#555555',
    },

    activeDayName: {
        color: '#FFFFFF',
        fontWeight: '600',
    },

    numberCircle: {
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: '#F8F8F8',
        alignItems: 'center',
        justifyContent: 'center',
    },

    dayNumber: {
        fontSize: 12,
        fontWeight: '700',
        color: '#222222',
    },

    cards: {
        flex: 1,
        flexDirection: 'row',
        gap: 10,
    },

    addWater: {
        flex: 1,
        flexDirection: 'row',
        // justifyContent: 'space-between',
        padding: 20,
        backgroundColor: '#D6F3FA',
        borderRadius: 20,
        marginHorizontal: 15,
        alignItems: 'center',
    },

    addWaterTitle: {
        gap: 50,
        flex: 1,
        // marginRight: 27,
        // paddingRight: 10,
        // justifyContent: 'space-between',
    },

    waterTitle: {
        fontSize: 23,
        fontWeight: '500',
    },

    waterSubTitle: {
        fontSize: 16,
        color: colors.gray[600],
    },

    waterButtons: {
        flexDirection: 'row',
        gap: 10,
        alignItems: 'center',
    },

    waterButtonHandler: {
        flexDirection: 'row',
        backgroundColor: '#ADE8F4',
        borderRadius: 30,
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingRight: 10,
    },

    waterButtonText: {
        borderRadius: 30,
        backgroundColor: '#ADE8F4',
        padding: 10,
        fontSize: 18,
    },

    waterButtonImage: {
        width: 40,
        height: 40,
        borderRadius: 30,
        // paddingRight: 10,
    },

    waterImage: {
        // Make width/height larger than 100 so it pokes out of the border
        width: 30,
        height: 30,
        // Counter-rotate so the image stands straight up
        transform: [{ rotate: '-45deg' }],
    },

    progressContainer: {
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
    },

    additionalProgress: {
        marginTop: 8,
    },

    circleContainer: {
        width: 110,
        height: 110,
        marginRight: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },

    circle: {
        position: 'absolute',
        backgroundColor: 'white',
        borderRadius: 150,
        width: 130,
        height: 130,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 30,
        paddingVertical: 35,
        // marginLeft: 190,
        zIndex: 1,
    },

    circleText1: {
        fontWeight: '700',
        fontSize: 17,
    },

    circleText2: {
        fontSize: 14,
        color: colors.gray[400],
    },

    progressBar: {
        zIndex: 20,
        position: 'absolute',
        // paddingLeft: 190,
    },

    waterText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#005F73',
    },

    addAlarmBtn: {
        backgroundColor: '#0096C7',
        paddingVertical: 14,
        paddingHorizontal: 24,
        borderRadius: 25,
        alignItems: 'center',
        marginVertical: 15,
    },

    addAlarmBtnText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '700',
    },

    hourBtn: {
        color: 'white',
        fontSize: 16,
        fontWeight: '700',
    },

    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
    },

    modalBox: {
        width: '85%',
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 20,
        gap: 12,
    },
    intervalRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginVertical: 10,
    },

    intervalBtn: {
        paddingVertical: 8,
        paddingHorizontal: 14,
        borderRadius: 20,
        backgroundColor: colors.gray[200],
    },

    intervalBtnActive: {
        backgroundColor: '#48cae4',
    },

    intervalBtnText: {
        color: '#333',
        fontWeight: '600',
    },

    intervalBtnTextActive: {
        color: '#fff',
    },

    modalTitle: {
        fontSize: 20,
        fontWeight: '700',
        marginBottom: 5,
    },

    inputLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.gray[500],
    },

    input: {
        borderWidth: 1,
        borderColor: '#CCC',
        borderRadius: 12,
        padding: 12,
        fontSize: 16,
    },

    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: 10,
        marginTop: 10,
    },

    cancelBtn: {
        paddingVertical: 10,
        paddingHorizontal: 16,
    },

    cancelText: {
        color: '#666',
        fontSize: 16,
    },

    saveBtn: {
        backgroundColor: '#0096C7',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 12,
    },

    saveText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '700',
    },

    reminderContainer: {
        marginHorizontal: 15,
        // marginVertical: 10,
        borderRadius: 20,
        backgroundColor: '#caf0f8',
        padding: 20,
    },

    stopButton: {
        paddingVertical: 10,
        paddingHorizontal: 20,
    },

    hoursSelector: {
        // marginTop: 10,
        justifyContent: 'space-between',
        marginHorizontal: 15,
        borderRadius: 20,
        backgroundColor: '#caf0f8',
        padding: 20,
    },

    hours: {
        paddingLeft: 10,
    },

    columnText: {
        // paddingLeft: 10,
        fontWeight: '600',
        fontSize: 16,
    },

    saveHourBtn: {
        backgroundColor: '#0096C7',
        paddingVertical: 14,
        paddingHorizontal: 24,
        borderRadius: 25,
        alignItems: 'center',
        marginVertical: 15,
    },

    errorMessage: {
        color: '#FF3B30',
        fontSize: 12,
        marginTop: 4,
        marginBottom: 8,
    },

})