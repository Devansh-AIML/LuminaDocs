import React, { useState } from 'react';
const MessageInput = ({ onSend, disabled }) => {
  const [text, setText] = useState('');
  const handleSend = (e) => {
    e.preventDefault();
    if (text.trim() && !disabled) { onSend(text); setText(''); }
  };
  return (
    <form onSubmit={handleSend} className="p-3 bg-white border-top">
      <div className="input-group">
        <input type="text" className="form-control rounded-pill rounded-end ps-4 border-primary shadow-none bg-light" placeholder="Ask a question..." value={text} onChange={(e) => setText(e.target.value)} disabled={disabled} />
        <button className="btn btn-primary rounded-pill rounded-start px-4" type="submit" disabled={disabled || !text.trim()}><i className="bi bi-send-fill"></i></button>
      </div>
    </form>
  );
};
export default MessageInput;