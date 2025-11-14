import { StyleSheet, Text, View, ScrollView } from 'react-native';
import React from 'react';
import Header from '../common/Header'
const Dashboard = () => {
    return (
        <View style={{ flex: 1, backgroundColor: "#fff" }}>
            <Header title="Dashboard" />
            <ScrollView style={styles.container}>

                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Welcome Back </Text>
                    <Text style={styles.headerSubtitle}>Student Dashboard</Text>
                </View>

                {/* Stats Section */}
                <View style={styles.statsRow}>
                    <View style={styles.card}>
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

                {/* Announcements */}
                <Text style={styles.sectionTitle}>Announcements</Text>

                <View style={styles.noticeCard}>
                    <Text style={styles.noticeText}>
                        📝 Internal exams will start from next Monday.
                    </Text>
                </View>

                <View style={styles.noticeCard}>
                    <Text style={styles.noticeText}>
                        📢 Sports day registration is now open.
                    </Text>
                </View>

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

    // Section Title
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        marginVertical: 12,
        color: '#FF7F00',
    },

    // Class Card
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

    // Notice Cards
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
