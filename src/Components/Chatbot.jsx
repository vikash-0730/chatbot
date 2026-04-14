import { useState, useRef, useEffect } from "react";
import styles from "./Chatbot.module.css";

const Chatbot = () => {
  const [message, setmessage] = useState([
    { sender: "bot", text: "Hello, How can I help you?" },
  ]);

  const [input, setinput] = useState("");
  const chatRef = useRef(null);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = input;

    // User message add
    setmessage((prev) => [...prev, { sender: "user", text: userMessage }]);

    setinput("");

    try {
      // 🔥 Backend API call
      const res = await fetch(
        "https://ai-chatbot-backend-n51d.onrender.com/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ message: userMessage }),
        },
      );

      const data = await res.json();

      // Bot response
      setmessage((prev) => [...prev, { sender: "bot", text: data.response }]);
    } catch (error) {
      // Error handling
      setmessage((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Server error, please try again later.",
        },
      ]);
    }
  };

  useEffect(() => {
    chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [message]);

  return (
    <div className={styles["chatbot-container"]}>
      <div className={styles["chat-header"]}>
        <h3>Chat Support</h3>
      </div>

      {/* Messages */}
      <div className={styles["chat-body"]} ref={chatRef}>
        {message.map((msg, index) => (
          <div
            key={index}
            className={`${styles.message} ${
              msg.sender === "bot" ? styles.bot : styles.user
            }`}
          >
            <p>{msg.text}</p>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className={styles["chat-footer"]}>
        <input
          type="text"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setinput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
};

export default Chatbot;
