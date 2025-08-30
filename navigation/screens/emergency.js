//Import statements
import * as React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';

// A function that displays the emergency call button
export default function EmergencyScreen() {
    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.emergencyButton} onPress={() =>  {
                Alert,alert(
                    'NOTE',
                    'On a real mobile device, this button would dial 999',
                    [
                        {}
                    ]
                )
            }}>
                <Text style={styles.buttonText}>Emergency Call</Text>
            </TouchableOpacity>
        </View>
    );
}

// Styling
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
    },
    emergencyButton: {
        backgroundColor: 'red',
        paddingVertical: 20,
        paddingHorizontal: 40,
        borderRadius: 10,
        elevation: 5,
    },
    buttonText: {
        color: '#fff',
        fontSize: 22,
        fontWeight: 'bold',
    },
});