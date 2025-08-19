"use client";

import { useEffect, useState, useRef } from "react";
import * as signalR from "@microsoft/signalr";
import "@/styles/admin-profile.css";
import AdminProfile from "@/components/pages/admin-profile/AdminProfile";
import Swal from "sweetalert2";
import { useTranslations } from "next-intl";
import axios from "axios";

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
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const isUploadingRef = useRef(false);

    const adminName = "admin";

    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

    const locale = useTranslations("Chat");

    useEffect(() => {
        const connect = new signalR.HubConnectionBuilder()
            .withUrl(`${baseUrl}/chatHub`, {
                skipNegotiation: true,
                transport: signalR.HttpTransportType.WebSockets
            })
            .configureLogging(signalR.LogLevel.Debug)
            .withAutomaticReconnect()
            .build();

        connect.on("ReceiveMessage", (sender, messageText, sentAt) => {
            if (sender !== "admin") {
                if (Notification.permission === "granted") {
                    new Notification(locale("newMessage"), {
                        body: messageText
                    });
                } else if (Notification.permission !== "denied") {
                    Notification.requestPermission().then(permission => {
                        if (permission === "granted") {
                            new Notification(locale("newMessage"), {
                                body: messageText
                            });
                        }
                    });
                }
            }

            setMessages(prev => [...prev, {
                sender,
                text: messageText,
                timestamp: new Date(sentAt).toLocaleString()
            }]);
        });

        connect.on("ChatCleared", () => {
            setMessages([]);

            Swal.fire({
                title: locale("chatFinished"),
                text: locale("chatCleared"),
                icon: "success",
                confirmButtonText: "OK"
            }).then(() => {
                window.location.reload();
            });

            console.log("Chat was cleared by someone");
        });

        connect.on("ChatStatusChanged", (canChat: boolean) => {
            setCanSend(canChat);
        });

        connect.on("ReceiveImage", (image) => {
            if (image.sender !== "admin") {
                if (Notification.permission === "granted") {
                    new Notification(locale("newImage"), {
                        body: `${locale("sentImage")}: ${image.fileName}`
                    });
                } else if (Notification.permission !== "denied") {
                    Notification.requestPermission().then(permission => {
                        if (permission === "granted") {
                            new Notification(locale("newImage"), {
                                body: `${locale("sentImage")}: ${image.fileName}`
                            });
                        }
                    });
                }
            }

            setMessages(prev => [...prev, {
                sender: image.sender,
                text: `<img src="${image.base64Image}" alt="${image.fileName}" style="max-width: 200px;" />`,
                timestamp: new Date(image.timestamp).toLocaleString()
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

    useEffect(() => {
        axios.get(`${baseUrl}/api/chat/can-admin-chat`)
            .then(res => setCanSend(res.data.canChat))
            .catch(err => console.error("Failed to fetch admin chat permission:", err));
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

    const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file || !connectionRef.current) return;

        isUploadingRef.current = true;

        const reader = new FileReader();
        reader.onload = async () => {
            const base64 = reader.result?.toString();
            if (!base64) return;

            try {
                await connectionRef.current?.invoke("SendImage", {
                    base64Image: base64,
                    fileName: file.name,
                    contentType: file.type,
                    sender: adminName,
                    timestamp: new Date().toISOString()
                });
            } catch (err) {
                console.error("Failed to send image:", err);
            }
        };
        reader.readAsDataURL(file);
    };

    const handleFinishChat = async () => {
        try {
            await axios.delete(`${baseUrl}/api/chat/clear`);

            setMessages([]);

            await connectionRef.current?.stop();

            Swal.fire({
                title: locale("chatFinished"),
                text: locale("chatCleared"),
                icon: "success",
                confirmButtonText: "OK"
            }).then(() => {
                window.location.reload();
            });

            console.log("Chat finished and messages cleared.");
        } catch (err) {
            console.error("Failed to finish chat:", err);
        }
    };

    return (
        <div className="page-container">
            <div className="sidebar2">
                <AdminProfile />
            </div>

            <div className="admin-content">
                <h1 className="chat-title">{locale("chat")}</h1>
                <div className="chat-grid">
                    {messages.map((msg, index) => (
                        <div
                            key={index}
                            className="message-wrapper"
                            style={{ alignItems: msg.sender === "admin" ? "flex-end" : "flex-start" }}
                        >
                            <div className={`sender-label ${msg.sender}`}>
                                {msg.sender === "admin" ? locale("you") : locale("client")}
                            </div>
                            <div className={`message message-${msg.sender}`}>
                                <div dangerouslySetInnerHTML={{ __html: msg.text }} />
                            </div>
                            <div className={`timestamp timestamp-${msg.sender}`}>
                                {msg.timestamp}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="chat-input-wrapper">
                    <input
                        type="file"
                        accept="image/*"
                        style={{ display: "none" }}
                        ref={fileInputRef}
                        onChange={handleFileUpload}
                    />
                    <button className="attach-button" onClick={() => fileInputRef.current?.click()}>
                        <img src="/attach_file.png" alt="Attach" />
                    </button>
                    <input
                        disabled={!canSend}
                        className="chat-input"
                        placeholder={canSend ? locale("ask") : locale("wait")}
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={e => { if (e.key === "Enter" && canSend) handleSend(); }}
                    />
                    <button className="send-button" onClick={handleSend} disabled={!canSend}>
                        <img src="/send.png" alt="Send" />
                    </button>
                </div>

                {canSend && (
                    <div className="chat-finish-wrapper">
                        <button className="finish-button" onClick={handleFinishChat}>{locale("finishChat")}</button>
                    </div>
                )}
            </div>
        </div>
    );
}
