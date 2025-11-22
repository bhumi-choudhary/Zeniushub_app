import { StyleSheet, Text, View, TouchableOpacity, Image, ScrollView, Dimensions } from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get("window");

const Liveclass = () => {
    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

            {/* Header */}
            <LinearGradient
                colors={['#FF8A00', '#FF6A00']}
                style={styles.header}
            >
                <Text style={styles.headerTitle}>Live Classes</Text>
                <Text style={styles.headerSub}>
                    Join your real-time interactive learning
                </Text>
            </LinearGradient>

            {/* Current Live Class Card */}
            <View style={styles.liveCard}>
                <View style={styles.liveBadge}>
                    <Text style={styles.liveBadgeText}>LIVE</Text>
                </View>

                <Image
                    source={{ uri: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png" }}
                    style={styles.teacherImg}
                />

                <View style={styles.details}>
                    <Text style={styles.classTitle}>Physics — Motion Chapter</Text>
                    <Text style={styles.teacherName}>By Rahul Sharma</Text>
                    <Text style={styles.time}>40 mins remaining</Text>

                    <TouchableOpacity style={styles.joinBtn}>
                        <Text style={styles.joinText}>Join Now</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Upcoming */}
            <Text style={styles.upcomingTitle}>Upcoming Classes</Text>

            {[1, 2, 3].map((item, i) => (
                <View key={i} style={styles.upCard}>
                    <View style={styles.leftRow}>
                        <Image
                            source={{ uri: "https://cdn-icons-png.flaticon.com/512/163/163801.png" }}
                            style={styles.smallImg}
                        />

                        <View>
                            <Text style={styles.upClassTitle}>Chemistry — Organic Basics</Text>
                            <Text style={styles.upTime}>Starts at 2:00 PM</Text>
                        </View>
                    </View>

                    <TouchableOpacity style={styles.reminderBtn}>
                        <Text style={styles.reminderText}>Set Reminder</Text>
                    </TouchableOpacity>
                </View>
            ))}

            {/* Missed Classes */}
            <Text style={styles.missedTitle}>Missed Classes</Text>

            {[1, 2].map((item, i) => (
                <View key={i} style={styles.missedCard}>

                    <View style={styles.missedLeft}>

                        <View style={styles.missedBadge}>
                            <Text style={styles.missedBadgeText}>MISSED</Text>
                        </View>

                        <Image
                            source={{ uri: "https://cdn-icons-png.flaticon.com/512/3800/3800024.png" }}
                            style={styles.missedImg}
                        />

                        <View>
                            <Text style={styles.missedClassTitle}>Biology — Cell Structure</Text>
                            <Text style={styles.missedTime}>Was at 9:00 AM</Text>
                        </View>
                    </View>

                    <TouchableOpacity style={styles.recordBtn}>
                        <Text style={styles.recordBtnText}>Watch Recording</Text>
                    </TouchableOpacity>

                </View>
            ))}

        </ScrollView>
    );
};

export default Liveclass;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F7F7F7",
    },

    header: {
        paddingVertical: 45,
        paddingHorizontal: 20,
        borderBottomLeftRadius: 25,
        borderBottomRightRadius: 25,
        elevation: 5,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: "700",
        color: "#fff",
    },
    headerSub: {
        fontSize: 14,
        marginTop: 5,
        color: "#fff",
        opacity: 0.9,
    },

    liveCard: {
        backgroundColor: "#fff",
        margin: 15,
        padding: 15,
        borderRadius: 20,
        elevation: 6,
        shadowColor: "#00000022",
        flexDirection: "row",
        alignItems: "center",
        width: width * 0.92,
        alignSelf: "center",
        position: "relative"
    },

    liveBadge: {
        position: "absolute",
        top: 10,
        right: 10,
        backgroundColor: "red",
        paddingVertical: 3,
        paddingHorizontal: 10,
        borderRadius: 8
    },
    liveBadgeText: {
        color: "#fff",
        fontSize: 12,
        fontWeight: "700"
    },

    teacherImg: {
        width: 75,
        height: 75,
        borderRadius: 50,
        marginRight: 15,
    },

    details: {
        flex: 1,
    },

    classTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#222",
    },
    teacherName: {
        fontSize: 14,
        color: "#777",
        marginTop: 4,
    },
    time: {
        marginTop: 5,
        color: "#FF6A00",
        fontWeight: "600",
        fontSize: 13
    },

    joinBtn: {
        backgroundColor: "#FF7F00",
        paddingVertical: 12,
        borderRadius: 12,
        marginTop: 12,
        alignItems: "center",
        width: "70%",
    },
    joinText: {
        color: "#fff",
        fontWeight: "700",
        fontSize: 16,
    },

    upcomingTitle: {
        fontSize: 22,
        fontWeight: "700",
        marginLeft: 18,
        marginTop: 10,
        color: "#333",
    },

    upCard: {
        backgroundColor: "#fff",
        padding: 15,
        marginHorizontal: 15,
        marginTop: 12,
        borderRadius: 15,
        elevation: 3,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        shadowColor: "#00000020",
        width: width * 0.92,
        alignSelf: "center"
    },

    smallImg: {
        width: 50,
        height: 50,
        marginRight: 12,
    },

    leftRow: {
        flexDirection: "row",
        alignItems: "center"
    },

    upClassTitle: {
        fontSize: 16,
        fontWeight: "600",
        color: "#444",
    },
    upTime: {
        fontSize: 13,
        color: "#FF7F00",
        marginTop: 3,
    },

    reminderBtn: {
        backgroundColor: "#FFE5D1",
        paddingVertical: 8,
        paddingHorizontal: 14,
        borderRadius: 10,
    },
    reminderText: {
        color: "#FF7F00",
        fontWeight: "600",
    },

    missedTitle: {
        fontSize: 22,
        fontWeight: "700",
        marginLeft: 18,
        marginTop: 18,
        color: "#333",
    },

    missedCard: {
        backgroundColor: "#fff",
        padding: 15,
        marginHorizontal: 15,
        marginTop: 12,
        borderRadius: 15,
        elevation: 3,
        shadowColor: "#00000020",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        width: width * 0.92,
        alignSelf: "center",
    },

    missedLeft: {
        flexDirection: "row",
        alignItems: "center",
    },

    missedImg: {
        width: 48,
        height: 48,
        marginRight: 12,
    },

    missedBadge: {
        position: "absolute",
        top: -6,
        left: -6,
        backgroundColor: "#FF3B30",
        paddingVertical: 3,
        paddingHorizontal: 8,
        borderRadius: 8,
    },
    missedBadgeText: {
        color: "#fff",
        fontSize: 10,
        fontWeight: "700",
    },

    missedClassTitle: {
        fontSize: 16,
        fontWeight: "600",
        color: "#444",
    },

    missedTime: {
        fontSize: 13,
        color: "#FF3B30",
        marginTop: 3,
    },

    recordBtn: {
        backgroundColor: "#FF7F00",
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 10,
    },
    recordBtnText: {
        color: "#fff",
        fontWeight: "600",
    },
});
