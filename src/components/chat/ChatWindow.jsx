import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Smile, Send, MoreHorizontal, Image, FileText, ArrowLeft } from "lucide-react";
import MessageBubble from "./MessageBubble.jsx";

export default function ChatWindow({ conversation, messages, onSend, onUpload, inputValue, setInputValue, isTyping, onBack }) {
  const messageEndRef = useRef(null);

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, conversation]);

  if (!conversation) {
    return (
      <div className="flex h-full items-center justify-center rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/40">
        <p className="text-sm text-slate-600">Select a conversation to start chatting.</p>
      </div>
    );
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="flex h-full flex-col rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/40"
    >
      <div className="mb-6 flex flex-col gap-4 rounded-[1.75rem] bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          {onBack ? (
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-emerald-300 lg:hidden"
              onClick={onBack}
            >
              <ArrowLeft size={20} />
            </button>
          ) : null}
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-700/90">{conversation.tag}</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-950">{conversation.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{conversation.subtitle}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-sm text-slate-600">
          <span className={`inline-flex items-center gap-2 rounded-full px-3 py-2 ${conversation.online ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
            <span className="h-2.5 w-2.5 rounded-full bg-current" />
            {conversation.online ? "Online" : "Offline"}
          </span>
          <button className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-slate-700 transition hover:border-emerald-300">
            <MoreHorizontal size={16} />
            Info
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-1">
        <div className="space-y-4">
          {messages.map((message) => (
            <div key={message.id} className={message.sender === "me" ? "flex justify-end" : "flex justify-start"}>
              <MessageBubble message={message} isMine={message.sender === "me"} />
            </div>
          ))}
          {isTyping ? (
            <div className="flex justify-start">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="rounded-[2rem] bg-slate-100 px-4 py-3 text-sm text-slate-600"
              >
                {conversation.typingLabel}
              </motion.div>
            </div>
          ) : null}
          <div ref={messageEndRef} />
        </div>
      </div>

      <div className="mt-6 rounded-[2rem] border border-slate-200 bg-slate-50 p-4 shadow-sm shadow-slate-200/40">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label htmlFor="message-input" className="sr-only">Message</label>
          <input
            id="message-input"
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            placeholder="Type a message..."
            className="flex-1 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-300"
          />
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="rounded-full bg-white p-3 text-slate-700 transition hover:bg-slate-100" onClick={() => onUpload("photo.jpg")}> 
              <Image size={18} />
            </button>
            <button type="button" className="rounded-full bg-white p-3 text-slate-700 transition hover:bg-slate-100" onClick={() => onUpload("document.pdf")}> 
              <FileText size={18} />
            </button>
            <button type="button" className="rounded-full bg-white p-3 text-slate-700 transition hover:bg-slate-100"> 
              <Smile size={18} />
            </button>
            <button
              type="button"
              onClick={onSend}
              className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600"
            >
              <Send size={16} />
              Send
            </button>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
