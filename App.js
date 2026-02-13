import React, { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [messages, setMessages] = useState([
    { id: 1, user: 'John', message: 'Hey, how are you?', timestamp: '10:30 AM' },
    { id: 2, user: 'You', message: 'I am doing great! How about you?', timestamp: '10:31 AM' },
    { id: 3, user: 'John', message: 'Awesome! Want to grab coffee?', timestamp: '10:32 AM' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  const autoResponses = [
    'That sounds great!',
    'I totally agree with you!',
    'That\'s awesome! 😊',
    'Tell me more about that!',
    'Haha, that\'s funny! 😄',
    'I couldn\'t agree more!',
    'That\'s interesting! What else?',
    'You\'re absolutely right!',
    'That made me laugh! 😂',
    'I love your energy! Keep it up!',
    'Absolutely, let\'s do it!',
    'That\'s the spirit!'
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      const newMessage = {
        id: messages.length + 1,
        user: 'You',
        message: inputValue,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prevMessages => [...prevMessages, newMessage]);
      setInputValue('');

      setTimeout(() => {
        const randomResponse = autoResponses[Math.floor(Math.random() * autoResponses.length)];
        const responseMessage = {
          id: messages.length + 2,
          user: 'John',
          message: randomResponse,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prevMessages => [...prevMessages, responseMessage]);
      }, 1000);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="App">
      <div className="chat-container">
        <div className="chat-header">
          <h1>Real-Time Chat Application</h1>
          <p>Online</p>
        </div>
        
        <div className="messages-container">
          {messages.map((msg) => (
            <div key={msg.id} className={`message ${msg.user === 'You' ? 'sent' : 'received'}`}>
              <div className="message-user">{msg.user}</div>
              <div className="message-content">{msg.message}</div>
              <div className="message-time">{msg.timestamp}</div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="input-container">
          <input
            type="text"
            placeholder="Type a message..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            className="message-input"
          />
          <button onClick={handleSendMessage} className="send-button">Send</button>
        </div>
      </div>
    </div>
  );
}

export default App;
