import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { colors } from '../assets/theme/colors';

const Buttons = ({ image = null, title='', text = '', onPress }) => {
    return (
        <View style={styles.buttons}>
            <TouchableOpacity activeOpacity={0.7} style={ styles.touchable } onPress={onPress}>
                <Image source={image} style={styles.buttonImage} />
                <Text style={ styles.buttonTitle }>{title}</Text>
                <Text style={ styles.buttonText }>{text}</Text>
            </TouchableOpacity>
        </View>
    )
}

export default Buttons

const styles = StyleSheet.create({
    buttons: {
        paddingVertical: 10,
        paddingHorizontal: 5,
        borderRadius: 20,
        backgroundColor: 'white',
        width: '32%',
        height: '110%',
    },
    
    touchable: {
        alignItems: 'center',
    },

    buttonImage: {
        width: 60,
        height: 60,
    },

    buttonTitle: {
        fontWeight: '700',
        fontSize: 16,
    },

    buttonText: {
        color: colors.gray[500],
        fontSize: 12,
    },
})