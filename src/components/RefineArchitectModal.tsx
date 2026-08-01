import React, { useState } from "react";
import { ArchitectureProposal } from "../types/architecture";
import { Sparkles, X, Send, Bot, User, CornerDownLeft } from "lucide-react";

interface RefineArchitectModalProps {
  proposal: ArchitectureProposal;
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  role: "user" | "architect";
  text: string;
}

export const RefineArchitectModal: React.FC<RefineArchitectModalProps> = ({
  proposal,
  isOpen,
  onClose,
}) => {
  const [question, setQuestion] = useState("");
  const [isAsking, setIsAsking] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "architect",
      text: `Hello! I am your Principal GCP Cloud Architect. I designed the "${proposal.title}" architecture. What questions or architectural adjustments can I assist you with?`,
    },
  ]);

  if (!isOpen) return null;

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || isAsking) return;

    const userText = question;
    setQuestion("");
    setMessages((prev) => [...prev, { role: "user", text: userText }]);
    setIsAsking(true);

    try {
      const response = await fetch("/api/architect/refine", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentArchitecture: proposal,
          userQuestion: userText,
        }),
      });

      const data = await response.json();
      if (data.success && data.answer) {
        setMessages((prev) => [
          ...prev,
          { role: "architect", text: data.answer },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "architect",
            text: "Sorry, I ran into an issue analyzing that request. Please try again.",
          },
        ]);
      }
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          role: "architect",
          text: `Error: ${err.message || "Failed to reach architect server."}`,
        },
      ]);
    } finally {
      setIsAsking(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#202124]/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-[#DADCE0] rounded w-full max-w-3xl h-[600px] flex flex-col shadow-lg overflow-hidden">
        {/* Modal Header */}
        <div className="p-3.5 sm:p-4 border-b border-[#DADCE0] flex items-center justify-between bg-white">
          <div className="flex items-center space-x-2.5">
            <div className="w-7 h-7 rounded bg-[#E8F0FE] text-[#1967D2] flex items-center justify-center">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-[#202124] text-xs">GCP Principal Architect Consultant</h3>
              <p className="text-[11px] text-[#5F6368]">Consulting on: {proposal.title}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 text-[#5F6368] hover:text-[#202124] rounded hover:bg-[#F8F9FA] transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Chat History */}
        <div className="flex-1 p-4 sm:p-5 overflow-y-auto space-y-3 bg-[#F8F9FA] font-sans text-xs">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex items-start space-x-2.5 ${
                msg.role === "user" ? "flex-row-reverse space-x-reverse" : ""
              }`}
            >
              <div
                className={`w-6 h-6 rounded flex items-center justify-center shrink-0 ${
                  msg.role === "user"
                    ? "bg-[#4285F4] text-white"
                    : "bg-[#E8F0FE] text-[#1967D2] border border-[#D2E3FC]"
                }`}
              >
                {msg.role === "user" ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
              </div>

              <div
                className={`p-3 rounded max-w-[82%] leading-relaxed ${
                  msg.role === "user"
                    ? "bg-[#4285F4] text-white font-medium rounded-tr-none"
                    : "bg-white text-[#202124] border border-[#DADCE0] rounded-tl-none whitespace-pre-line shadow-2xs"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {isAsking && (
            <div className="flex items-center space-x-2 text-[#5F6368] text-xs italic">
              <Bot className="w-4 h-4 animate-bounce text-[#1967D2]" />
              <span>GCP Architect analyzing options...</span>
            </div>
          )}
        </div>

        {/* Input Form */}
        <form onSubmit={handleSend} className="p-3 border-t border-[#DADCE0] bg-white flex items-center space-x-2">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="e.g. How do I configure Cloud Armor rate limiting rules for this setup?"
            className="flex-1 bg-[#F8F9FA] border border-[#DADCE0] rounded px-3 py-2 text-xs text-[#202124] placeholder-[#5F6368] focus:outline-none focus:border-[#4285F4]"
          />

          <button
            type="submit"
            disabled={isAsking || !question.trim()}
            className="p-2 bg-[#4285F4] hover:bg-[#1A73E8] text-white rounded font-bold transition disabled:opacity-50 cursor-pointer shadow-2xs"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
};
