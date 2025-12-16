
import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";

const appointments = [
  { id: 1, patient: "John Doe", time: "09:00 AM", status: "Pending" },
  { id: 2, patient: "Jane Smith", time: "10:30 AM", status: "Confirmed" },
  { id: 3, patient: "Ali Khan", time: "01:00 PM", status: "Pending" },
];

const notifications = [
  { id: 1, message: "New appointment request from Sara" },
  { id: 2, message: "Message from patient John" },
];

export const Home = () => {
  const [todayAppointments, setTodayAppointments] = useState(appointments);

  const handleApprove = (id: number) => {
    const updated = todayAppointments.map(app =>
      app.id === id ? { ...app, status: "Confirmed" } : app
    );
    setTodayAppointments(updated);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.welcome}>Welcome, Dr. Mubarak</Text>
      <Text style={styles.subTitle}>Today: {todayAppointments.length} Appointments</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Today's Appointments</Text>
        {todayAppointments.map(app => (
          <View key={app.id} style={styles.appointmentCard}>
            <Text>{app.patient} - {app.time} - {app.status}</Text>
            {app.status === "Pending" && (
              <TouchableOpacity style={styles.approveButton} onPress={() => handleApprove(app.id)}>
                <Text style={styles.buttonText}>Approve</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.actionButton}><Text>Set Schedule</Text></TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}><Text>View Patients</Text></TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}><Text>Start Call</Text></TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notifications</Text>
        {notifications.map(n => (
          <Text key={n.id} style={styles.notification}>{n.message}</Text>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f5f5f5" },
  welcome: { fontSize: 24, fontWeight: "700", marginBottom: 4 },
  subTitle: { fontSize: 16, color: "#555", marginBottom: 16 },
  section: { marginVertical: 12 },
  sectionTitle: { fontSize: 18, fontWeight: "600", marginBottom: 8 },
  appointmentCard: { backgroundColor: "#fff", padding: 12, borderRadius: 12, marginBottom: 8, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  approveButton: { backgroundColor: "#4caf50", paddingVertical: 6, paddingHorizontal: 12, borderRadius: 8 },
  buttonText: { color: "#fff", fontWeight: "600" },
  quickActions: { flexDirection: "row", justifyContent: "space-between" },
  actionButton: { backgroundColor: "#e0e0e0", padding: 12, borderRadius: 10, flex: 1, marginHorizontal: 4, alignItems: "center" },
  notification: { backgroundColor: "#fff", padding: 10, borderRadius: 8, marginBottom: 6 },
});
