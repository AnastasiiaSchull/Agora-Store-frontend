"use client";

import { useEffect, useState, useRef } from "react";
import * as signalR from "@microsoft/signalr";
import "@/styles/chat-client.css";
import Swal from "sweetalert2";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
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

    const clientName = "client";
    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

    const locale = useTranslations("Chat");
    const pathname = usePathname();
    const currentLocale = pathname.split("/")[1];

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
                window.location.href = `https://agorastore.pp.ua/${currentLocale}`;
            });

            console.log("Chat was cleared by someone");
        });

        connect.on("ChatStatusChanged", (canChat: boolean) => {
            setCanSend(canChat);
        });

        connect.on("ReceiveImage", (image) => {
            setMessages(prev => [...prev, {
                sender: image.sender,
                text: `<img src="${image.base64Image}" alt="${image.fileName}" style="max-width: 200px;" />`,
                timestamp: new Date(image.timestamp).toLocaleString()
            }]);
        });

        Swal.fire({
            title: locale("chatImportant"),
            text: locale("chatWarning"),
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
            if (isUploadingRef.current) return;
            connectionRef.current?.invoke("UserLeftChat").catch(err => console.error(err));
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

    const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file || !connectionRef.current) {
            console.log("No file or no connection");
            return;
        }

        isUploadingRef.current = true;
        console.log(`Selected file: ${file.name} (${file.size} bytes)`);

        const reader = new FileReader();

        reader.onload = async () => {
            const base64 = reader.result?.toString();
            console.log(`Base64 generated: ${base64?.substring(0, 30)}...`);
            if (!base64) {
                console.log("No base64 generated");
                return;
            }

            try {
                console.log("Invoking SendImage on SignalR...");
                await connectionRef.current?.invoke("SendImage", {
                    base64Image: base64,
                    fileName: file.name,
                    contentType: file.type,
                    sender: clientName,
                    timestamp: new Date().toISOString()
                });
                console.log("SendImage invoke done");
            } catch (err) {
                console.error("Failed to send image:", err);
            }
        };

        reader.onerror = (err) => {
            console.error("FileReader error:", err);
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
                window.location.href = `https://agorastore.pp.ua/${currentLocale}`;
            });

            console.log("Chat finished and messages cleared.");
        } catch (err) {
            console.error("Failed to finish chat:", err);
        }
    };

    return (
        <div className="main-grid">
            <h1 className="chat-title">{locale("chat")}</h1>
            <div className="chat-grid">
                {messages.map((msg, index) => (
                    <div
                        key={index}
                        className="message-wrapper"
                        style={{ alignItems: msg.sender === "client" ? "flex-end" : "flex-start" }}
                    >
                        <div className={`sender-label ${msg.sender}`}>
                            {msg.sender === "client" ? locale("you") : locale("admin")}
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
                    className="chat-input"
                    placeholder={locale("ask")}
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
                    <button className="finish-button" onClick={handleFinishChat}>{locale("finishChat")}</button>
                </div>
            )}
        </div>
    );
}
