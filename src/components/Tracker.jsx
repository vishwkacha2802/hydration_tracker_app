import { StyleSheet, Text, View, Image } from 'react-native';
import React, { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import * as Progress from 'react-native-progress';
import { getItem } from '../utlis/storage.js';

// images 
// const waterDroplet = require('../assets/images/waterDroplet.png');
// const heart = require('../assets/images/heart.png');

const Tracker = ({ currentWater, targetWater }) => {

    // const currentWaterTracker = currentWater;
    // const targetWaterTracker = targetWater;
    const [targetedWater, setTargetedWater] = useState(targetWater);
    // const progress = Math.min(currentWater / targetWater, 1);
    const progress = targetWater > 0 ? Math.min(currentWater / targetedWater, 1) : 0;
    const extraWater = currentWater > targetedWater ? currentWater - targetedWater: 0;

    const size = 200;
    const thickness = 7;
    // const dotSize = 18; // Size of the tip circle

    // // 2. Calculate the (x, y) position of the progress tip
    // const radius = (size - thickness) / 2;
    // const angle = progress * 2 * Math.PI - Math.PI / 2; // Starts at 12 o'clock (-90 deg)
    // const dotX = size / 2 + radius * Math.cos(angle) - dotSize / 2;
    // const dotY = size / 2 + radius * Math.sin(angle) - dotSize / 2;

    useFocusEffect(
        useCallback(() => {
            const fetchTarget = async () => {
                const savedTarget = await getItem('daily_water_target');
                if (savedTarget) {
                    setTargetedWater(String(savedTarget));
                }
            };
            fetchTarget();
        }, []),
    );

    return (
        <View style={styles.progress}>
            {/* <Image source={heart} style={ styles.image } /> */}
            <Progress.Circle
                style={styles.progressBar}
                size={size}
                progress={progress}
                endAngle={0.75}
                // color="#00A8E8"
                color='#48CAE4'
                // color='#00B4D8'
                unfilledColor="#ADE8F4"
                borderWidth={0}
                thickness={thickness}
                textStyle={styles.waterText}
                strokeCap='round'
            // formatText={() => `${currentWater}/${targetWater}ml`}
            />
            {/* <View style={[
                styles.tipDot, 
                {
                    width: dotSize,
                    height: dotSize,
                    borderRadius: radius,
                    left: dotX,
                    top: dotY,
                }
            ]}/> */}

            <View style={styles.waterCircle}>
                <Text style={styles.waterText}>
                    {/* 800/2210ml */}
                    {currentWater} / {targetedWater}
                </Text>
            </View>

            <View style={ styles.additionWaterTracker }>
                {extraWater > 0 && (
                    <Text >
                        +{extraWater} ml extra water.
                    </Text>
                )}
            </View>

            {/* <Image source={waterDroplet} style={ styles.image } /> */}
        </View>
    )
}

export default Tracker

const styles = StyleSheet.create({
    waterCircle: {
        width: 145,
        height: 145,
        borderRadius: 72.5,
        backgroundColor: "#ADE8F4",
        alignItems: 'center',
        justifyContent: 'center',
        position: 'absolute',
    },

    tipDot: {
        position: 'absolute',
        backgroundColor: '#48CAE4', // Darker blue so it stands out on the ring
        // backgroundColor: '#ADE8F4',
        // borderWidth: 3,
        // borderColor: '#FFFFFF',
        zIndex: 30, // Higher than progressBar so it sits on top
        elevation: 4, // Shadow on Android
    },

    progress: {
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
    },

    progressBar: {
        zIndex: 20,
    },

    // waterText: {
    //     fontSize: 18,
    //     textAlign: 'end',
    // },

    waterText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#005F73',
    },

    image: {
        width: 20,
        height: 20,
    },

    additionWaterTracker: {
        position: 'absolute', 
        marginTop: 250,
    },
})