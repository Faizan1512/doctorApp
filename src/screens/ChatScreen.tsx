import React, { useEffect, useState, useRef } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import ChatComponent from "../components/ChatComponent";
import { io, Socket } from "socket.io-client";
import { useNavigation } from "@react-navigation/native";
interface ChatRoom {
  id: number;
  currentGroupName: string;
  messages: any[];
}

const ChatScreen: React.FC = () => {
  const [allChatRooms, setAllChatRooms] = useState<ChatRoom[]>([]);
  const [modalVisible, setModalVisible] = useState(false);

  // 🔹 Type the ref properly for Socket.IO
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    socketRef.current = io("http://10.0.2.2:3001"); // Android emulator localhost

    socketRef.current.on("connect", () => {
      console.log("✅ Connected to Socket.IO server:", socketRef.current?.id);
    });

    socketRef.current.on("disconnect", () => {
      console.log("❌ Disconnected from Socket.IO server");
    });

    return () => {
      socketRef.current?.disconnect();
    };
  }, []);
const navigation :any= useNavigation();
  return (
    <View style={styles.mainWrapper}>
      <View style={styles.topContainer}>
        <View style={styles.header}>
          <Text style={styles.heading}>Chats</Text>
        </View>
      </View>
      <View style={styles.listContainer}>
        {allChatRooms.length > 0 ? (
          <FlatList
            data={allChatRooms}
            renderItem={({ item }) => <ChatComponent item={item} />}
            keyExtractor={(item) => item.id.toString()}
          />
        ) : (
          <Text>No chat rooms available</Text>
        )}
      </View>
      <View style={styles.bottomContainer}>
        <Pressable
          onPress={() => {navigation.navigate("MessageScreen")}}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Create New Group</Text>
        </Pressable>
      </View>
      {/* {modalVisible && <NewGroupModal />} */}
    </View>
  );
};

export default ChatScreen;

const styles = StyleSheet.create({
  mainWrapper: {
    backgroundColor: "#eee",
    flex: 1,
  },
  topContainer: {
    backgroundColor: "#fff",
    height: 70,
    width: "100%",
    padding: 20,
    justifyContent: "center",
    marginBottom: 15,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  heading: {
    fontSize: 30,
    fontWeight: "bold",
    textDecorationLine: "underline",
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: 10,
  },
  bottomContainer: {
    padding: 10,
  },
  button: {
    backgroundColor: "#703efe",
    padding: 12,
    width: "100%",
    borderRadius: 50,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 20,
  },
});
