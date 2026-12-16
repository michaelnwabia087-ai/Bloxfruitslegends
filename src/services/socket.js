import { io } from "socket.io-client";

const SOCKET_URL = "https://messagingapp-rz6e.onrender.com"

export const socket = io(SOCKET_URL, {   
    autoConnect: false 
});

export const connectSocket = (token) => {
    socket.auth = { token };
    socket.connect();
};