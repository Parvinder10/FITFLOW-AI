import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Sparkles, Plus, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AICoach: React.FC = () => {
  const [messages, setMessages] = useState([
    { role: 'ai', content: "Hello! I'm your FitFlow AI coach. How can I help you crush your fitness goals today?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: 'ai', 
        content: "That sounds like a great plan! To optimize your performance, I recommend focusing on progressive overload and ensuring you're getting at least 0.8g of protein per lb of body weight. Would you like me to generate a specific macro breakdown for you?" 
      }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">AI Coaching Assistant</h2>
          <p className="text-gray-400">Personalized fitness advice powered by GPT-4o.</p>
        </div>
        <div className="flex -space-x-2">
          {[1,2,3].map(i => (
            <div key={i} className="w-8 h-8 rounded-full border-2 border-[#0a0a0a] bg-gray-800 flex items-center justify-center text-[10px] font-bold">
              U{i}
            </div>
          ))}
          <div className="w-8 h-8 rounded-full border-2 border-[#0a0a0a] bg-primary flex items-center justify-center text-[10px] font-bold text-white">
            +12
          </div>
        </div>
      </div>

      <div className="flex-1 glass overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <AnimatePresence initial={false}>
            {messages.map((msg, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex gap-3 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    msg.role === 'user' ? 'bg-primary text-white' : 'bg-white/10 text-primary border border-white/10'
                  }`}>
                    {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
                  </div>
                  <div className={`p-4 rounded-2xl ${
                    msg.role === 'user' 
                      ? 'bg-primary text-white rounded-tr-none' 
                      : 'bg-white/5 text-gray-200 border border-white/10 rounded-tl-none'
                  }`}>
                    <p className="text-sm leading-relaxed">{msg.content}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {isTyping && (
            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center border border-white/10">
                <Bot size={20} className="text-primary" />
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 rounded-tl-none flex gap-1 items-center">
                <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-6 bg-white/5 border-t border-white/10">
          <div className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask anything about your workout or diet..."
              className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 pl-14 pr-14 text-sm focus:outline-none focus:border-primary/50 transition-all"
            />
            <div className="absolute left-4 top-1/2 -translate-y-1/2 flex gap-2 text-gray-500">
              <button className="hover:text-primary transition-colors"><Plus size={20} /></button>
            </div>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-3 text-gray-500">
              <button className="hover:text-primary transition-colors"><ImageIcon size={20} /></button>
              <button 
                onClick={handleSend}
                className="bg-primary text-white p-1.5 rounded-lg hover:bg-secondary transition-all"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
          <div className="mt-4 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {['Create workout plan', 'Meal suggestions', 'Squat form help', 'Cardio tips'].map((chip) => (
              <button 
                key={chip}
                onClick={() => setInput(chip)}
                className="whitespace-nowrap px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400 hover:border-primary/50 hover:text-primary transition-all"
              >
                {chip}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AICoach;
