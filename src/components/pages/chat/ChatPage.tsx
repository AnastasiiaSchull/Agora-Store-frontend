"use client";

import { useEffect, useState, useRef } from "react";
import * as signalR from "@microsoft/signalr";
import "@/styles/chat-client.css";
import Swal from "sweetalert2";

interface ChatMessage {
    sender: string;
    text: string;
    timestamp: string;
}

export default function ChatPage() {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState("");
    const connectionRef = useRef<signalR.HubConnection | null>(null);
    const [canSend, setCanSend] = useState(false);

    const clientName = "client";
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

        connect.on("ChatCleared", () => {
            setMessages([]);

            Swal.fire({
                title: "Chat Finished",
                text: "The conversation has been cleared for both sides.",
                icon: "success",
                confirmButtonText: "OK"
            }).then(() => {
                window.location.href = "http://localhost:3000/en";
            });

            console.log("Chat was cleared by someone");
        });

        connect.on("ChatStatusChanged", (canChat: boolean) => {
            setCanSend(canChat);
        });

        Swal.fire({
            title: "Important",
            text: "If you leave or close this page, the chat will be cleared for both sides.",
            icon: "warning",
            confirmButtonText: "OK"
        });

        connect.start()
            .then(() => {
                console.log("Connected to ChatHub");
                connectionRef.current = connect;
            })
            .catch(err => console.error("SignalR Connection Error: ", err));

        return () => {
            connect.stop();
        };
    }, []);

    useEffect(() => {
        const handleUnload = () => {
            if (connectionRef.current) {
                connectionRef.current.invoke("UserLeftChat").catch(err => console.error(err));
            }
        };

        window.addEventListener("beforeunload", handleUnload);
        return () => window.removeEventListener("beforeunload", handleUnload);
    }, []);

    const handleSend = async () => {
        if (!input.trim()) return;

        try {
            await connectionRef.current?.invoke("SendMessage", clientName, input);
            setInput("");
        } catch (err) {
            console.error("Sending message failed:", err);
        }
    };

    const handleFinishChat = async () => {
        try {
            await fetch("http://localhost:5193/api/chat/clear", {
                method: "DELETE"
            });

            setMessages([]);

            await connectionRef.current?.stop();

            Swal.fire({
                title: "Chat Finished",
                text: "The conversation has been cleared for both sides.",
                icon: "success",
                confirmButtonText: "OK"
            }).then(() => {
                window.location.href = "http://localhost:3000/en";
            });

            console.log("Chat finished and messages cleared.");
        } catch (err) {
            console.error("Failed to finish chat:", err);
        }
    };

    return (
        <div className="main-grid">
            <h1 className="chat-title">CHAT</h1>
            <div className="chat-grid">
                {messages.map((msg, index) => (
                    <div
                        key={index}
                        className="message-wrapper"
                        style={{ alignItems: msg.sender === "client" ? "flex-end" : "flex-start" }}
                    >
                        <div className={`sender-label ${msg.sender}`}>
                            {msg.sender === "client" ? "You" : "Admin"}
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
                    onKeyDown={e => {
                        if (e.key === "Enter") handleSend();
                    }}
                />
                <button className="send-button" onClick={handleSend}>
                    <img src="/send.png" alt="Send" />
                </button>
            </div>

            {canSend && (
                <div className="chat-finish-wrapper">
                    <button className="finish-button" onClick={handleFinishChat}>FINISH CHAT</button>
                </div>
            )}
        </div>
    );
}
