import io from "socket.io-client";
import { useEffect, useRef, useState } from "react";

const useSocket = (userId: string) => {
  const socketRef = useRef<any>(null);
  const [onlineUsers, setOnlineUsers] = useState([]);

  useEffect(() => {
    // Connect to backend
    socketRef.current = io("http://127.0.0.1:3001/api", {
      transports: ["websocket"],
    });

    socketRef.current.on("connect", () => {
      console.log("Connected to socket:", socketRef.current.id);

      // Join the user to the socket
      socketRef.current.emit("join", { id: userId });
    });

    socketRef.current.on("online-users", (users:any) => {
      setOnlineUsers(users);
    });

    // Clean up on unmount
    return () => {
      socketRef.current.disconnect();
    };
  }, [userId]);

  return { socketRef, onlineUsers };
};

export default useSocket;
