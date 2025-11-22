import { StyleSheet, Text, View, ScrollView, Dimensions, TouchableOpacity } from 'react-native';
import React from 'react';
import Header from '../common/Header';
import { BarChart, LineChart } from 'react-native-chart-kit';
import { useNavigation } from '@react-navigation/native';
// import BottomTabs from '../common/BottomTabs';

const screenWidth = Dimensions.get("window").width - 32;

const Dashboard = () => {
    const navigation = useNavigation()
    return (
        <View style={{ flex: 1, backgroundColor: "#fff" }}>
            <Header title="Dashboard" />

            <ScrollView style={styles.container}>

                {/* Welcome Box */}
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Welcome Back  </Text>
                    <Text style={styles.headerSubtitle}>Student Dashboard</Text>
                </View>

                {/* Quick Stats */}
                <View style={styles.statsRow}>
                    <View style={styles.card} >
                        <Text style={styles.cardNumber}>92%</Text>
                        <Text style={styles.cardLabel}>Attendance </Text>
                    </View>
                    <View style={styles.card}>
                        <Text style={styles.cardNumber}>6</Text>
                        <Text style={styles.cardLabel}>Subjects</Text>
                    </View>
                </View>

                <View style={styles.statsRow}>
                    <View style={styles.card}>
                        <Text style={styles.cardNumber}>3</Text>
                        <Text style={styles.cardLabel}>Assignments</Text>
                    </View>
                    <View style={styles.card}>
                        <Text style={styles.cardNumber}>12</Text>
                        <Text style={styles.cardLabel}>Notices</Text>
                    </View>
                </View>

                {/* Attendance Graph */}
                <Text style={styles.sectionTitle}>Attendance Overview</Text>
                <BarChart
                    data={{
                        labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
                        datasets: [{ data: [80, 95, 70, 85, 90] }]
                    }}
                    width={screenWidth}
                    height={220}
                    chartConfig={{
                        backgroundColor: "#fff",
                        backgroundGradientFrom: "#FFF",
                        backgroundGradientTo: "#FFF",
                        decimalPlaces: 0,
                        color: () => "#FF7F00",
                        labelColor: () => "#333",
                    }}
                    style={styles.graph}
                />
                {/*  */}
                {/* Progress Graph */}
                <Text style={styles.sectionTitle}>Learning Progress</Text>
                <LineChart
                    data={{
                        labels: ["Jan", "Feb", "Mar", "Apr", "May"],
                        datasets: [{ data: [40, 60, 45, 70, 85] }]
                    }}
                    width={screenWidth}
                    height={220}
                    chartConfig={{
                        backgroundColor: "#fff",
                        backgroundGradientFrom: "#fff",
                        backgroundGradientTo: "#fff",
                        decimalPlaces: 0,
                        color: () => "#FF7F00",
                        labelColor: () => "#333",
                    }}
                    style={styles.graph}
                />

                {/* Today's Classes */}
                <Text style={styles.sectionTitle}>Today's Classes</Text>

                <View style={styles.classCard}>
                    <Text style={styles.classTitle}>Mathematics</Text>
                    <Text style={styles.classTime}>10:00 AM - 11:00 AM</Text>
                </View>

                <View style={styles.classCard}>
                    <Text style={styles.classTitle}>Science</Text>
                    <Text style={styles.classTime}>12:30 PM - 01:30 PM</Text>
                </View>

                {/* Upcoming Events */}
                <Text style={styles.sectionTitle}>Upcoming Events</Text>
                <View style={styles.eventCard}>
                    <Text style={styles.eventTitle}>Annual Sports Day</Text>
                    <Text style={styles.eventDate}>25 November</Text>
                </View>

                <View style={styles.eventCard}>
                    <Text style={styles.eventTitle}>Science Exhibition</Text>
                    <Text style={styles.eventDate}>01 December</Text>
                </View>
                <TouchableOpacity
                    style={{
                        backgroundColor: "#FF7F00",
                        paddingVertical: 12,
                        paddingHorizontal: 20,
                        borderRadius: 8,
                        alignItems: "center",
                        justifyContent: "center",
                        marginTop: 10,
                        marginBottom: 30
                    }}
                    onPress={() => navigation.navigate('liveclass')}
                >
                    <Text
                        style={{
                            color: "#fff",
                            fontSize: 16,
                            fontWeight: "600",

                        }}
                    >
                        Continue
                    </Text>
                </TouchableOpacity>


                {/* <BottomTabs /> */}

            </ScrollView>
        </View>
    );
};

export default Dashboard;

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        padding: 16,
        flex: 1,

    },

    // Header
    header: {
        backgroundColor: '#FF7F00',
        padding: 20,
        borderRadius: 16,
        marginBottom: 20,
        elevation: 5,
    },
    headerTitle: {
        fontSize: 26,
        fontWeight: '700',
        color: '#fff',
    },
    headerSubtitle: {
        fontSize: 16,
        color: '#FFF5E6',
        marginTop: 4,
    },

    // Stats Cards
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    card: {
        backgroundColor: '#FFF7EF',
        width: '48%',
        padding: 20,
        borderRadius: 16,
        alignItems: 'center',
        elevation: 3,
    },
    cardNumber: {
        fontSize: 28,
        fontWeight: '800',
        color: '#FF7F00',
    },
    cardLabel: {
        fontSize: 14,
        color: '#444',
        marginTop: 4,
    },

    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        marginVertical: 12,
        color: '#FF7F00',
    },

    graph: {
        borderRadius: 16,
        marginBottom: 20,
    },

    classCard: {
        backgroundColor: '#fff',
        borderLeftWidth: 6,
        borderLeftColor: '#FF7F00',
        padding: 16,
        borderRadius: 12,
        elevation: 3,
        marginBottom: 12,
    },
    classTitle: {
        fontSize: 16,
        fontWeight: '700',
    },
    classTime: {
        fontSize: 14,
        color: '#555',
        marginTop: 4,
    },

    eventCard: {
        backgroundColor: "#FFF1DA",
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
    },
    eventTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: "#333",
    },
    eventDate: {
        fontSize: 14,
        color: "#FF7F00",
        marginTop: 4,
    },

    noticeCard: {
        backgroundColor: '#FFF7EF',
        padding: 16,
        borderRadius: 12,
        marginBottom: 10,
        elevation: 2,
    },
    noticeText: {
        fontSize: 14,
        color: '#444',
    },
});
