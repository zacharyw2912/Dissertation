// Import statements
import * as React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';

export default function ContactsScreen({ navigation }) {
    // An array that stores the contact information
    const contacts = [
        { id: '1', name: 'Zachary' },
        { id: '2', name: 'Clare' },
        { id: '3', name: 'Sian' },
    ];

    // A function that dictates how the array should be display
    const renderItem = ({ item }) => (
        <View style={styles.contactCard}>
            <Text style={styles.contactName}>{item.name}</Text>
            <TouchableOpacity style={styles.callButton}>
                <Text style={styles.callButtonText}>Call</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.container}>
            <Text
                onPress={() => navigation.navigate('Home')}
                style={styles.headerText}
            >
                Contacts
            </Text>
            <FlatList
                data={contacts}
                keyExtractor={item => item.id}
                renderItem={renderItem}
                style={styles.contactList}
            />
        </View>
    );
}

//Styling
const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 50,
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    headerText: {
        fontSize: 26,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    contactList: {
        width: '100%',
        paddingHorizontal: 20,
    },
    contactCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
        marginVertical: 8,
        backgroundColor: '#f0f0f0',
        borderRadius: 10,
    },
    contactName: {
        fontSize: 18,
    },
    callButton: {
        backgroundColor: '#4CAF50',
        paddingVertical: 8,
        paddingHorizontal: 20,
        borderRadius: 5,
    },
    callButtonText: {
        color: '#fff',
        fontSize: 16,
    },
});
