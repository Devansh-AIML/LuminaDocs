import React, { useState, useEffect, useRef } from 'react';
import { askQuestion } from '../../services/queryService';
import MessageBubble from './MessageBubble';
import MessageInput from './MessageInput';
import SourcePanel from './SourcePanel';

const ChatWindow = ({ document }) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sources, setSources] = useState([]);
  const endRef = useRef(null);

  useEffect(() => {
    setMessages([{ sender: 'ai', text: `Analyzing "${document.fileName}". Ask me anything!` }]);
    setSources([]);
  }, [document.id]);

  useEffect(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), [messages]);

  const handleSend = async (text) => {
    setMessages((prev) => [...prev, { sender: 'user', text }]);
    setLoading(true);
    try {
      const res = await askQuestion({ documentId: document.id, question: text, topK: 5 });
      setMessages((prev) => [...prev, { sender: 'ai', text: res.data.answer }]);
      setSources(res.data.sources);
    } catch (err) {
      setMessages((prev) => [...prev, { sender: 'ai', text: "Error fetching answer." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex w-100 h-100 bg-white">
      <div className="d-flex flex-column flex-grow-1">
        <div className="flex-grow-1 p-4 overflow-auto"><>{messages.map((m, i) => <MessageBubble key={i} message={m} />)}{loading && <div className="text-primary spinner-border spinner-border-sm m-3"></div>}<div ref={endRef} /></></div>
        <MessageInput onSend={handleSend} disabled={loading} />
      </div>
      <SourcePanel sources={sources} />
    </div>
  );
};
export default ChatWindow;