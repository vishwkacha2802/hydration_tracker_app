import { KeyboardAvoidingView, ScrollView, StyleSheet, Text, View, Alert, Image, TouchableOpacity } from 'react-native';
import React, { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../assets/theme/colors.js';
import { saveItem, getItem, removeItem } from '../utlis/storage.js';
// import Alert from 'react-native';

// images
const water = require('../assets/images/water.png');
const kompot = require('../assets/images/kompot.png');
const coffee = require('../assets/images/coffee.png');
const wine = require('../assets/images/wine.png');
const milk = require('../assets/images/milk.png');
const juice = require('../assets/images/juice.png');


// components
import Header from '../components/Header.jsx';
import Buttons from '../components/Buttons.jsx';
import Tracker from '../components/Tracker.jsx';
import Footer from '../components/Footer.jsx';

const Select = () => {
    
    const todayStr = new Date().toDateString();
    const [ waterHistory, setWaterHistory ] = useState({});
    const targetWater = 2210;

    useFocusEffect(
        useCallback(() => {
            const loadWater = async () => {
                const savedData = await getItem('hydration_history');
                if (savedData) {
                    setWaterHistory(savedData);
                }
            };
            loadWater();
        }, [])
    );

    const handleAddDrink = async (mlAmount = 200) => {
        const existingAmount = waterHistory[todayStr] ?? 0;
        const newAmount = existingAmount + mlAmount;

        const updatedHistory = {
            ...waterHistory,
            [todayStr]: newAmount,
        }

        setWaterHistory(updatedHistory);

        await saveItem('hydration_history', updatedHistory);
    }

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
                    onPress: () => {handleAddDrink(amount)},
                    
                }
            ]
        )
    }

    const currentWater = waterHistory[todayStr] ?? 0;

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView style={{ flex: 1 }}>
                <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
                    <View>

                        <Header title={'Select Drink'} />

                        <View style={styles.waterTracking}>

                            <Tracker currentWater={currentWater} targetWater={targetWater} />

                            <View style={styles.waterButtons}>
                                <TouchableOpacity activeOpacity={0.7} onPress={() => confirmDrinkWater(200)} style={ styles.waterButtonsHolder }>
                                    <Text style={styles.waterButtonText}>
                                        Drink 200ml
                                    </Text>
                                    <Image source={water} style={styles.waterButtonImage} />
                                </TouchableOpacity>
                            </View>
                        </View>

                        <View style={ styles.buttonTextHolder }>
                            <Text style={ styles.text }>
                                Drinks to Intake
                            </Text>

                            <View style={styles.buttonContainer}>
                                <Buttons image={water} title={'Water'} text={'200 ML'} onPress={() => confirmDrinkWater(200)} />
                                <Buttons image={kompot} title={'Kompot'} text={'150 ML'} onPress={() => confirmDrinkWater(150)} />
                                <Buttons image={coffee} title={'Coffee'} text={'100 ML'} onPress={() => confirmDrinkWater(100)} />
                            </View>

                            <View style={styles.buttonContainer}>
                                <Buttons image={wine} title={'Wine'} text={'200 ML'} onPress={() => confirmDrinkWater(200)} />
                                <Buttons image={milk} title={'Milk'} text={'200 ML'} onPress={() => confirmDrinkWater(200)} />
                                <Buttons image={juice} title={'Juice'} text={'200 ML'} onPress={() => confirmDrinkWater(200)} />
                            </View>
                        </View>

                    </View>
                </ScrollView>
                
            {/* <Footer /> */}

            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}

export default Select

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#D6F3FA',
    },

    waterTracking: {
        paddingHorizontal: 70,
        paddingVertical: 25,
        gap: 60,
        alignItems: 'center',
    },

    waterButtons: {
        flexDirection: 'row',
        gap: 10,
        alignItems: 'center',
    },

    waterButtonsHolder: {
        flexDirection: 'row',
        backgroundColor: '#ADE8F4',
        borderRadius: 30,
        alignItems: 'center',
        paddingRight: 10,
    },

    waterButtonText: {
        borderRadius: 30,
        padding: 10,
        fontSize: 18,
    },

    waterButtonImage: {
        width: 40,
        height: 40,
        borderRadius: 30,
        padding: 10,
    },

    buttonTextHolder: {
        padding: 20,
        gap: 20,
    },

    text: {
        paddingLeft: 10,
        fontSize: 18,
        fontWeight: '700',
    },

    buttonContainer: {
        flexDirection: 'row',
        // padding: 20,
        justifyContent: 'space-between',
    },
})