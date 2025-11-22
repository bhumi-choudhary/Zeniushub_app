import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "react-native-vector-icons/Ionicons";

import Dashboard from "../Dashboard/Dashboard";
import Profile from "../Profile/Profile";
// import Notices from "../screens/Notices";
// import Assignments from "../screens/Assignments";

const Tab = createBottomTabNavigator();

const BottomTabs = () => {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarActiveTintColor: "#FF7F00",
                tabBarInactiveTintColor: "#999",
                tabBarStyle: {
                    height: 60,
                    paddingBottom: 8,
                    paddingTop: 8,
                    backgroundColor: "#fff",
                    elevation: 5,
                },

                tabBarIcon: ({ color, size }) => {
                    let iconName;

                    if (route.name === "Dashboard") iconName = "home-outline";
                    // else if (route.name === "Notices") iconName = "notifications-outline";
                    // else if (route.name === "Assignments") iconName = "document-text-outline";
                    else if (route.name === "Profile") iconName = "person-outline";

                    return <Ionicons name={iconName} size={24} color={color} />;
                }
            })}
        >
            <Tab.Screen name="Dashboard" component={Dashboard} />
            {/* <Tab.Screen name="Notices" component={Notices} /> */}
            {/* <Tab.Screen name="Assignments" component={Assignments} /> */}
            <Tab.Screen name="Profile" component={Profile} />
        </Tab.Navigator>
    );
};

export default BottomTabs;
