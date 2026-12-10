import { StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';

const CountdownTimer = ({ nextTriggerTime, intervalMs, intervalMinutes, style }) => {
    const resolvedIntervalMs = intervalMs || (intervalMinutes * 60 * 1000);
    const [remainingMs, setRemainingMs] = useState(() =>
        nextTriggerTime ? Math.max(0, nextTriggerTime - Date.now()) : resolvedIntervalMs
    );

    useEffect(() => {
        if (!nextTriggerTime || !resolvedIntervalMs) return;

        const interval = setInterval(() => {
            const diff = nextTriggerTime - Date.now();
            if (diff <= 0) {
                // Loop automatically into the next reminder interval
                const elapsed = Date.now() - nextTriggerTime;
                setRemainingMs(resolvedIntervalMs - (elapsed % resolvedIntervalMs));
            } else {
                setRemainingMs(diff);
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [nextTriggerTime, resolvedIntervalMs]);

    const totalSeconds = Math.floor(remainingMs / 1000);
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    const pad = (n) => n.toString().padStart(2, '0');

    const formatted = hrs > 0
        ? `${pad(hrs)}:${pad(mins)}:${pad(secs)}`
        : `${pad(mins)}:${pad(secs)}`;
    // const formatted = hrs > 0
    //     ? `${pad(hrs)}:${pad(mins)}:${pad(secs)} ${hrs? 'hours' : null}`
    //     : `${pad(mins)}:${pad(secs)} ${mins ? 'minutes' : null}`;

    return <Text style={style}>Next in {formatted}</Text>;
};


export default CountdownTimer

const styles = StyleSheet.create({})