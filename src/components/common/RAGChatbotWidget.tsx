import React, { useState } from 'react';
import { ChevronDownIcon } from '../../components/common/CustomIcons';

interface Message {
  id: string;
  sender: 'user' | 'bot';
  content: string;
}

export const RAGChatbotWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'bot',
      content: 'Hi! I\'m HackBot, your AI-powered assistant. Ask me anything about this hackathon\'s rules, schedule, judging criteria, or team formation. How can I help?'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      content: input
    };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        content: generateBotResponse(input)
      };
      setMessages(prev => [...prev, botMessage]);
      setIsLoading(false);
    }, 500);
  };

  const generateBotResponse = (question: string): string => {
    const lowerQuestion = question.toLowerCase();

    if (lowerQuestion.includes('deadline') || lowerQuestion.includes('when')) {
      return 'The registration deadline for Global AI Summit 2026 is June 25, 2026. The hackathon runs from June 20-28, 2026. Make sure to register before the deadline!';
    }
    if (lowerQuestion.includes('judge') || lowerQuestion.includes('rubric') || lowerQuestion.includes('criteria')) {
      return 'Projects are evaluated on: Innovation (20%), Technical Depth (25%), Scalability (20%), Impact (20%), and Presentation (15%). Each criterion is scored 0-10.';
    }
    if (lowerQuestion.includes('team') || lowerQuestion.includes('member') || lowerQuestion.includes('size')) {
      return 'Teams can have 2-5 members. You need at least one person each in Backend, Frontend, and one other specialty (AI/ML, Design, Cloud). Teams larger than max size will be auto-adjusted.';
    }
    if (lowerQuestion.includes('submit') || lowerQuestion.includes('submission')) {
      return 'Submissions include: Project name, GitHub repository link, demo link/video, PPT/presentation, and tech stack details. Submissions close on June 28, 2026 at 5 PM UTC.';
    }
    if (lowerQuestion.includes('help') || lowerQuestion.includes('question')) {
      return 'I can help with:\n• Hackathon schedule and deadlines\n• Team formation and member requirements\n• Judging criteria and evaluation process\n• Technical requirements\n• Problem statements\n\nWhat would you like to know?';
    }
    
    return 'Based on our hackathon documentation, that\'s a great question! For more specific details, please check the Full Hackathon Rules page or contact our organizer support team.';
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-40 p-4 rounded-full shadow-lg transition-all transform ${
          isOpen
            ? 'bg-violet-600 text-white'
            : 'bg-violet-600 hover:bg-violet-700 text-white hover:scale-110'
        }`}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      </button>

      {/* Chat Widget */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 bg-neutral-800 border border-neutral-700 rounded-2xl shadow-2xl flex flex-col z-40 max-h-96 md:max-h-[500px]">
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-violet-600 to-emerald-600 rounded-t-2xl flex items-center justify-between">
            <div>
              <h3 className="text-white font-bold">HackBot</h3>
              <p className="text-xs text-violet-100">AI-powered Hackathon Assistant</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:text-gray-200 transition-colors"
            >
              <ChevronDownIcon className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    message.sender === 'user'
                      ? 'bg-violet-600 text-white rounded-br-none'
                      : 'bg-neutral-700 text-neutral-200 rounded-bl-none'
                  }`}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-line">{message.content}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-neutral-700 text-neutral-200 px-4 py-2 rounded-lg rounded-bl-none">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-neutral-700 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask me something..."
              className="flex-1 px-3 py-2 bg-neutral-700 border border-neutral-600 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-violet-600 text-sm"
            />
            <button
              onClick={handleSendMessage}
              disabled={!input.trim() || isLoading}
              className="p-2 bg-violet-600 hover:bg-violet-700 disabled:bg-neutral-600 text-white rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
};
