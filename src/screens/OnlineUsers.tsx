import React, { useEffect, useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useRoute } from "@react-navigation/native";
import { socket } from "../lib/utls";
import { useSelector } from "../services/store/store";


interface OnlineUser {
  id: string;
  name: string;
  unreadCount: number;
  lastMessage?: string;
  lastMessageTime?: string;
}

interface Message {
  text: string;
  sender: string;
  time: string;
}


const OnlinePatientScreen = ({ navigation }: any) => {
  const route = useRoute<any>();

  const appointment = route?.params?.appointment;

  const doctor = useSelector((state: any) => state.doctor.user);
  const currentUserId = doctor?.id;

  const patientId = appointment?.patientId;
  const patientName = appointment?.patientName || "Patient";

  const [unreadMessages, setUnreadMessages] = useState<
    Record<string, { count: number; lastMessage?: string; time?: string }>
  >({});

  /* -------------------- Register Doctor -------------------- */

  useEffect(() => {
    if (!currentUserId) return;

    socket.emit("registerUser", currentUserId);

    return () => {
      socket.off("receiveMessage");
    };
  }, [currentUserId]);

  /* -------------------- Listen for Messages -------------------- */

  useEffect(() => {
    if (!currentUserId || !patientId) return;

    const handleReceiveMessage = (message: Message) => {
      // only count messages from THIS patient
      if (message.sender !== patientId) return;

      setUnreadMessages((prev) => ({
        ...prev,
        [patientId]: {
          count: (prev[patientId]?.count || 0) + 1,
          lastMessage: message.text,
          time: message.time,
        },
      }));
    };

    socket.on("receiveMessage", handleReceiveMessage);

    return () => {
      socket.off("receiveMessage", handleReceiveMessage);
    };
  }, [currentUserId, patientId]);

  /* -------------------- Build Single Chat User -------------------- */

  const unread = unreadMessages[patientId];

  const onlineUsers: OnlineUser[] = patientId
    ? [
        {
          id: patientId,
          name: patientName,
          unreadCount: unread?.count || 0,
          lastMessage: unread?.lastMessage,
          lastMessageTime: unread?.time,
        },
      ]
    : [];

  /* -------------------- Open Chat -------------------- */

  const openChat = () => {
    setUnreadMessages({});

    navigation.navigate("Messages", {
      currentUserId,
      otherUserId: patientId,
    });
  };

  /* -------------------- UI -------------------- */

  const renderUser = ({ item }: { item: OnlineUser }) => (
    <Pressable style={styles.userItem} onPress={openChat}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {item.name.charAt(0).toUpperCase()}
        </Text>
      </View>

      <View style={styles.userInfo}>
        <View style={styles.userHeader}>
          <Text style={styles.userName}>{item.name}</Text>
          {item.lastMessageTime && (
            <Text style={styles.messageTime}>{item.lastMessageTime}</Text>
          )}
        </View>

        {item.lastMessage ? (
          <Text style={styles.lastMessage} numberOfLines={1}>
            {item.lastMessage}
          </Text>
        ) : (
          <Text style={styles.userStatus}>
            Tap to start conversation
          </Text>
        )}
      </View>

      <View style={styles.rightSection}>
        {item.unreadCount > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              {item.unreadCount > 99 ? "99+" : item.unreadCount}
            </Text>
          </View>
        )}
        <View style={styles.onlineDot} />
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Messages</Text>

      {onlineUsers.length === 0 ? (
        <Text style={styles.emptyText}>No patient selected</Text>
      ) : (
        <FlatList
          data={onlineUsers}
          keyExtractor={(item) => item.id}
          renderItem={renderUser}
        />
      )}
    </View>
  );
};

export default OnlinePatientScreen;

/* -------------------- Styles -------------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    marginVertical: 20,
  },
  userItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 14,
    marginBottom: 12,
    elevation: 2,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#4f46e5",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  avatarText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  userInfo: {
    flex: 1,
  },
  userHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  userName: {
    fontSize: 17,
    fontWeight: "600",
    flex: 1,
  },
  messageTime: {
    fontSize: 12,
    color: "#9ca3af",
    marginLeft: 8,
  },
  userStatus: {
    fontSize: 13,
    color: "#6b7280",
  },
  lastMessage: {
    fontSize: 14,
    color: "#6b7280",
  },
  rightSection: {
    alignItems: "center",
    gap: 8,
  },
  onlineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#22c55e",
  },
  badge: {
    backgroundColor: "#22c55e",
    borderRadius: 12,
    minWidth: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
  },
  badgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
  },
  emptyText: {
    textAlign: "center",
    color: "#6b7280",
    marginTop: 40,
    fontSize: 16,
  },
});
