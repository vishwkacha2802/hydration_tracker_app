import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import WheelPicker from '@quidone/react-native-wheel-picker';

// Generate arrays for 00-23 hours and 00-59 minutes
const hoursData = Array.from({ length: 12 }, (_, i) => ({
    value: i,
    label: i.toString().padStart(2, '0'),
}));

const minutesData = Array.from({ length: 60 }, (_, i) => ({
    value: i,
    label: i.toString().padStart(2, '0'),
}));

const TimeWheelPicker = ({ hours = 1, minutes = 0, onTimeChange }) => {
    const [hour, setHour] = useState(hours);
    const [minute, setMinute] = useState(minutes);

    const hourChange = ({item}) => {
        setHour(item.value);
        if ( onTimeChange ) {
            onTimeChange({ hours: item.value, minutes: minute });
        }
    }

    const minuteChange = ({item}) => {
        setMinute(item.value);
        if ( onTimeChange ) {
            onTimeChange({ hours: hour, minutes: item.value });
        }
    }

    const formateSelectedTime = (h,m) => {
        const parts = [];

        if ( h > 0 ) {
            parts.push(`${h} ${h === 1 ? 'hour' : 'hours'}`);
        }

        if ( m > 0 ) {
            parts.push(`${m} ${m === 1 ? 'minute' : 'minutes'}`);
        }

        if ( parts.length === 0) {
            return '0 minutes';
        }

        return parts.join (' and ');
    }

    return (
        <View style={styles.container}>
            <Text style={styles.selectedText}>
                Selected Time: {formateSelectedTime(hour, minute ?? 0)}
                {/* {hour.toString().padStart(2, '0')}:
                {(minute ?? 0).toString().padStart(2, '0')} */}
            </Text>

            <View style={styles.wheelRow}>
                {/* Hours Wheel */}
                <WheelPicker
                    data={hoursData}
                    value={hour}
                    onValueChanged={hourChange}
                    width={80}
                    itemHeight={45}
                />

                <Text style={styles.separator}>:</Text>

                {/* Minutes Wheel */}
                <WheelPicker
                    data={minutesData}
                    value={minute}
                    onValueChanged={minuteChange}
                    width={80}
                    itemHeight={45}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },

    selectedText: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 20,
    },

    wheelRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    separator: {
        fontSize: 24,
        fontWeight: 'bold',
        marginHorizontal: 10,
    },
});

export default TimeWheelPicker