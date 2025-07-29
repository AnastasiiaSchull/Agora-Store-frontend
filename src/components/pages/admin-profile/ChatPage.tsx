"use client";

import { useEffect, useState, useRef } from "react";
import * as signalR from "@microsoft/signalr";
import "@/styles/admin-profile.css";
import AdminProfile from "@/components/pages/admin-profile/AdminProfile";

interface ChatMessage {
    sender: string;
    text: string;
    timestamp: string;
}

export default function ChatPage() {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState("");
    const connectionRef = useRef<signalR.HubConnection | null>(null);
    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
    useEffect(() => {
        const connect = new signalR.HubConnectionBuilder()
            .withUrl(`${baseUrl}/chatHub`)
            .withAutomaticReconnect()
            .build();

        connect.on("ReceiveMessage", (sender, messageText, sentAt) => {
            setMessages(prev => [...prev, {
                sender,
                text: messageText,
                timestamp: new Date(sentAt).toLocaleString()
            }]);
        });

        connect.start()
            .then(() => console.log("Connected to ChatHub"))
            .catch(err => console.error("SignalR Connection Error: ", err));

        connectionRef.current = connect;

        return () => {
            connect.stop();
        };
    }, []);

    const handleSend = async () => {
        if (!input.trim()) return;

        try {
            await connectionRef.current?.invoke("SendMessage", "admin", input);
            setInput("");
        } catch (err) {
            console.error("Sending message failed:", err);
        }
    };

    return (
        <div className="page-container">
            <div className="sidebar">
                <AdminProfile />
            </div>

            <div className="content">
                <h1 className="chat-title">CHAT</h1>
                <div className="chat-grid">
                    {messages.map((msg, index) => (
                        <div
                            key={index}
                            className="message-wrapper"
                            style={{ alignItems: msg.sender === "admin" ? "flex-end" : "flex-start" }}
                        >
                            <div className={`sender-label ${msg.sender}`}>
                                {msg.sender === "admin" ? "You" : "Client"}
                            </div>
                            <div className={`message message-${msg.sender}`}>
                                {msg.text}
                            </div>
                            <div className={`timestamp timestamp-${msg.sender}`}>
                                {msg.timestamp}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="chat-input-wrapper">
                    <button className="attach-button" onClick={() => console.log("Attach clicked")}>
                        <img src="/attach_file.png" alt="Attach" />
                    </button>
                    <input
                        className="chat-input"
                        placeholder="Ask anything"
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={e => { if (e.key === "Enter") handleSend(); }}
                    />
                    <button className="send-button" onClick={handleSend}>
                        <img src="/send.png" alt="Send" />
                    </button>
                </div>
            </div>
        </div>
    );
}
