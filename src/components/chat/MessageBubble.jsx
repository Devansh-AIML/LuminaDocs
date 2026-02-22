import React from 'react';
const MessageBubble = ({ message }) => {
  const isUser = message.sender === 'user';
  return (
    <div className={`d-flex mb-3 ${isUser ? 'justify-content-end' : 'justify-content-start'}`}>
      <div className={`p-3 rounded-4 shadow-sm ${isUser ? 'bg-primary text-white' : 'bg-light text-dark border'}`} style={{ maxWidth: '75%', whiteSpace: 'pre-wrap' }}>
        <div className="fw-bold small mb-1 opacity-75"><i className={`bi ${isUser ? 'bi-person-fill' : 'bi-robot'} me-1`}></i> {isUser ? 'You' : 'AI'}</div>
        {message.text}
      </div>
    </div>
  );
};
export default MessageBubble;