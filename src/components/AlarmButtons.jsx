import { StyleSheet, Text, View, Image, Pressable, TouchableOpacity } from 'react-native';
import React from 'react';
import Ionicons from '@react-native-vector-icons/ionicons';
import { TextCursorInput } from 'lucide-react';
import { stopAllReminders } from '../services/HydrationNotification';

const AlarmButtons = ({ id, onDelete, logo = null, title = '', subTitle = '', text = '', image, size, color }) => {

    const handleStopAlarm = async () => {
        await stopAllReminders();
        // Also update any local UI state in Home.jsx if you show an active reminder card
        if ( onDelete ) {
            onDelete(id);
        }
    };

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
                    <Text style={styles.subTitle}>
                        {subTitle}
                    </Text>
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
                    <TouchableOpacity activeOpacity={0.7} onPress={(handleStopAlarm)}>
                        <Ionicons name='close' size={24} color={'red'}/>
                    </TouchableOpacity>
                </View>
            </View>

        </View>
    )
}

export default AlarmButtons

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

    // textContainer: {
    // },

    title: {
        fontSize: 18,
        fontWeight: '400',
    },

    subTitle: {
        fontSize: 16,
    },

    imageTextContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        // gap: 5,
    },

    text: {
        fontSize: 16,
        fontWeight: '500',
    },

    imageContainer: {
        borderRadius: 30,
        // backgroundColor: 'white',
        padding: 5,
    },

    image: {
        // color: '#f59e0b',
        width: 30,
        height: 30,
        borderRadius: 30,
    },

})