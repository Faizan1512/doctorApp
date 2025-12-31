import React, { useEffect, useState } from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { NavigationContainer } from "@react-navigation/native";

import { LoginScreen } from "../screens/LoginScreen";
import { SignupScreen } from "../screens/SignUpScreen";
import GetStartedScreen from "../screens/GetStartedScreen";
import ProfileScreen from "../screens/ProfileScreen";
import CartScreen from "../screens/CartScreen";
import Details from "../screens/DetailsScreen";
import ChatScreen from "../screens/ChatScreen";
import MessageScreen from "../screens/MessagesScreen";
import TabBar from "../components/Tabbar/Tabbar";
import { screenOptions } from "../constants/utils";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useSelector } from "../services/store/store";
import { RootState } from "../services/store/store";
import DoctorDashboardScreen from "../screens/HomeScreen";
import ScheduleScreen from "../screens/ScheduleScreen";
import OnlinePatientScreen from "../screens/OnlineUsers";
const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const HomeTabs = () => (
  <Tab.Navigator screenOptions={screenOptions} tabBar={(props) => <TabBar {...props} />}>
    <Tab.Screen name="Home" component={DoctorDashboardScreen} />
    <Tab.Screen name="Cart" component={CartScreen} />
    <Tab.Screen name="Profile" component={ProfileScreen} />
  </Tab.Navigator>
);

const RootNavigator = () => {
    const doctor = useSelector((state: RootState) => state.doctor); 
    const isLoggedIn = !!doctor?.token; 
  
    console.log("doctor:", doctor);
  console.log("Isoggedin:", isLoggedIn);
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isLoggedIn ? (
          <>
            <Stack.Screen name="HomeScreen" component={HomeTabs} />
            <Stack.Screen name="DetailsScreen" component={Details} />
            <Stack.Screen name="Chat" component={ChatScreen} />
            <Stack.Screen name="Messages" component={MessageScreen} />
            <Stack.Screen name="OnlinePatientScreen" component={OnlinePatientScreen} />
           <Stack.Screen name="DoctorScheduleScreen" component={ScheduleScreen} />

          </>
        ) : (
          <>
            <Stack.Screen name="GetStarted" component={GetStartedScreen} />
            <Stack.Screen name="LoginScreen" component={LoginScreen} />
            <Stack.Screen name="SignupScreen" component={SignupScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
