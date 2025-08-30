// Import statements
import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, TouchableOpacity, KeyboardAvoidingView, Platform, Linking, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Slider from '@react-native-community/slider';


const HomeScreen = ({ navigation }) => {


  const [name, setName] = useState('');

  // Initalising the patients name, which starts as blank
  const [patientName, setPatientName] = useState('');

  // Initialsing the variable for the mood value, which defaults at 2
  const [moodValue, setMoodValue] = useState(2);

  // Initialising an alert, which is currently inactive (false)
  const [alertShown, isAlertShown] = useState(false);

  // Journal entry state
  const [journalEntry, setJournalEntry] = useState('');

  // Function that ensures the patient name has been set
  useEffect(() => {
    const getName = async () => { // Saves the name, so that the device/software does not forget
      const savedName = await AsyncStorage.getItem('userName');
      if (savedName) {
        setPatientName(savedName);
      }
    };
    getName();
    
    // Load saved journal entry
    const getJournalEntry = async () => {
      const savedEntry = await AsyncStorage.getItem('journalEntry');
      if (savedEntry) {
        setJournalEntry(savedEntry);
      }
    };
    getJournalEntry();
  }, []);

  const nameSave = async () => {
    await AsyncStorage.setItem('userName', name);
    setPatientName(name);
  };
  
  // Save the journal entry to Asyncstorage
  const saveJournalEntry = async () => {
    await AsyncStorage.setItem('journalEntry', journalEntry);
    Alert.alert('Journal Saved', 'Your journal entry has been saved.');
  };

  // Display the emoji for the corresponding mood value
  const emoji = (value) => {
    if (value < 1) return '😢';
    if (value < 2) return '😐';
    if (value < 3) return '🙂';
    if (value < 4) return '😄';
    return '🤩';
  };

  useEffect(() => {
    if (patientName && moodValue < 1 && !alertShown) { //If the patient name is set, the mood value is less than 1, and the alert has not already been shown - then show the alert
      Alert.alert(
        'Mood Check',
        'Your mood has been detected as low, do you need assistance?',
        [
          { text: 'I\'m okay', style: 'cancel', onPress: () => isAlertShown(true) }, // Cancel the alert if "I'm okay" is pressed, and set the alert state to true
          {
            text: 'Yes, please',
            onPress: () => {
              console.log('User needs support'); // Log that user needs support
              isAlertShown(true); // Set the alert state to true
            },
          },
        ]
      );
    }
  }, [moodValue]);

  if (!patientName) { //If the patient name is not set, ask for their name
    return (
      <KeyboardAvoidingView
        style={styles.main}
        behavior={Platform.OS === 'android' ? 'padding' : 'height'}
      >
        <Text style={styles.header}>Welcome!</Text>
        <Text style={styles.label}>Enter your name:</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Your name"
        />
        {/* If the save button is pressed, run the saveName function*/}
        <Button title="Save" onPress={nameSave} color="#4CAF50" /> 
      </KeyboardAvoidingView>
    );
  }

  return (
    <KeyboardAvoidingView 
      style={{flex: 1}}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.container}>
          {/* Greet the patient using their name*/}
          <Text style={styles.header}>Hello, {patientName} 👋</Text> 

          <View style={styles.mood}>
            <Text style={styles.emoji}>{emoji(moodValue)}</Text>

            <Slider
              style={{ width: 300, height: 40 }} // Adding styling to the slider
              // Setting the minimum and maximum values
              minimumValue={0}
              maximumValue={4}
              step={1} // How much the slider increments by
              value={moodValue}
              onValueChange={(val) => setMoodValue(val)}
              minimumTrackTintColor="#4CAF50"
              maximumTrackTintColor="#ccc"
              thumbTintColor="#4CAF50"
            />
            <Text style={styles.label}>How are you feeling?</Text> 
          </View>

          <View style={styles.buttonContainer}>
            {/* The button that will open the ToDoScreen*/}
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('ToDoScreen')}> 
              <Text style={styles.buttonText}>To Do List</Text>
            </TouchableOpacity>

            {/* The button that will open the reminders screen*/}
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Reminders')}>
              <Text style={styles.buttonText}>Reminders</Text>
            </TouchableOpacity>

            {/* The button that will redirect to the NHS dementia care websitea*/}
            <TouchableOpacity
              style={styles.button}
              onPress={() => Linking.openURL('https://www.nhs.uk/conditions/dementia/care-and-support/help-and-support/')}
            >
              <Text style={styles.buttonText}>Get Support</Text>
            </TouchableOpacity>

            {/* Button that will display an emergency call button*/}
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('EmergencyScreen')}>
              <Text style={styles.buttonText}>Emergency</Text>
            </TouchableOpacity>
          </View>
          
          {/* Daily Journal Section */}
          <View style={styles.journalSection}>
            <Text style={styles.journalHeader}>Daily Journal</Text>
            <Text style={styles.journalInstructions}>Write about your day:</Text>
            <TextInput
              style={styles.journalInput}
              value={journalEntry}
              onChangeText={setJournalEntry}
              placeholder="Write here about your day"
              multiline={true}
              numberOfLines={5}
            />
            {/* Upon pressing the save button, the function runs */}
            <TouchableOpacity style={styles.saveButton} onPress={saveJournalEntry}>
              <Text style={styles.buttonText}>Save Journal</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default HomeScreen;

// Styling
const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 30,
    alignItems: 'center',
  },
  main: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    width: '100%',
    marginVertical: 10,
    borderRadius: 8,
  },
  label: {
    fontSize: 16,
    color: '#444',
    marginTop: 10,
  },
  mood: {
    alignItems: 'center',
    marginBottom: 30,
  },
  emoji: {
    fontSize: 60,
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    marginTop: 10,
    width: '100%',
    marginBottom: 20,
  },
  button: {
    width: '45%',
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#4CAF50',
    marginVertical: 10,
    borderRadius: 12,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  journalSection: {
    width: '100%',
    marginTop: 20,
    marginBottom: 50,
  },
  journalHeader: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  journalInstructions: {
    fontSize: 16,
    color: '#444',
    marginBottom: 10,
  },
  journalInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    width: '100%',
    height: 150,
    textAlignVertical: 'top',
    backgroundColor: '#f9f9f9',
  },
  saveButton: {
    backgroundColor: '#4CAF50',
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
    alignItems: 'center',
    width: '100%',
  },
});