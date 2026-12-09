/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View, Text, TouchableOpacity } from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from '@react-native-vector-icons/ionicons';
import HydrationNotification from './src/services/HydrationNotification';

// screens
import Home from './src/screens/Home';
import Select from './src/screens/Select';
import Alarm from './src/screens/Alarm';
import Statistics from './src/screens/Statistics';
import Settings from './src/screens/Settings';

// const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const CustomCenterButton = ({ onPress }) => {
  return (
    <TouchableOpacity style={styles.diamondContainer} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.diamondButton}>
        <View style={styles.iconUnrotate}>
          <Ionicons name={'water'} size={38} color={'white'} />
        </View>
      </View>
    </TouchableOpacity>
  );
}

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    // <SafeAreaProvider>
    //   <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
    //   <AppContent />
    //   <Home />
    //   <Select />
    //   <Alarm />
    //   <HydrationNotification />
    // </SafeAreaProvider>

    // // this is a normal navigation from screen 1 to screen to 
    // <NavigationContainer>
    //   <Stack.Navigator initialRouteName='Home'>
    //     <Stack.Screen
    //       name='Home'
    //       component={Home}
    //       options={{ headerShown: false }}
    //     />
    //     <Stack.Screen
    //       name='Select'
    //       component={Select}
    //       options={{ headerShown: false }}
    //     />
    //     <Stack.Screen
    //       name='Alarm'
    //       component={Alarm}
    //       options={{ headerShown: false }}
    //     />
    //   </Stack.Navigator>
    // </NavigationContainer>

    // this is the tab navigation for navigating through the tabs in bottom/top
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      {/* <HydrationNotification /> */}
      <NavigationContainer>
        <Tab.Navigator screenOptions={({ route }) => ({
          // tabBarShowLabel: false, // this is to hide the label below the icon
          headerShown: false,
          tabBarIcon: ({ focused, color, size }) => {
            const icon = {
              Home: focused ? 'home' : 'home-outline',
              Alarm: focused ? 'alarm' : 'alarm-outline',
              Select: focused ? 'water' : 'water-outline',
              Statistics: focused ? 'pie-chart' : 'pie-chart-outline',
              Settings: focused ? 'settings' : 'settings-outline',
            }

            return (
              <View style={styles.container}>
                <Ionicons name={icon[route.name]} size={size} color={color} />
              </View>
            );
          },

          tabBarActiveTintColor: '#0077B6',
          tabBarInactiveTintColor: '#7a7a7a',
          tabBarStyle: styles.footerBar,
        })} backBehavio="history">

          <Tab.Screen name="Home" component={Home} />
          <Tab.Screen name="Alarm" component={Alarm} />
          <Tab.Screen name="Select" component={Select} options={{
            tabBarLabel: () => null, // Hide label for center button
            tabBarButton: (props) => <CustomCenterButton {...props} />,
          }} />
          <Tab.Screen name='Statistics' component={Statistics} />
          <Tab.Screen name='Settings' component={Settings} />

        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

// function AppContent() {
//   const safeAreaInsets = useSafeAreaInsets();

//   return (
//     <View style={styles.container}>
//       <NewAppScreen
//         templateFileName="App.tsx"
//         safeAreaInsets={safeAreaInsets}
//       />
//     </View>
//   );
// }

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // alignItems: 'center',
    // justifyContent: 'space-between',
    // gap: 4,
  },

  footerBar: {
    height: '8%',
    // paddingBottom: 8,
    paddingTop: 8,
  },

  iconContainer: {
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderRadius: 20
  },

  activeTabBackground: {
    backgroundColor: '#0077B6',
  }, // Pill highlight when active

  diamondContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: -40,
  },

  diamondButton: {
    borderRadius: 15,
    backgroundColor: '#0096C7',
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    transform: [{ rotate: '45deg' }],
    // resizeMode: 'contain',
  },

  iconUnrotate: {
    transform: [{ rotate: '-45deg' }], // Keeps the droplet icon upright
  },
});

export default App;
