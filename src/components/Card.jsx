import React from 'react';
import { StyleSheet, Text, View, Image, Pressable } from 'react-native';
import { colors } from '../assets/theme/colors';
import Ionicons from '@react-native-vector-icons/ionicons';

const Card = ({
    logo,
    size,
    image,
    num = '',
    title = '',
    subNote = '',
    onMenuPress = () => { },
}) => {
    return (
        <View style={styles.container}>
            {/* Top Row: Icon + Three-dot Menu */}
            <View style={styles.headerRow}>
                <View style={styles.logoContainer}>
                    {logo && <Ionicons name={logo} size={size} style={styles.logo} />}
                </View>

                <Pressable onPress={onMenuPress} hitSlop={8} style={styles.menuButton}>
                    {image && <Ionicons name={image} size={16} style={styles.menuIcon} />}
                </Pressable>
            </View>

            {/* Bottom Section: Metric Value + Unit + Label */}
            <View style={styles.textContainer}>
                <View style={styles.valueRow}>
                    <Text style={styles.numText}>{num}</Text>
                    <Text style={styles.unitText}>{title}</Text>
                </View>
                <Text style={styles.subText} numberOfLines={1}>
                    {subNote}
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        borderRadius: 20,
        backgroundColor: '#D6F3FA', // Soft light blue card fill
        padding: 14,
        justifyContent: 'space-between',
        gap: 18,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    logoContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    logo: {
        width: 20,
        height: 20,
        resizeMode: 'contain',
    },
    menuButton: {
        padding: 4,
        justifyContent: 'center',
        alignItems: 'center',
    },
    menuIcon: {
        width: 16,
        height: 16,
        resizeMode: 'contain',
    },
    textContainer: {
        gap: 2,
    },
    valueRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: 4,
    },
    numText: {
        fontSize: 15,
        fontWeight: '700',
        color: '#000000',
    },
    unitText: {
        fontSize: 13,
        fontWeight: '500',
        color: colors?.gray?.[500] || '#6B7280',
    },
    subText: {
        fontSize: 12,
        color: colors?.gray?.[500] || '#6B7280',
    },
});

export default Card;
