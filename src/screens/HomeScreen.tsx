// screens/DoctorDashboardScreen.tsx

import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Animated,
  Dimensions,
} from "react-native";
import { PrimaryButton } from "../components/PrimaryButton";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { useDispatch, useSelector } from "../services/store/store";
import { RootState } from "../services/store/store";
import {
  getAppointment,
  approveAppointment,
  declineAppointment,
} from "../services/thunks/auth";
import { colors } from "../constants/theme";
// import { LinearGradient } from 'expo-linear-gradient'; // If using Expo, otherwise use react-native-linear-gradient

const { width } = Dimensions.get('window');

interface Appointment {
  id: string;
  patientName: string;
  time: string;
  status: "pending" | "approved" | "declined";
   patientId: string; // 👈 ADD

}

interface Stat {
  title: string;
  count: number;
  icon: string;
  color: string;
}

type RootStackParamList = {
  Schedule: undefined;
  Chat: undefined;
  Profile: undefined;
};

/* -------------------- Component -------------------- */

export const DoctorDashboardScreen: React.FC = () => {
  const dispatch = useDispatch();
  const navigation :any = useNavigation<NavigationProp<RootStackParamList>>();

  const doctor = useSelector((state: RootState) => state.doctor);

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const fadeAnim = useState(new Animated.Value(0))[0];

  /* -------------------- Fetch Appointments -------------------- */

  const fetchAppointments = (isRefresh = false) => {
    if (!doctor?.user?.id) return;

    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    dispatch(
      getAppointment(doctor?.user?.id, (res) => {
        const apiAppointments = res?.data?.appointments || [];
        const mapped: Appointment[] = apiAppointments.map((item: any) => ({
          id: item._id,
          patientName: item.patientId?.name || "Unknown Patient",
          patientId: item.patientId?._id,
          time: item.time,
          status: item.status,
        }));

        setAppointments(mapped);
        setLoading(false);
        setRefreshing(false);

        // Fade in animation
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }).start();
      })
    );
  };

  useEffect(() => {
    fetchAppointments();
  }, [doctor?.user?.id]);

  const stats: Stat[] = [
    { 
      title: "Total Appointments", 
      count: appointments.length,
      icon: "📅",
      color: "#3B82F6"
    },
    {
      title: "Pending Requests",
      count: appointments.filter((a) => a.status === "pending").length,
      icon: "⏳",
      color: "#F59E0B"
    },
    { 
      title: "Approved Today", 
      count: appointments.filter((a) => a.status === "approved").length,
      icon: "✅",
      color: "#10B981"
    },
  ];

  const handleApprove = (appointmentId: string) => {
    dispatch(
      approveAppointment(appointmentId, (res) => {
        if (res.data.status === 200) {
          fetchAppointments();
        }
      })
    );
  };

  const handleDecline = (appointmentId: string) => {
    dispatch(
      declineAppointment(appointmentId, (res) => {
        if (res.data.status === 200) {
          fetchAppointments();
        }
      })
    );
  };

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

  /* -------------------- UI -------------------- */

  return (
    <ScrollView 
      style={styles.container}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={() => fetchAppointments(true)}
          tintColor="#3B82F6"
        />
      }
    >
      {/* Header with Gradient */}
      <View style={styles.headerContainer}>
        <View style={styles.headerGradient}>
          <View style={styles.header}>
            <View>
              <Text style={styles.headerGreeting}>Good Morning 👋</Text>
              <Text style={styles.headerTitle}>
                Dr. {doctor?.user?.name || "Doctor"}
              </Text>
              <Text style={styles.headerSubtitle}>
                You have {appointments.filter(a => a.status === "pending").length} pending requests
              </Text>
            </View>
            <View style={styles.headerIconContainer}>
              <TouchableOpacity style={styles.headerIcon}>
                <Text style={styles.headerIconText}>🔔</Text>
                {appointments.filter(a => a.status === "pending").length > 0 && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>
                      {appointments.filter(a => a.status === "pending").length}
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>

      {/* Stats Cards */}
      <Animated.View style={[styles.statsSection, { opacity: fadeAnim }]}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.statsContainer}
        >
          {stats.map((stat, index) => (
            <TouchableOpacity key={index} activeOpacity={0.7}>
              <View style={[styles.statCard, { borderLeftColor: stat.color }]}>
                <View style={styles.statIconContainer}>
                  <Text style={styles.statIcon}>{stat.icon}</Text>
                </View>
                <View style={styles.statContent}>
                  <Text style={styles.statCount}>{stat.count}</Text>
                  <Text style={styles.statTitle}>{stat.title}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </Animated.View>

      {/* Quick Actions */}
      <View style={styles.quickActionsSection}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActionsGrid}>
          <TouchableOpacity
            style={styles.quickActionCard}
            onPress={() => navigation.navigate("DoctorScheduleScreen")}
            activeOpacity={0.8}
          >
            <View style={[styles.quickActionIcon, { backgroundColor: "#DBEAFE" }]}>
              <Text style={styles.quickActionEmoji}>📆</Text>
            </View>
            <Text style={styles.quickActionText}>Schedule</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickActionCard}
            onPress={() => navigation.navigate("OnlinePatientScreen")}
            activeOpacity={0.8}
          >
            <View style={[styles.quickActionIcon, { backgroundColor: "#E0E7FF" }]}>
              <Text style={styles.quickActionEmoji}>💬</Text>
            </View>
            <Text style={styles.quickActionText}>Messages</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickActionCard}
            onPress={() => navigation.navigate("Profile")}
            activeOpacity={0.8}
          >
            <View style={[styles.quickActionIcon, { backgroundColor: "#FCE7F3" }]}>
              <Text style={styles.quickActionEmoji}>👤</Text>
            </View>
            <Text style={styles.quickActionText}>Profile</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Appointments Section */}
      <View style={styles.appointmentsSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Today's Appointments</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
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
          {appointments.map((appointment, index) => (
            <TouchableOpacity key={appointment.id} style={styles.appointmentCard} onPress={()=>{
              navigation.navigate("OnlinePatientScreen",{appointment:appointment})
            }}>
              <View style={styles.appointmentHeader}>
                <View style={styles.patientAvatar}>
                  <Text style={styles.avatarText}>
                    {appointment.patientName.charAt(0).toUpperCase()}
                  </Text>
                </View>
                <View style={styles.appointmentInfo}>
                  <Text style={styles.patientName}>
                    {appointment.patientName}
                  </Text>
                  <Text style={styles.time}>🕐 {appointment.time}</Text>
                </View>
                <View
                  style={[
                    styles.statusBadge,
                    getStatusStyle(appointment.status),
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
                <View style={styles.buttonContainer}>
                  <TouchableOpacity
                    style={styles.approveButton}
                    onPress={() => handleApprove(appointment.id)}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.approveButtonText}>✓ Approve</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.declineButton}
                    onPress={() => handleDecline(appointment.id)}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.declineButtonText}>✕ Decline</Text>
                  </TouchableOpacity>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </Animated.View>
      </View>

      {/* Bottom Spacing */}
      <View style={{ height: 30 }} />
    </ScrollView>
  );
};

export default DoctorDashboardScreen;

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#F8FAFC" 
  },

  // Header Styles
  headerContainer: {
    marginBottom: 20,
  },
  headerGradient: {
    backgroundColor: "#1E293B",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    paddingBottom: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  headerGreeting: {
    color: "#94A3B8",
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 4,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 8,
  },
  headerSubtitle: {
    color: "#CBD5E1",
    fontSize: 14,
    fontWeight: "400",
  },
  headerIconContainer: {
    flexDirection: "row",
  },
  headerIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.1)",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  headerIconText: {
    fontSize: 20,
  },
  badge: {
    position: "absolute",
    top: 0,
    right: 0,
    backgroundColor: "#EF4444",
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 4,
  },
  badgeText: {
    color: "#FFF",
    fontSize: 11,
    fontWeight: "bold",
  },

  // Stats Section
  statsSection: {
    marginTop: -15,
    marginBottom: 24,
  },
  statsContainer: {
    paddingHorizontal: 20,
  },
  statCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    marginRight: 16,
    flexDirection: "row",
    alignItems: "center",
    minWidth: width * 0.6,
    borderLeftWidth: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#F1F5F9",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  statIcon: {
    fontSize: 24,
  },
  statContent: {
    flex: 1,
  },
  statCount: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1E293B",
    marginBottom: 2,
  },
  statTitle: {
    fontSize: 13,
    color: "#64748B",
    fontWeight: "500",
  },

  // Quick Actions
  quickActionsSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1E293B",
    marginBottom: 16,
  },
  quickActionsGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  quickActionCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 6,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  quickActionEmoji: {
    fontSize: 28,
  },
  quickActionText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#475569",
  },

  // Appointments Section
  appointmentsSection: {
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  seeAllText: {
    color: "#3B82F6",
    fontSize: 14,
    fontWeight: "600",
  },
  emptyContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 40,
    alignItems: "center",
    marginBottom: 16,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 16,
    color: "#64748B",
    fontWeight: "600",
    marginBottom: 4,
  },
  emptySubtext: {
    fontSize: 14,
    color: "#94A3B8",
  },

  // Appointment Card
  appointmentCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  appointmentHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  patientAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primaryColor,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
  },
  appointmentInfo: {
    flex: 1,
  },
  patientName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1E293B",
    marginBottom: 4,
  },
  time: {
    fontSize: 14,
    color: "#64748B",
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  buttonContainer: {
    flexDirection: "row",
    marginTop: 16,
    gap: 12,
  },
  approveButton: {
    flex: 1,
    backgroundColor: "#10B981",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  approveButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },
  declineButton: {
    flex: 1,
    backgroundColor: "#FEE2E2",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#FECACA",
  },
  declineButtonText: {
    color: "#DC2626",
    fontSize: 15,
    fontWeight: "600",
  },
});