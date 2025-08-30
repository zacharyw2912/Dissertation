import * as React from 'react'; 
import { NavigationContainer } from '@react-navigation/native'; 
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'; 
import { createStackNavigator } from '@react-navigation/stack';
import Ionicons from 'react-native-vector-icons/Ionicons';  

// The screens that will be used for navigation
import HomeScreen from './screens/home'; 
import ContactsScreen from './screens/contacts'; 
import SettingsScreen from './screens/settings'; 
import EmergencyScreen from './screens/emergency'; 
import ToDoScreen from './screens/toDo'; 
import rScreen from './screens/reminders'; 

// Storing the screens in variables
const homeName = "Home"; 
const contactsName = "Contacts"; 
const settingsName = "Settings"; 
const emergencyName = "Emergency";

// Creating both navigators that will be used for navigation
const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// A stack, that allows for swapping between the different screens
function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false
      }}
    >
      <Stack.Screen name="HomeScreen" component={HomeScreen} />
      <Stack.Screen name="ToDoScreen" component={ToDoScreen} />
      <Stack.Screen name="Reminders" component={rScreen} />
      <Stack.Screen name="EmergencyScreen" component={EmergencyScreen} />
    </Stack.Navigator>
  );
}

function SettingsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SettingsScreen" component={SettingsScreen} />
    </Stack.Navigator>
  );
}


//Function that allows the nav bar at the bottom of the screen to function
function MainContainer() { 
  return (
    <NavigationContainer> 
      <Tab.Navigator 
        initialRouteName={homeName} // What screen will be the first to be shown
        screenOptions={({ route }) => ({ 
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            let rn = route.name;
            
            // If else statements that highlights the icon based on if the screen is open or not
            if (rn === homeName) {
              iconName = focused ? 'home' : 'home-outline';
            } else if (rn === contactsName) {
              iconName = focused ? 'person' : 'person-outline';
            } else if (rn === settingsName) {
              iconName = focused ? 'settings' : 'settings-outline';
            } else if (rn === emergencyName) {
              iconName = focused ? 'alert-circle' : 'alert-circle-outline';
            }
            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
        
      >
        <Tab.Screen name={homeName} component={HomeStack} />
        <Tab.Screen name={contactsName} component={ContactsScreen} />
        <Tab.Screen name={settingsName} component={SettingsStack} />
        <Tab.Screen name={emergencyName} component={EmergencyScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  ); 
}

export default MainContainer;