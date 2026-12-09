import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Statistics = () => {
    return (
        <View style={ styles.conatiner }>
            <Text>Statistics</Text>
        </View>
    )
}

export default Statistics

const styles = StyleSheet.create({
    conatiner: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    }
})