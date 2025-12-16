import React, { useState, useEffect, useRef } from "react";
import {
  View,
  StyleSheet,
  Platform,
  PermissionsAndroid,
  Alert,
  Text,
  TouchableOpacity,
  FlatList,
  ScrollView,
} from "react-native";
import {
  RTCPeerConnection,
  RTCView,
  mediaDevices,
  RTCSessionDescription,
  RTCIceCandidate,
  MediaStream,
} from "react-native-webrtc";
import io, { Socket } from "socket.io-client";

interface OnlineUser {
  userId: string;
  name: string;
  socketId: string;
}

const VideoCallScreen = () => {
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const [onlineUsers, setOnlineUsers] = useState<OnlineUser[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [incomingCall, setIncomingCall] = useState<any>(null);
  const [currentCallUser, setCurrentCallUser] = useState<string>("");
  
  const pcRef = useRef<RTCPeerConnection | null>(null);
  const socketRef = useRef<Socket | null>(null);
  const myUserId = useRef("USER_" + Math.random().toString(36).substr(2, 9)).current;

  // ICE Candidate queue for candidates received before remote description
  const iceCandidatesQueue = useRef<RTCIceCandidate[]>([]);

  useEffect(() => {
    initializeApp();
    
    return () => {
      cleanup();
    };
  }, []);

  const initializeApp = async () => {
    // Request permissions
    if (Platform.OS === "android") {
      await requestPermissions();
    }

    // Initialize Socket
    initSocket();

    // Initialize Media
    await initMedia();
  };

  const requestPermissions = async () => {
    try {
      const granted = await PermissionsAndroid.requestMultiple([
        PermissionsAndroid.PERMISSIONS.CAMERA,
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
      ]);
      
      if (
        granted["android.permission.CAMERA"] !== PermissionsAndroid.RESULTS.GRANTED ||
        granted["android.permission.RECORD_AUDIO"] !== PermissionsAndroid.RESULTS.GRANTED
      ) {
        Alert.alert("Permissions Denied", "Camera and Microphone permissions are required");
      }
    } catch (err) {
      console.error("Permission error:", err);
    }
  };

  const getServerUrl = () => {
    // For Android device/emulator, use your computer's local IP
    // Find your IP: Windows (ipconfig), Mac/Linux (ifconfig)
    if (Platform.OS === "android" || Platform.OS === "ios") {
      return "192.168.74.195:3001"; // Replace with YOUR computer's IP
    }
    // For iOS simulator, localhost works
    return "http://localhost:3001";
  };

  const initSocket = () => {
    const serverUrl = getServerUrl();
    console.log("Connecting to:", serverUrl);

    socketRef.current = io(serverUrl, {
      transports: ["websocket"],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    socketRef.current.on("connect", () => {
      console.log("Socket connected:", socketRef.current?.id);
      setIsConnected(true);
      socketRef.current?.emit("join", { 
        id: myUserId, 
        name: "User " + myUserId.slice(-4)
      });
    });

    socketRef.current.on("connect_error", (error) => {
      console.error("Connection error:", error);
      Alert.alert(
        "Connection Error", 
        "Cannot connect to server. Please check:\n1. Server is running\n2. Server URL is correct\n3. Device and server are on same network"
      );
    });

    socketRef.current.on("disconnect", () => {
      console.log("Socket disconnected");
      setIsConnected(false);
    });

    // Listen for online users list
    socketRef.current.on("online-users", (users: OnlineUser[]) => {
      console.log("Online users:", users);
      // Filter out current user from the list
      const filteredUsers = users.filter(user => user.userId !== myUserId);
      setOnlineUsers(filteredUsers);
    });

    // Listen for incoming calls
    socketRef.current.on("callToUser", async (data: any) => {
      console.log("Incoming call from:", data.from);
      setIncomingCall(data);
    });

    // Call accepted
    socketRef.current.on("callAccepted", async (data: any) => {
      console.log("Call accepted");
      await pcRef.current?.setRemoteDescription(new RTCSessionDescription(data.signal));
      
      // Process queued ICE candidates
      iceCandidatesQueue.current.forEach(async (candidate) => {
        await pcRef.current?.addIceCandidate(candidate);
      });
      iceCandidatesQueue.current = [];
    });

    // ICE candidate
    socketRef.current.on("ice-candidate", async (data: any) => {
      console.log("Received ICE candidate");
      try {
        const candidate = new RTCIceCandidate(data.candidate);
        if (pcRef.current?.remoteDescription) {
          await pcRef.current?.addIceCandidate(candidate);
        } else {
          iceCandidatesQueue.current.push(candidate);
        }
      } catch (err) {
        console.error("Error adding ICE candidate:", err);
      }
    });

    // Call ended
    socketRef.current.on("callEnded", () => {
      console.log("Call ended by remote user");
      endCall();
    });

    socketRef.current.on("userUnavailable", () => {
      Alert.alert("User Unavailable", "The user you're trying to call is not available");
    });

    socketRef.current.on("userBusy", () => {
      Alert.alert("User Busy", "The user is currently on another call");
    });
  };

  const initMedia = async () => {
    try {
      const stream = await mediaDevices.getUserMedia({
        audio: true,
        video: {
          width: 640,
          height: 480,
          frameRate: 30,
          facingMode: "user",
        },
      });
      
      setLocalStream(stream);
      console.log("Local stream initialized");
    } catch (err) {
      console.error("Error getting user media:", err);
      Alert.alert("Error", "Failed to access camera/microphone");
    }
  };

  const initPeerConnection = () => {
    const configuration = {
      iceServers: [
        { urls: "stun:stun.l.google.com:19302" },
        { urls: "stun:stun1.l.google.com:19302" },
      ],
    };

    pcRef.current = new RTCPeerConnection(configuration);

    // Add local stream tracks
    if (localStream) {
      localStream.getTracks().forEach((track) => {
        pcRef.current?.addTrack(track, localStream);
      });
    }

    // Handle remote stream
    pcRef.current.ontrack = (event) => {
      console.log("Remote track received");
      if (event.streams && event.streams[0]) {
        setRemoteStream(event.streams[0]);
      }
    };

    // Handle ICE candidates
    pcRef.current.onicecandidate = (event) => {
      if (event.candidate) {
        console.log("Sending ICE candidate");
        socketRef.current?.emit("ice-candidate", {
          candidate: event.candidate,
          to: currentCallUser || incomingCall?.from,
        });
      }
    };

    // Connection state change
    pcRef.current.onconnectionstatechange = () => {
      console.log("Connection state:", pcRef.current?.connectionState);
    };

    return pcRef.current;
  };

  const callUser = async (userId: string) => {
    try {
      setCurrentCallUser(userId);
      const pc = initPeerConnection();
      
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);

      console.log("Calling user:", userId);
      socketRef.current?.emit("callToUser", {
        signalData: offer,
        callToUserId: userId,
        from: myUserId,
      });
    } catch (err) {
      console.error("Error calling user:", err);
      Alert.alert("Error", "Failed to initiate call");
    }
  };

  const answerCall = async () => {
    if (!incomingCall) return;

    try {
      setCurrentCallUser(incomingCall.from);
      const pc = initPeerConnection();
      
      await pc.setRemoteDescription(new RTCSessionDescription(incomingCall.signalData));
      
      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);

      console.log("Answering call from:", incomingCall.from);
      socketRef.current?.emit("answeredCall", {
        signal: answer,
        to: incomingCall.from,
        from: myUserId,
      });

      setIncomingCall(null);
    } catch (err) {
      console.error("Error answering call:", err);
      Alert.alert("Error", "Failed to answer call");
    }
  };

  const rejectCall = () => {
    setIncomingCall(null);
    socketRef.current?.emit("call-ended", {
      to: incomingCall?.from,
      from: myUserId,
    });
  };

  const endCall = () => {
    console.log("Ending call");
    
    // Close peer connection
    pcRef.current?.close();
    pcRef.current = null;

    // Reset streams
    setRemoteStream(null);
    setCurrentCallUser("");
    
    // Notify other user
    if (currentCallUser || incomingCall?.from) {
      socketRef.current?.emit("call-ended", {
        to: currentCallUser || incomingCall?.from,
        from: myUserId,
      });
    }

    // Reinitialize media if needed
    if (!localStream) {
      initMedia();
    }
  };

  const cleanup = () => {
    localStream?.getTracks().forEach((track) => track.stop());
    remoteStream?.getTracks().forEach((track) => track.stop());
    pcRef.current?.close();
    socketRef.current?.disconnect();
  };

  const renderUserItem = ({ item }: { item: OnlineUser }) => (
    <TouchableOpacity 
      style={styles.userItem}
      onPress={() => callUser(item.userId)}
    >
      <View style={styles.userInfo}>
        <View style={styles.onlineIndicator} />
        <View>
          <Text style={styles.userName}>{item.name}</Text>
          <Text style={styles.userIdText}>ID: {item.userId}</Text>
        </View>
      </View>
      <View style={styles.callIcon}>
        <Text style={styles.callIconText}>📞</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>WebRTC Video Call</Text>
        <View style={styles.statusContainer}>
          <View style={[styles.statusDot, { backgroundColor: isConnected ? "#4CAF50" : "#f44336" }]} />
          <Text style={styles.status}>
            {isConnected ? "Connected" : "Disconnected"}
          </Text>
        </View>
        <Text style={styles.userId}>Your ID: {myUserId}</Text>
      </View>

      {/* Video Streams */}
      {remoteStream && (
        <View style={styles.remoteStreamContainer}>
          <RTCView
            streamURL={remoteStream.toURL()}
            style={styles.remoteStream}
            objectFit="cover"
          />
          <View style={styles.callInfo}>
            <Text style={styles.callInfoText}>In call with: {currentCallUser}</Text>
          </View>
        </View>
      )}

      {localStream && (
        <View style={[styles.localStreamContainer, remoteStream && styles.localStreamInCall]}>
          <RTCView
            streamURL={localStream.toURL()}
            style={styles.localStream}
            objectFit="cover"
            mirror={true}
          />
        </View>
      )}

      {/* Online Users List */}
      {!remoteStream && !incomingCall && (
        <ScrollView style={styles.usersList}>
          <Text style={styles.usersTitle}>
            Online Users ({onlineUsers.length})
          </Text>
          {onlineUsers.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No other users online</Text>
              <Text style={styles.emptySubtext}>
                Open this app on another device to see users here
              </Text>
            </View>
          ) : (
            <FlatList
              data={onlineUsers}
              keyExtractor={(item) => item.userId}
              renderItem={renderUserItem}
              scrollEnabled={false}
            />
          )}
        </ScrollView>
      )}

      {/* Incoming Call */}
      {incomingCall && !remoteStream && (
        <View style={styles.incomingCall}>
          <Text style={styles.incomingTitle}>📞 Incoming Call</Text>
          <Text style={styles.incomingText}>From: {incomingCall.from}</Text>
          <View style={styles.incomingButtons}>
            <TouchableOpacity style={styles.acceptButton} onPress={answerCall}>
              <Text style={styles.buttonText}>✓ Accept</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.rejectButton} onPress={rejectCall}>
              <Text style={styles.buttonText}>✗ Reject</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* End Call Button */}
      {remoteStream && (
        <TouchableOpacity style={styles.endButton} onPress={endCall}>
          <Text style={styles.buttonText}>End Call</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1a1a1a",
  },
  header: {
    backgroundColor: "#2d2d2d",
    padding: 20,
    paddingTop: 50,
    borderBottomWidth: 1,
    borderBottomColor: "#404040",
  },
  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
  },
  statusContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
  status: {
    color: "#fff",
    fontSize: 14,
  },
  userId: {
    color: "#888",
    fontSize: 12,
    textAlign: "center",
    marginTop: 5,
  },
  localStreamContainer: {
    position: "absolute",
    top: 150,
    right: 20,
    width: 100,
    height: 140,
    borderRadius: 10,
    overflow: "hidden",
    borderWidth: 2,
    borderColor: "#4CAF50",
    zIndex: 10,
  },
  localStreamInCall: {
    top: 100,
  },
  localStream: {
    width: "100%",
    height: "100%",
  },
  remoteStreamContainer: {
    flex: 1,
    backgroundColor: "#000",
  },
  remoteStream: {
    width: "100%",
    height: "100%",
  },
  callInfo: {
    position: "absolute",
    top: 100,
    left: 20,
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 10,
    borderRadius: 8,
  },
  callInfoText: {
    color: "#fff",
    fontSize: 14,
  },
  usersList: {
    flex: 1,
    padding: 20,
  },
  usersTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
  },
  emptyState: {
    alignItems: "center",
    marginTop: 50,
  },
  emptyText: {
    color: "#888",
    fontSize: 16,
    marginBottom: 10,
  },
  emptySubtext: {
    color: "#666",
    fontSize: 14,
    textAlign: "center",
    paddingHorizontal: 20,
  },
  userItem: {
    backgroundColor: "#2d2d2d",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#404040",
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  onlineIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#4CAF50",
    marginRight: 12,
  },
  userName: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  userIdText: {
    color: "#888",
    fontSize: 12,
    marginTop: 2,
  },
  callIcon: {
    backgroundColor: "#4CAF50",
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  callIconText: {
    fontSize: 20,
  },
  incomingCall: {
    position: "absolute",
    bottom: 100,
    left: 20,
    right: 20,
    backgroundColor: "#2d2d2d",
    padding: 25,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: "#4CAF50",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  incomingTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },
  incomingText: {
    color: "#fff",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
  },
  incomingButtons: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  acceptButton: {
    backgroundColor: "#4CAF50",
    padding: 15,
    borderRadius: 10,
    flex: 1,
    marginRight: 10,
    alignItems: "center",
  },
  rejectButton: {
    backgroundColor: "#f44336",
    padding: 15,
    borderRadius: 10,
    flex: 1,
    marginLeft: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  endButton: {
    position: "absolute",
    bottom: 40,
    left: 20,
    right: 20,
    backgroundColor: "#f44336",
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
  },
});

export default VideoCallScreen;