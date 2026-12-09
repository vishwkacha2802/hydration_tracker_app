import { StyleSheet, Text, ToastAndroid, TouchableOpacity, View } from 'react-native';
import React from 'react';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useNavigation } from '@react-navigation/native';

const Header = ({title=''}) => {
    const navigation = useNavigation();
    const handleBack = () => {

        if (navigation.canGoBack()) {
            navigation.goBack();
        } else {
            navigation.navigate('Home');
        }
    }

    return (
        <View style={styles.header} >
            <TouchableOpacity style={ styles.backContainer } onPress={ handleBack }>
                <Ionicons name={'chevron-back'} size={24} style={styles.chevronBack} />
            </TouchableOpacity>

            <View>
                <Text style={ styles.pageText }>
                    {title}
                </Text>
            </View>

            <View>
                <Ionicons name={'notifications'} size={24} style={styles.notification} />
            </View>
        </View >
    )
}

export default Header

const styles = StyleSheet.create({


    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 10,
    },

    backContainer: {
        alignItems: 'center',
    },

    chevronBack: {
        borderRadius: 30,
        backgroundColor: 'white',
        padding: 10,
        alignItems: 'center',
    },

    pageText: {
        fontWeight: '600',
        fontSize: 18,
    },

    notification: {
        borderRadius: 30,
        backgroundColor: 'white',
        padding: 10,
        alignItems: 'center',
    },
})