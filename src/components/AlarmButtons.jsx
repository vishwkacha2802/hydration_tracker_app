import { StyleSheet, Text, View, Image, Pressable, TouchableOpacity, Alert } from 'react-native';
import React from 'react';
import Ionicons from '@react-native-vector-icons/ionicons';
import { stopAllReminders } from '../services/HydrationNotification';
import CountdownTimer from './CountdownTimer'; // Default import (matching Alarm.jsx)
import AsyncStorage from '@react-native-async-storage/async-storage';

const AlarmButtons = ({
    id,
    onDelete,
    logo = null,
    title = '',
    subTitle = '',
    text = '',
    image,
    size,
    color,
    nextTriggerTime,
    intervalMs,
    intervalMinutes,
}) => {

    const handleStopAlarm = async () => {
        await stopAllReminders();

        const checkStorage = await AsyncStorage.getItem('user_alarm');
        console.log('Storage after delete: ', checkStorage, id);
        console.log('ON_DELETE PROP EXISTS?:', !!onDelete, 'ID:', id);

        if (onDelete) {
            onDelete(id);
        }
    };

    const confirmDelete = () => {
        Alert.alert(
            'Confirm Delete!',
            'Do you want to delete this reminder ?',
            [
                {
                    text: 'cancel',
                    style: 'cancel',
                },
                {
                    text: 'confirm',
                    style: 'destructive',
                    onPress: handleStopAlarm,
                }
            ]
        );
    }

    return (
        <View style={styles.container}>

            <View style={styles.logoContainer}>
                <Image source={logo} style={styles.logo} />
            </View>

            <View style={styles.textStyler}>
                <View style={styles.textContainer}>
                    <Text style={styles.title}>
                        {title}
                    </Text>

                    {/* Show live countdown if timer props exist, otherwise fallback to subTitle */}
                    {nextTriggerTime || intervalMinutes ? (
                        <CountdownTimer
                            nextTriggerTime={nextTriggerTime}
                            intervalMs={intervalMs}
                            intervalMinutes={intervalMinutes}
                            style={styles.timerText}
                        />
                    ) : (
                        <Text style={styles.subTitle}>{subTitle}</Text>
                    )}
                </View>

                <View style={styles.imageTextContainer}>
                    <Text style={styles.text}>
                        {text}
                    </Text>
                    <Pressable>
                        <View style={styles.imageContainer}>
                            <Ionicons name={image} size={size} color={color} style={styles.image} />
                        </View>
                    </Pressable>
                    <TouchableOpacity activeOpacity={0.7} onPress={confirmDelete}>
                        <Ionicons name='close' size={24} color={'red'} />
                    </TouchableOpacity>
                </View>
            </View>

        </View>
    );
};

export default AlarmButtons;

const styles = StyleSheet.create({
    container: {
        borderRadius: 20,
        backgroundColor: '#48CAE4',
        flexDirection: 'row',
        gap: 20,
        alignItems: 'center',
        padding: 20,
    },

    logoContainer: {
        borderRadius: 30,
        backgroundColor: 'white',
        padding: 5,
    },

    logo: {
        width: 40,
        height: 40,
        borderRadius: 30,
    },

    textStyler: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },

    title: {
        fontSize: 18,
        fontWeight: '400',
    },

    subTitle: {
        fontSize: 16,
    },

    timerText: {
        fontSize: 15,
        fontWeight: '700',
        color: '#0F172A',
        fontVariant: ['tabular-nums'],
    },

    imageTextContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 5,
    },

    text: {
        fontSize: 16,
        fontWeight: '500',
    },

    imageContainer: {
        borderRadius: 30,
        padding: 5,
    },

    image: {
        width: 30,
        height: 30,
        borderRadius: 30,
    },
});
