import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { colors } from '../assets/theme/colors';

const HorizontalRule = () => {
    return (
        <View style={styles.hr} />
    )
}

export default HorizontalRule

const styles = StyleSheet.create({
    hr: {
        borderBottomColor: colors.gray[900],
        // borderBottomWidth: StyleSheet.hairlineWidth, // Or a fixed number like 1
        // marginVertical: 10,
        width: 1,
        height: 1,
    },
})