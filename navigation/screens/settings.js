import * as React from 'react';
import { View, Text, Switch, TouchableOpacity, StyleSheet, Alert, Linking } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SettingsScreen = ({ navigation }) => {
    const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);

    const clearStorage = async () => { 
        await AsyncStorage.clear();
        Alert.alert('Success', 'All data has been cleared!');
    };

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Settings</Text>

            <View style={styles.settingItem}>
                <Text style={styles.settingText}>Notifications</Text>
                <Switch
                    value={notificationsEnabled}
                    onValueChange={setNotificationsEnabled}
                />
            </View>

            <TouchableOpacity style={styles.settingItem}>
                <Text style={styles.settingText}>Account</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.settingItem}
            >
                <Text style={styles.settingText}>Privacy & Security</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem}
                onPress={() => Linking.openURL('https://www.nhs.uk/conditions/dementia/care-and-support/help-and-support/')}>
                <Text style={styles.settingText}>Help & Support</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem} onPress={clearStorage}>
                <Text style={[styles.settingText, { color: 'red' }]}>Clear All Data</Text>
            </TouchableOpacity>
        </View>
    );
};

export default SettingsScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 50,
        paddingHorizontal: 20,
        backgroundColor: '#fff',
    },
    header: {
        fontSize: 26,
        fontWeight: 'bold',
        marginBottom: 30,
    },
    settingItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    settingText: {
        fontSize: 18,
    },
});
