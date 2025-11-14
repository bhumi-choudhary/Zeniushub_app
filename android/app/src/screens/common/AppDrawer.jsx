import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import Dashboard from "../Dashboard/Dashboard";
import Profile from "../Profile/Profile";
// import Notices from "../screens/Notices";
// import Assignments from "../screens/Assignments";
import CustomDrawer from './CustomDrawer'

const Drawer = createDrawerNavigator();

const AppDrawer = () => {
    return (
        <Drawer.Navigator
            drawerContent={(props) => <CustomDrawer {...props} />}
            screenOptions={{
                headerShown: false,
                drawerActiveTintColor: "#FF7F00",
                drawerLabelStyle: { fontSize: 16, fontWeight: "600" },
            }}
        >
            <Drawer.Screen name="Dashboard" component={Dashboard} />
            <Drawer.Screen name="Profile" component={Profile} />
            {/* <Drawer.Screen name="Notices" component={Notices} /> */}
            {/* <Drawer.Screen name="Assignments" component={Assignments} /> */}
        </Drawer.Navigator>
    );
};

export default AppDrawer;
