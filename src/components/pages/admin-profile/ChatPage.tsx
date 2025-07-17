"use client";

import "@/styles/admin-profile.css";
import AdminProfile from "@/components/pages/admin-profile/AdminProfile";

export default function ChatPage() {
    const messages = [
        {
            sender: "admin",
            text: "Hello! How can I help you?",
            timestamp: "2025-07-05 15:32",
        },
        {
            sender: "client",
            text: "Hello! Payment doesn't work!",
            timestamp: "2025-07-05 15:33",
        },
        {
            sender: "admin",
            text: "Understood. I'll check it...",
            timestamp: "2025-07-05 15:34",
        },
        {
            sender: "client",
            text: "The cat darted across the kitchen floor, chasing a speck of dust only it could see. A sudden breeze rattled the windows, hinting at a storm on the way. He forgot his umbrella, but the rain somehow felt refreshing. Laughter echoed from the apartment above, briefly lifting the gloom. Beneath the streetlight, a moth fluttered in frantic circles.",
            timestamp: "2025-07-05 15:35",
        },
        {
            sender: "admin",
            text: "The cat darted across the kitchen floor, chasing a speck of dust only it could see. A sudden breeze rattled the windows, hinting at a storm on the way. He forgot his umbrella, but the rain somehow felt refreshing. Laughter echoed from the apartment above, briefly lifting the gloom. Beneath the streetlight, a moth fluttered in frantic circles.",
            timestamp: "2025-07-05 15:36",
        }
    ];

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
                    <input className="chat-input" placeholder="Ask anything" />
                    <button className="send-button" onClick={() => console.log("Send clicked")}>
                        <img src="/send.png" alt="Send" />
                    </button>
                </div>
            </div>
        </div>
    );
}
