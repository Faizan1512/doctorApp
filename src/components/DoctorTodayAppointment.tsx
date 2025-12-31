import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from "react-native";
import { colors } from "../constants/theme";

interface Appointment {
  id: string;
  patientName: string;
  time: string;
  status: "pending" | "approved" | "declined";
  patientId: string;
}

interface Props {
  appointments: Appointment[];
  loading: boolean;
  fadeAnim: Animated.Value;
  onApprove: (id: string) => void;
  onDecline: (id: string) => void;
  onPressAppointment: (appointment: Appointment) => void;
}

const getStatusStyle = (status: string) => {
  switch (status) {
    case "approved":
      return { backgroundColor: "#D1FAE5", color: "#065F46" };
    case "declined":
      return { backgroundColor: "#FEE2E2", color: "#991B1B" };
    default:
      return { backgroundColor: "#FEF3C7", color: "#92400E" };
  }
};

export const DoctorTodayAppointments: React.FC<Props> = ({
  appointments,
  loading,
  fadeAnim,
  onApprove,
  onDecline,
  onPressAppointment,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Today's Appointments</Text>
      </View>

      {loading && (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyEmoji}>⏳</Text>
          <Text style={styles.emptyText}>Loading appointments...</Text>
        </View>
      )}

      {!loading && appointments.length === 0 && (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyEmoji}>📅</Text>
          <Text style={styles.emptyText}>No appointments for today</Text>
          <Text style={styles.emptySubtext}>You're all caught up!</Text>
        </View>
      )}

      <Animated.View style={{ opacity: fadeAnim }}>
        {appointments.map((appointment) => (
          <TouchableOpacity
            key={appointment.id}
            style={styles.card}
            onPress={() => onPressAppointment(appointment)}
          >
            <View style={styles.header}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {appointment.patientName.charAt(0).toUpperCase()}
                </Text>
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{appointment.patientName}</Text>
                <Text style={styles.time}>🕐 {appointment.time}</Text>
              </View>

              <View
                style={[
                  styles.statusBadge,
                  { backgroundColor: getStatusStyle(appointment.status).backgroundColor },
                ]}
              >
                <Text
                  style={[
                    styles.statusText,
                    { color: getStatusStyle(appointment.status).color },
                  ]}
                >
                  {appointment.status.toUpperCase()}
                </Text>
              </View>
            </View>

            {appointment.status === "pending" && (
              <View style={styles.actions}>
                <TouchableOpacity
                  style={styles.approve}
                  onPress={() => onApprove(appointment.id)}
                >
                  <Text style={styles.approveText}>✓ Approve</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.decline}
                  onPress={() => onDecline(appointment.id)}
                >
                  <Text style={styles.declineText}>✕ Decline</Text>
                </TouchableOpacity>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1E293B",
  },
  emptyContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 40,
    alignItems: "center",
    marginBottom: 16,
  },
  emptyEmoji: {
    fontSize: 40,
    marginBottom: 10,
  },
  emptyText: {
    fontSize: 16,
    color: "#64748B",
    fontWeight: "600",
  },
  emptySubtext: {
    fontSize: 14,
    color: "#94A3B8",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primaryColor,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  avatarText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1E293B",
  },
  time: {
    fontSize: 14,
    color: "#64748B",
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  statusText: {
    fontSize: 11,
    fontWeight: "700",
  },
  actions: {
    flexDirection: "row",
    marginTop: 14,
    gap: 12,
  },
  approve: {
    flex: 1,
    backgroundColor: "#10B981",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
  },
  approveText: {
    color: "#FFF",
    fontWeight: "600",
  },
  decline: {
    flex: 1,
    backgroundColor: "#FEE2E2",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
  },
  declineText: {
    color: "#DC2626",
    fontWeight: "600",
  },
});
