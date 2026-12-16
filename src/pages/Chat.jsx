import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { socket, connectSocket } from "../services/socket";

const API_URL = "https://messagingapp-rz6e.onrender.com";

export default function Chat() {
    const navigate = useNavigate();
    const messagesEndRef = useRef(null);

    const [currentUser, setCurrentUser] = useState(null);
    const [users, setUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [messages, setMessages] = useState([]);
    const [onlineUsers, setOnlineUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [newMessage, setNewMessage] = useState("");

    const [loadingUsers, setLoadingUsers] = useState(true);
    const [loadingMessages, setLoadingMessages] = useState(false);
    const [sending, setSending] = useState(false);
    const [error, setError] = useState("");

    const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");

    // Get the logged-in user's information
    useEffect(() => {
        if (!token) {
            navigate("/login");
            return;
        }

        const storedUser =
            localStorage.getItem("user") ||
            sessionStorage.getItem("user");

        if (storedUser) {
            setCurrentUser(JSON.parse(storedUser));
        }

        if (!socket.connected) {
            connectSocket(token);
        }
    }, [navigate, token]);

    // Fetch all registered users
    useEffect(() => {
        if (!token) return;

        const fetchUsers = async () => {
            try {
                const response = await fetch(`${API_URL}/api/users`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Unable to fetch users");
                }

                setUsers(data.users);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoadingUsers(false);
            }
        };

        fetchUsers();
    }, [token]);

    // Listen for online users and incoming messages
    useEffect(() => {
        if (!token) return;

        const handleOnlineUsers = (users) => {
            setOnlineUsers(users);
        };

        const handleReceiveMessage = (message) => {
            const senderId = message.sender?._id;
            const receiverId = message.receiver?._id;

            // Only add messages belonging to the open conversation
            if (
                selectedUser &&
                (
                    (senderId === selectedUser._id &&
                        receiverId === currentUser?._id) ||
                    (senderId === currentUser?._id &&
                        receiverId === selectedUser._id)
                )
            ) {
                setMessages((previous) => {
                    if (previous.some((item) => item._id === message._id)) {
                        return previous;
                    }

                    return [...previous, message];
                });
            }
        };

        socket.on("online_users", handleOnlineUsers);
        socket.on("receive_message", handleReceiveMessage);

        return () => {
            socket.off("online_users", handleOnlineUsers);
            socket.off("receive_message", handleReceiveMessage);
        };
    }, [token, selectedUser, currentUser]);

    // Fetch previous messages when selecting a user
    useEffect(() => {
        if (!selectedUser || !token) {
            setMessages([]);
            return;
        }

        const fetchMessages = async () => {
            setLoadingMessages(true);
            setError("");

            try {
                const response = await fetch(
                    `${API_URL}/api/messages/${selectedUser._id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Unable to load messages");
                }

                setMessages(data.messages);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoadingMessages(false);
            }
        };

        fetchMessages();
    }, [selectedUser, token]);

    // Automatically scroll to the latest message
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth",
        });
    }, [messages]);

    // Send a message
    const handleSendMessage = (e) => {
        e.preventDefault();

        if (!newMessage.trim() || !selectedUser || sending) return;

        setSending(true);
        setError("");

        socket.emit(
            "send_message",
            {
                receiverId: selectedUser._id,
                text: newMessage.trim(),
            },
            (response) => {
                setSending(false);

                if (!response?.ok) {
                    setError(response?.message || "Message could not be sent.");
                    return;
                }

                // Add the sent message to the current conversation
                setMessages((previous) => {
                    if (
                        previous.some(
                            (item) => item._id === response.message._id
                        )
                    ) {
                        return previous;
                    }

                    return [...previous, response.message];
                });

                setNewMessage("");
            }
        );
    };

    // Logout
    const handleLogout = () => {
        socket.disconnect();

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        sessionStorage.removeItem("token");
        sessionStorage.removeItem("user");

        navigate("/login");
    };

    // Search users
    const filteredUsers = users.filter((user) =>
        user.name.toLowerCase().includes(search.toLowerCase())
    );

    // Check whether a user is online
    const isOnline = (userId) => onlineUsers.includes(userId);

    const getInitials = (name = "") =>
        name
            .split(" ")
            .map((word) => word[0])
            .join("")
            .slice(0, 2)
            .toUpperCase();

    const formatTime = (date) => {
        return new Date(date).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    return (
        <div className="h-screen bg-slate-100 p-0 md:p-5">

            <div className="max-w-7xl mx-auto h-full bg-white md:rounded-2xl shadow-xl overflow-hidden flex">

                {/* LEFT SIDEBAR */}
                <aside className={`w-full md:w-80 lg:w-96 border-r border-slate-200 flex flex-col shrink-0 ${selectedUser ? "hidden md:flex" : "flex"}`}>

                    {/* Sidebar Header */}
                    <div className="bg-slate-900 text-white p-5">

                        <div className="flex items-center justify-between mb-6">

                            <div>
                                <h1 className="text-2xl font-bold">
                                    Legends<span className="text-blue-400">.</span>
                                </h1>

                                <p className="text-xs text-slate-400 mt-1">
                                    Connect with people
                                </p>
                            </div>

                            <button
                                onClick={handleLogout}
                                className="text-sm text-slate-300 hover:text-white border border-slate-600 px-3 py-2 rounded-lg"
                            >
                                Logout
                            </button>

                        </div>

                        {/* Current User */}
                        <div className="flex items-center gap-3">

                            <div className="w-11 h-11 rounded-full bg-blue-500 flex items-center justify-center font-bold text-white">
                                {getInitials(currentUser?.name)}
                            </div>

                            <div>
                                <h3 className="font-semibold">
                                    {currentUser?.name || "My Account"}
                                </h3>

                                <p className="text-xs text-green-400">
                                    ● My Account
                                </p>
                            </div>

                        </div>

                    </div>

                    {/* Search */}
                    <div className="p-4">

                        <h2 className="font-bold text-slate-800 mb-3">
                            Messages
                        </h2>

                        <input
                            type="text"
                            placeholder="Search people..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full bg-slate-100 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-500"
                        />

                    </div>

                    {/* Users List */}
                    <div className="flex-1 overflow-y-auto px-3 pb-4">

                        <div className="flex items-center justify-between px-2 mb-3">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                                All Users
                            </p>

                            <span className="text-xs text-slate-400">
                                {users.length} users
                            </span>
                        </div>

                        {loadingUsers ? (
                            <p className="text-center text-sm text-slate-400 py-10">
                                Loading users...
                            </p>
                        ) : filteredUsers.length === 0 ? (
                            <p className="text-center text-sm text-slate-400 py-10">
                                No users found.
                            </p>
                        ) : (
                            <div className="space-y-1">

                                {filteredUsers.map((user) => (

                                    <button
                                        key={user._id}
                                        onClick={() => setSelectedUser(user)}
                                        className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition ${
                                            selectedUser?._id === user._id
                                                ? "bg-blue-50 border border-blue-100"
                                                : "hover:bg-slate-50"
                                        }`}
                                    >

                                        <div className="relative shrink-0">

                                            <div className="w-12 h-12 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center font-bold">
                                                {getInitials(user.name)}
                                            </div>

                                            {isOnline(user._id) && (
                                                <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></span>
                                            )}

                                        </div>

                                        <div className="min-w-0 flex-1">

                                            <h3 className="font-semibold text-sm text-slate-800 truncate">
                                                {user.name}
                                            </h3>

                                            <p className="text-xs text-slate-400 truncate">
                                                {isOnline(user._id)
                                                    ? "Online"
                                                    : "Offline"}
                                            </p>

                                        </div>

                                        {isOnline(user._id) && (
                                            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                                        )}

                                    </button>

                                ))}

                            </div>
                        )}

                    </div>

                    {/* Sidebar Footer */}
                    <div className="p-4 border-t border-slate-100">
                        <p className="text-xs text-center text-slate-400">
                            Simple Chat Application
                        </p>
                    </div>

                </aside>

                {/* RIGHT CHAT AREA */}
                <main className={`flex-1 flex-col min-w-0 ${selectedUser ? "flex" : "hidden md:flex"}`}>

                    {!selectedUser ? (

                        // Empty Chat Screen
                        <div className="flex-1 flex flex-col items-center justify-center text-center p-6">

                            <div className="w-24 h-24 rounded-full bg-blue-50 flex items-center justify-center mb-6">
                                <svg
                                    className="w-12 h-12 text-blue-500"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="1.5"
                                        d="M8 10h8m-8 4h5m-9 5 2-4a8 8 0 1 1 3 3l-5 1Z"
                                    />
                                </svg>
                            </div>

                            <h2 className="text-2xl font-bold text-slate-800">
                                Welcome to ChatApp
                            </h2>

                            <p className="text-slate-500 mt-2 max-w-sm">
                                Select someone from the sidebar to start a conversation.
                            </p>

                        </div>

                    ) : (

                        <>
                            {/* Chat Header */}
                            <div className="px-4 md:px-6 py-4 border-b border-slate-200 flex items-center gap-3">

                                <button
                                    onClick={() => setSelectedUser(null)}
                                    className="md:hidden text-slate-600 mr-1"
                                >
                                    ←
                                </button>

                                <div className="relative">

                                    <div className="w-11 h-11 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                                        {getInitials(selectedUser.name)}
                                    </div>

                                    {isOnline(selectedUser._id) && (
                                        <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
                                    )}

                                </div>

                                <div>
                                    <h2 className="font-bold text-slate-800">
                                        {selectedUser.name}
                                    </h2>

                                    <p className={`text-xs ${
                                        isOnline(selectedUser._id)
                                            ? "text-green-500"
                                            : "text-slate-400"
                                    }`}>
                                        {isOnline(selectedUser._id)
                                            ? "Online"
                                            : "Offline"}
                                    </p>
                                </div>

                            </div>

                            {/* Messages */}
                            <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-slate-50">

                                {loadingMessages ? (

                                    <p className="text-center text-slate-400 mt-10">
                                        Loading conversation...
                                    </p>

                                ) : messages.length === 0 ? (

                                    <div className="h-full flex flex-col items-center justify-center text-center">
                                        <div className="text-4xl mb-3">👋</div>

                                        <h3 className="font-semibold text-slate-700">
                                            Start a conversation
                                        </h3>

                                        <p className="text-sm text-slate-400 mt-1">
                                            Send your first message to {selectedUser.name}.
                                        </p>
                                    </div>

                                ) : (

                                    <div className="space-y-4">

                                        {messages.map((message) => {

                                            const isMine =
                                                message.sender?._id === currentUser?._id;

                                            return (

                                                <div
                                                    key={message._id}
                                                    className={`flex ${
                                                        isMine
                                                            ? "justify-end"
                                                            : "justify-start"
                                                    }`}
                                                >

                                                    <div className={`max-w-[85%] md:max-w-[70%] px-4 py-3 rounded-2xl shadow-sm ${
                                                        isMine
                                                            ? "bg-slate-900 text-white rounded-br-sm"
                                                            : "bg-white text-slate-800 border border-slate-100 rounded-bl-sm"
                                                    }`}>

                                                        <p className="text-sm leading-relaxed wrap-break-word">
                                                            {message.text}
                                                        </p>

                                                        <p className={`text-[10px] text-right mt-2 ${
                                                            isMine
                                                                ? "text-slate-400"
                                                                : "text-slate-400"
                                                        }`}>
                                                            {formatTime(message.createdAt)}
                                                        </p>

                                                    </div>

                                                </div>

                                            );

                                        })}

                                        <div ref={messagesEndRef}></div>

                                    </div>

                                )}

                            </div>

                            {/* Error Message */}
                            {error && (
                                <div className="px-4 py-2 bg-red-50 text-red-600 text-xs">
                                    {error}
                                </div>
                            )}

                            {/* Message Input */}
                            <div className="p-4 md:p-5 border-t border-slate-200 bg-white">

                                <form
                                    onSubmit={handleSendMessage}
                                    className="flex items-center gap-3"
                                >

                                    <input
                                        type="text"
                                        placeholder="Write your message..."
                                        value={newMessage}
                                        onChange={(e) => setNewMessage(e.target.value)}
                                        maxLength={2000}
                                        className="flex-1 min-w-0 bg-slate-100 rounded-xl px-4 py-3 outline-none text-sm focus:ring-2 focus:ring-blue-100"
                                    />

                                    <button
                                        type="submit"
                                        disabled={!newMessage.trim() || sending}
                                        className="bg-slate-900 text-white px-5 py-3 rounded-xl font-semibold hover:bg-slate-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {sending ? "Sending..." : "Send"}
                                    </button>

                                </form>

                                <p className="text-[10px] text-slate-400 mt-2">
                                    Press the Send button to send your message.
                                </p>

                            </div>

                        </>

                    )}

                </main>

            </div>

        </div>
    );
}