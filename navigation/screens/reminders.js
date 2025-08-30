// Import statements
import * as React from 'react';
import {View,Text,FlatList,TouchableOpacity,StyleSheet,Alert,TextInput,Modal,Pressable,} from 'react-native';

// The default reminders that will always appear, stored in an array.
export default function RemindersScreen() {
    const [reminders, setReminders] = React.useState([
        { id: '1', text: 'Take morning medication', time: '8:00 AM' },
        { id: '2', text: 'Doctors appointment', time: '11:30 AM' },
        { id: '3', text: 'Call Daughter', time: '5:00 PM' },
    ]);

    // Initialsing some variables, with empty states
    const [modalVisible, setModalVisible] = React.useState(false);
    const [newText, setNewText] = React.useState('');
    const [newTime, setNewTime] = React.useState('');

    // Function that adds data to the array
    const reminder = () => {
        if (!newText.trim() || !newTime.trim()) {
            Alert.alert('Validation', 'Please enter both reminder and time.');
            return;
        }
        const newReminder = {
            id: Date.now().toString(),
            text: newText,
            time: newTime,
        };
        setReminders(prev => [...prev, newReminder]);
        
        // Resetting the variables
        setNewText('');
        setNewTime('');
        setModalVisible(false);
    };

    // The function to delete the reminders
    const removeReminder = (id) => {
        Alert.alert(
            'Delete Reminder',
            'Are you sure you want to delete this reminder?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: () =>
                        setReminders(prev => prev.filter(r => r.id !== id)),
                },
            ]
        );
    };

    const renderItem = ({ item }) => (
        <TouchableOpacity
            onPress={() => Reminder(item.id)}
            style={styles.reminderCard}
        >
            <Text style={styles.reminderText}>{item.text}</Text>
            <Text style={styles.reminderTime}>{item.time}</Text>
        </TouchableOpacity>
    );
    

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Reminders</Text>

            <FlatList
                data={reminders}
                keyExtractor={item => item.id}
                renderItem={renderItem}
                contentContainerStyle={styles.listContent}
            />

            <TouchableOpacity
                style={styles.addButton}
                onPress={() => setModalVisible(true)}
            >
                <Text style={styles.addButtonText}>+ Add Reminder</Text>
            </TouchableOpacity>

            <Modal
                visible={modalVisible}
                transparent
                animationType="slide"
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalHeader}>New Reminder</Text>
                        <TextInput
                            placeholder="Reminder text"
                            style={styles.input}
                            value={newText}
                            onChangeText={setNewText}
                        />
                        <TextInput
                            placeholder="Time (e.g. 8:00 AM)"
                            style={styles.input}
                            value={newTime}
                            onChangeText={setNewTime}
                        />
                        <View style={styles.modalButtons}>
                            <Pressable
                                style={[styles.modalButton, styles.cancelButton]}
                                onPress={() => setModalVisible(false)}
                            >
                                <Text style={styles.modalButtonText}>Cancel</Text>
                            </Pressable>
                            <Pressable
                                style={[styles.modalButton, styles.saveButton]}
                                onPress={reminder}
                            >
                                <Text style={styles.modalButtonText}>Save</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

//Styling 

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 50,
        backgroundColor: '#fff',
        paddingHorizontal: 20,
    },
    header: {
        fontSize: 26,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    listContent: {
        paddingBottom: 100,
    },
    reminderCard: {
        backgroundColor: '#f0f0f0',
        padding: 15,
        marginBottom: 15,
        borderRadius: 10,
    },
    reminderText: {
        fontSize: 18,
        marginBottom: 5,
    },
    reminderTime: {
        fontSize: 14,
        color: '#666',
    },
    addButton: {
        position: 'absolute',
        bottom: 30,
        alignSelf: 'center',
        backgroundColor: '#4CAF50',
        paddingVertical: 12,
        paddingHorizontal: 25,
        borderRadius: 30,
        elevation: 3,
    },
    addButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modalContent: {
        backgroundColor: '#fff',
        marginHorizontal: 30,
        padding: 20,
        borderRadius: 10,
        elevation: 5,
    },
    modalHeader: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 15,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        marginBottom: 10,
        borderRadius: 5,
    },
    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginTop: 10,
    },
    modalButton: {
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 5,
        marginLeft: 10,
    },
    cancelButton: {
        backgroundColor: '#ccc',
    },
    saveButton: {
        backgroundColor: '#4CAF50',
    },
    modalButtonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
});
