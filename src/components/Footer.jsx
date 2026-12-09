import { StyleSheet, Text, View, Pressable, TouchableOpacity, ActionSheetIOS } from 'react-native';
import React, { useState } from 'react';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useNavigation } from '@react-navigation/native';
import { useNavigationavigation } from '@react-navigation/native';

const ACTIVE_COLOR = '#0077B6';
const INACTIVE_COLOR = '#7A7A7A';

const Footer = () => {

    const navigation = useNavigation();
    const [ activeTab, setActiveTab ] = useState('Home');
    const [ footerColor, setFooterColor ] = useState('gray');

    const handlePress = (screenName, newColor) => {
        setActiveTab(screenName);
        // setFooterColor(newColor)
        navigation.navigate(screenName);
    }
    return (
        <View style={styles.footer}>
            <View style={styles.footerButtons}>

                <Pressable style={styles.buttons} onPress={() => handlePress('Home', '#0077B6')
                    // setActiveTab('Home')
                }>
                    <Ionicons name={activeTab === 'Home' ? 'home' : 'home-outline'} size={30} color={activeTab === 'Home' ? ACTIVE_COLOR : INACTIVE_COLOR} />

                    <Text style={{ color: activeTab === 'Home' ? ACTIVE_COLOR : INACTIVE_COLOR }}>
                        Home
                    </Text>
                </Pressable>

                <Pressable style={styles.buttons} onPress={() => handlePress('Alarm', '#0077B6')
                    // setActiveTab('Alarm')
                }>
                    <Ionicons name={activeTab === 'Alarm' ? 'alarm' : 'alarm-outline' } size={30} color={activeTab === 'Alarm' ? ACTIVE_COLOR : INACTIVE_COLOR} />

                    <Text style={{ color: activeTab === 'Alarm' ? ACTIVE_COLOR : INACTIVE_COLOR }}>
                        Alarm
                    </Text>
                </Pressable>

                <View style={styles.diamondContainer}>
                    <TouchableOpacity style={styles.diamondButton} activeOpacity={0.8}
                    onPress={() => navigation.navigate('Select')}
                    >
                        <Ionicons name={'water'} size={30} color={'white'} style={{ transform: [{ rotate: '-45deg' }] }} />
                    </TouchableOpacity>
                </View>

                <Pressable style={styles.buttons} onPress={() => setActiveTab('Statistics')}>
                    <Ionicons name={activeTab === 'Statistics' ?'pie-chart' : 'pie-chart-outline' } size={30} color={activeTab === 'Statistics' ? ACTIVE_COLOR : INACTIVE_COLOR} />

                    <Text style={{ color: activeTab === 'Statistics' ? ACTIVE_COLOR : INACTIVE_COLOR }}>
                        Statistics
                    </Text>
                </Pressable>

                <Pressable style={styles.buttons} onPress={() => setActiveTab('Settings')}>
                    <Ionicons name={activeTab === 'Settings' ? 'settings' : 'settings-outline' } size={30} color={activeTab === 'Settings' ? ACTIVE_COLOR : INACTIVE_COLOR} />

                    <Text style={{ color: activeTab === 'Settings' ? ACTIVE_COLOR : INACTIVE_COLOR }}>
                        Settings
                    </Text>
                </Pressable>
            </View>

        </View>
    )
}

export default Footer

const styles = StyleSheet.create({

    footer: {
        backgroundColor: 'white',
        paddingHorizontal: 20,
        paddingVertical: 20,
        borderRadius: 20,
    },

    footerButtons: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },

    buttons: {
        flex : 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
    },

    diamondContainer: {
        width: 90,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: -85,
    },

    diamondButton: {
        borderRadius: 15,
        backgroundColor: '#0096C7',
        width: 60,
        height: 60,
        justifyContent: 'center',
        alignItems: 'center',
        transform: [{ rotate: '45deg' }],
        // resizeMode: 'contain',
    },
})