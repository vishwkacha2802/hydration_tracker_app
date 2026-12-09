// import { StyleSheet, Text, View } from 'react-native';
// import React, { useState, useEffect } from 'react';
// import WheelPicker from '@quidone/react-native-wheel-picker';
// import * as RNLocalize from 'react-native-localize';
// import { colors } from '../assets/theme/colors';

// // 1 to 12 hours list (length: 12, not 24)
// const HOURS_DATA = Array.from({ length: 12 }, (_, i) => {
//     // const hourValue = i === 0 ? 12 : i;
//     return {
//         value: i,
//         label: i.toString().padStart(2, '0'),
//         // value: hourValue,
//         // label: `${hourValue.toString().padStart(2, '0')}:00`,
//     };
// });

// const PERIOD_DATA = [
//     { value: 'AM', label: 'AM' },
//     { value: 'PM', label: 'PM' },
// ];

// const HoursSelector = ({ label, initialHour = 8, onHourChange }) => {
//     const parsedInitial = Number(initialHour) || 0;

//     const [selectedHour, setSelectedHour] = useState(
//         parsedInitial % 12 === 0 ? 12 : parsedInitial % 12
//     );
//     // Fixed: 12 and above is PM in 24-hour format
//     const [selectedPeriod, setSelectedPeriod] = useState(
//         parsedInitial >= 12 ? 'PM' : 'AM'
//     );

//     // Convert 12-hour + AM/PM back to 24-hour (0-23)
//     const to24Hour = (h12, period) => {
//         let hour24 = h12 % 12;
//         if (period === 'PM') hour24 += 12;
//         return hour24;
//     };

//     // Sync initial value with parent when component mounts
//     useEffect(() => {
//         if (onHourChange) {
//             onHourChange(to24Hour(selectedHour, selectedPeriod));
//         }
//     }, []);

//     const handleHourChange = ({ item }) => {
//         const newHour = item?.value ?? 12;
//         setSelectedHour(newHour);
//         onHourChange?.(to24Hour(newHour, selectedPeriod));
//     };

//     const handlePeriodChange = ({ item }) => {
//         const newPeriod = item?.value ?? 'AM';
//         setSelectedPeriod(newPeriod);
//         onHourChange?.(to24Hour(selectedHour, newPeriod));
//     };

//     return (
//         <View style={styles.wrapper}>
//             {label && <Text style={styles.label}>{label}</Text>}

//             <View style={styles.pickerContainer}>
//                 <View style={styles.selectionOverlay} pointerEvents="none" />

//                 <WheelPicker
//                     data={HOURS_DATA}
//                     value={selectedHour}
//                     onValueChanged={handleHourChange}
//                     width={60}
//                     itemHeight={40}
//                     overlayItemStyle={styles.transparentOverlay}
//                     itemTextStyle={styles.itemText}
//                 />

//                 <WheelPicker
//                     data={PERIOD_DATA}
//                     value={selectedPeriod}
//                     onValueChanged={handlePeriodChange}
//                     width={60}
//                     itemHeight={40}
//                     overlayItemStyle={styles.transparentOverlay}
//                     itemTextStyle={styles.itemText}
//                 />
//             </View>
//         </View>
//     );
// };

// // export default HoursSelector;


// export default HoursSelector;

// const styles = StyleSheet.create({
//     wrapper: {
//         alignItems: 'center',
//         // marginHorizontal: 12,
//         marginRight: 18,
//     },

//     label: {
//         fontSize: 16,
//         fontWeight: '600',
//         marginBottom: 6,
//         color: colors.gray[500],
//     },

//     pickerContainer: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         justifyContent: 'center',
//         position: 'relative',
//         paddingHorizontal: 16,
//     },

//     selectionOverlay: {
//         position: 'absolute',
//         height: 40, // Matches itemHeight
//         left: 0,
//         right: 0,
//         backgroundColor: '#EAEAEA',
//         borderRadius: 10,
//     },

//     transparentOverlay: {
//         // Hides the individual wheel boxes so the shared pill shows cleanly
//         backgroundColor: 'transparent',
//     },

//     itemText: {
//         fontSize: 20,
//         color: '#000000',
//     },
// });


import { StyleSheet, Text, View } from 'react-native';
import React, { useState, useEffect } from 'react';
import WheelPicker from '@quidone/react-native-wheel-picker';
import * as RNLocalize from 'react-native-localize';
import { colors } from '../assets/theme/colors';

// 24-hour format: 00 to 23
const HOURS_24_DATA = Array.from({ length: 24 }, (_, i) => ({
    value: i,
    label: i.toString().padStart(2, '0'),
    // value: hourValue,
    // label: `${hourValue.toString().padStart(2, '0')}:00`,
}));

// 12-hour format: 01 to 12 (Fixed: starts at 1, ends at 12)
const HOURS_12_DATA = Array.from({ length: 12 }, (_, i) => {
    const hourValue = i === 0 ? 12 : i;
    return {
        value: hourValue,
        label: hourValue.toString().padStart(2, '0'),
    };
});

const PERIOD_DATA = [
    { value: 'AM', label: 'AM' },
    { value: 'PM', label: 'PM' },
];

const HoursSelector = ({ label, initialHour = 8, onHourChange }) => {
    // 1. Check device setting (true = 24-hour, false = 12-hour)
    const is24Hour = RNLocalize.uses24HourClock();

    // Safely parse initialHour (handles 0 properly unlike `|| 0`)
    const parsedInitial = initialHour !== null && initialHour !== undefined ? Number(initialHour) : 8;

    // State holds 0-23 if 24-hour mode, or 1-12 if 12-hour mode
    const [selectedHour, setSelectedHour] = useState(
        is24Hour
            ? parsedInitial
            : parsedInitial % 12 === 0 ? 12 : parsedInitial % 12
    );

    const [selectedPeriod, setSelectedPeriod] = useState(
        parsedInitial >= 12 ? 'PM' : 'AM'
    );

    // Always output 0-23 to the parent component
    const to24Hour = (hour, period) => {
        if (is24Hour) return hour;
        let hour24 = hour % 12;
        if (period === 'PM') hour24 += 12;
        return hour24;
    };

    // Sync initial value with parent on mount
    useEffect(() => {
        onHourChange?.(to24Hour(selectedHour, selectedPeriod));
    }, []);

    const handleHourChange = ({ item }) => {
        const newHour = item?.value ?? (is24Hour ? 0 : 12);
        setSelectedHour(newHour);
        onHourChange?.(to24Hour(newHour, selectedPeriod));
    };

    const handlePeriodChange = ({ item }) => {
        const newPeriod = item?.value ?? 'AM';
        setSelectedPeriod(newPeriod);
        onHourChange?.(to24Hour(selectedHour, newPeriod));
    };

    return (
        <View style={styles.wrapper}>
            {label && <Text style={styles.label}>{label}</Text>}

            <View style={styles.pickerContainer}>
                <View style={styles.selectionOverlay} pointerEvents="none" />

                <WheelPicker
                    data={is24Hour ? HOURS_24_DATA : HOURS_12_DATA}
                    value={selectedHour}
                    onValueChanged={handleHourChange}
                    width={is24Hour ? 80 : 60}
                    itemHeight={40}
                    overlayItemStyle={styles.transparentOverlay}
                    itemTextStyle={styles.itemText}
                />

                {/* Only render the AM/PM wheel if the phone is set to 12-hour format */}
                {!is24Hour && (
                    <WheelPicker
                        data={PERIOD_DATA}
                        value={selectedPeriod}
                        onValueChanged={handlePeriodChange}
                        width={60}
                        itemHeight={40}
                        overlayItemStyle={styles.transparentOverlay}
                        itemTextStyle={styles.itemText}
                    />
                )}
            </View>
        </View>
    );
};

export default HoursSelector;

const styles = StyleSheet.create({
    wrapper: {
        alignItems: 'center',
        marginRight: 18,
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 6,
        color: colors.gray[500],
    },
    pickerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        paddingHorizontal: 16,
    },
    selectionOverlay: {
        position: 'absolute',
        height: 40,
        left: 0,
        right: 0,
        backgroundColor: '#EAEAEA',
        borderRadius: 10,
    },
    transparentOverlay: {
        backgroundColor: 'transparent',
    },
    itemText: {
        fontSize: 20,
        color: '#000000',
    },
});
