import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { DrawerContentScrollView, DrawerItemList } from "@react-navigation/drawer";
import Ionicons from "react-native-vector-icons/Ionicons";

const CustomDrawer = (props) => {
    return (
        <View style={{ flex: 1 }}>
            <DrawerContentScrollView {...props} contentContainerStyle={{ backgroundColor: "#FF7F00" }}>

                {/* Header Profile Section */}
                <View style={styles.headerArea}>
                    <Image
                        source={{ uri: "https://i.pravatar.cc/150?img=5" }}
                        style={styles.profile}
                    />
                    <Text style={styles.name}>Bhumi Choudhary</Text>
                    <Text style={styles.email}>student@example.com</Text>
                </View>

                <View style={{ flex: 1, backgroundColor: "#fff", paddingTop: 10 }}>
                    <DrawerItemList {...props} />
                </View>

            </DrawerContentScrollView>

            {/* Logout Button */}
            <View style={styles.logoutBox}>
                <TouchableOpacity style={styles.logoutBtn}>
                    <Ionicons name="log-out-outline" size={22} color="#FF7F00" />
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>
            </View>

        </View>
    );
};

export default CustomDrawer;

const styles = StyleSheet.create({
    headerArea: {
        padding: 20,
        paddingTop: 40,
    },
    profile: {
        width: 70,
        height: 70,
        borderRadius: 50,
        borderWidth: 2,
        borderColor: "#fff",
    },
    name: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "700",
        marginTop: 10,
    },
    email: {
        color: "#fff",
        fontSize: 13,
        marginTop: 2,
    },
    logoutBox: {
        padding: 20,
        borderTopWidth: 1,
        borderColor: "#ddd",
    },
    logoutBtn: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    logoutText: {
        fontSize: 16,
        color: "#FF7F00",
        fontWeight: "700",
    },
});
