import React, { useState } from 'react';
import { View, Text, Pressable, Platform, StyleSheet } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { colors } from '../theme/colors.ts';

const DatePicker = ({ onDateChange }) => {
    // 1. Store the user's chosen date (starts empty so we can show a placeholder)
    const [selectedDate, setSelectedDate] = useState(null);

    // 2. Control whether the calendar popup is visible
    const [showPicker, setShowPicker] = useState(false);

    // 3. Runs when the user picks a date or closes the calendar
    const handleDateSelect = (event, pickedDate) => {
        // Hide the popup on Android after tapping OK or Cancel
        if (Platform.OS === 'android') {
            setShowPicker(false);
        }

        // If the user picked a valid date, save it
        if (event.type === 'set' && pickedDate) {
            setSelectedDate(pickedDate);

            // Send the chosen date back to your registration screen
            if (onDateChange) {
                onDateChange(pickedDate);
            }
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Date of Birth</Text>

            {/* Box that opens the calendar when tapped */}
            <Pressable
                style={styles.inputBox}
                onPress={() => setShowPicker(!showPicker)}
            >
                <Text style={selectedDate ? styles.dateText : styles.placeholderText}>
                    {selectedDate
                        ? selectedDate.toLocaleDateString()
                        : 'Select Date of Birth'}
                </Text>
            </Pressable>

            {/* Calendar popup */}
            {showPicker && (
                <DateTimePicker
                    // Start the wheel at Jan 1, 2000 if nothing is picked yet
                    value={selectedDate || new Date(2000, 0, 1)}
                    mode="date"
                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                    onChange={handleDateSelect}
                    maximumDate={new Date()}
                    minimumDate={new Date(1920, 0, 1)}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        // marginVertical: 10,
        // paddingHorizontal: 10,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 6,
        color: colors.gray[400],
        paddingLeft: 10,
    },
    inputBox: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 30,
        padding: 12,
        backgroundColor: '#f9f9f9',
    },
    dateText: {
        fontSize: 16,
        color: '#000', // Black text once a date is picked
        paddingLeft: 5,
    },
    placeholderText: {
        fontSize: 16,
        color: '#888', // Light gray text before a date is picked
    },
});

export default DatePicker;
