import { Platform } from "react-native";
import { io, Socket } from "socket.io-client";

export const BaseUrl =
  Platform.OS === "android" ? "http://10.0.2.2:3001" : "http://localhost:3001";

// Export a single socket instance
export const socket: Socket = io(BaseUrl, {
  // transports: ["websocket"], // Ensures WebSocket is used
});
