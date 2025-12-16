import React, { useEffect, useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { socket } from "../lib/utls";
import { getPatient } from "../services/thunks/auth";
import { useSelector, useDispatch } from "../services/store/store";

interface OnlineUser {
  id: string;
  name: string;
  unreadCount: number;
  lastMessage?: string;
  lastMessageTime?: string;
}

interface Message {
  id: string;
  text: string;
  sender: string;
  time: string;
}

const OnlineUsersScreen = ({ navigation }: any) => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user);
  const patients :any= useSelector((state) => state.patient.data);
  
  const currentUserId = user?.data?.patient?.id;
  const [onlineUserIds, setOnlineUserIds] = useState<string[]>([]);
  
  // Track unread messages per user
  const [unreadMessages, setUnreadMessages] = useState<
    Record<string, { count: number; lastMessage?: string; time?: string }>
  >({});

  // Socket connection and online users listener
  useEffect(() => {
    if (!currentUserId) return;

    socket.emit("registerUser", currentUserId);

    const handleOnlineUsers = (users: string[]) => {
      const otherUsers = users.filter((id) => id !== currentUserId);
      setOnlineUserIds(otherUsers);
      otherUsers.forEach((id) => dispatch(getPatient(id, () => {})));
    };

    socket.on("onlineUsers", handleOnlineUsers);
    
    return () => {
      socket.off("onlineUsers", handleOnlineUsers);
    };
  }, [currentUserId, dispatch]);

  // Listen for incoming messages
  useEffect(() => {
    if (!currentUserId) return;

    const handleReceiveMessage = (message: Message) => {
      const senderId = message.sender;
      
      // Only count messages from others
      if (senderId === currentUserId) return;

      setUnreadMessages((prev) => ({
        ...prev,
        [senderId]: {
          count: (prev[senderId]?.count || 0) + 1,
          lastMessage: message.text,
          time: message.time,
        },
      }));
    };

    socket.on("receiveMessage", handleReceiveMessage);
    
    return () => {
      socket.off("receiveMessage", handleReceiveMessage);
    };
  }, [currentUserId]);

  // Find patient by ID from Redux state
  const findPatient = (id: string) => {
    if (Array.isArray(patients)) {
      return patients.find((p: any) => p.id === id);
    }
    return patients?.id === id ? patients : null;
  };

  // Map online user IDs to user objects with unread counts
  const onlineUsers: OnlineUser[] = onlineUserIds
    .map((id) => {
      const patient = findPatient(id);
      if (!patient) return null;

      const unread = unreadMessages[id];
      return {
        id: patient.id,
        name: patient.name,
        unreadCount: unread?.count || 0,
        lastMessage: unread?.lastMessage,
        lastMessageTime: unread?.time,
      } as OnlineUser;
    })
    .filter((user): user is OnlineUser => user !== null)
    .sort((a, b) => (b?.unreadCount || 0) - (a?.unreadCount || 0)); // Sort by unread count

  const openChat = (otherUserId: string) => {
    // Clear unread count when opening chat
    setUnreadMessages((prev) => {
      const updated = { ...prev };
      delete updated[otherUserId];
      return updated;
    });

    navigation.navigate("Messages", { currentUserId, otherUserId });
  };

  const renderUser = ({ item }: { item: OnlineUser }) => (
    <Pressable style={styles.userItem} onPress={() => openChat(item.id)}>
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
          <Text style={styles.userStatus}>Online</Text>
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
      <Text style={styles.title}>Online Users</Text>

      {onlineUsers.length === 0 ? (
        <Text style={styles.emptyText}>No users online</Text>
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

export default OnlineUsersScreen;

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