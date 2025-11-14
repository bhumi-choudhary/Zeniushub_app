import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

const Header = ({ title }) => {
    return (
        <View style={styles.container}>
            {/* Left Title */}
            <Text style={styles.title}>{title}</Text>

            {/* Right Side Icons */}
            <View style={styles.right}>
                <TouchableOpacity style={styles.iconBtn}>
                    <Ionicons name="notifications-outline" size={26} color="#FF7F00" />
                </TouchableOpacity>

                <TouchableOpacity>
                    <Image
                        source={{ uri: "https://i.pravatar.cc/150?img=3" }}
                        style={styles.profile}
                    />
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default Header;

const styles = StyleSheet.create({
    container: {
        width: "100%",
        paddingHorizontal: 16,
        paddingVertical: 14,
        backgroundColor: "#fff",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        elevation: 5,
        shadowColor: "#000",
    },
    title: {
        fontSize: 22,
        fontWeight: "700",
        color: "#FF7F00",
    },
    right: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },
    iconBtn: {
        padding: 4,
    },
    profile: {
        width: 36,
        height: 36,
        borderRadius: 50,
        borderWidth: 2,
        borderColor: "#FF7F00",
    },
});
