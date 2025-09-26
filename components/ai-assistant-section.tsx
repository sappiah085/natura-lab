"use client";
import type React from "react";
import { useEffect, useRef, useState } from "react";
import { useDashboardStore } from "@/hooks/use-dashboard-store";
import { Bot, Send, User } from "lucide-react";
import { generateMockResponse } from "@/lib/utils";

interface ChatMessage {
  id: string;
  type: "user" | "assistant";
  content: string;
  timestamp: Date;
  suggestedActions?: string[];
}

export function AIAssistantSection() {
  const { setSelectedBrand, setSelectedCategory, setViewMode } =
    useDashboardStore();
  const messageBoxRef = useRef<HTMLDivElement | null>(null);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      type: "assistant",
      content:
        'Hello! I\'m BrandAI, your sales analytics assistant. I can help you analyze trends, filter data, and provide insights. Try asking me something like "Show me Brand A trends" or "What\'s the best performing category?"',
      timestamp: new Date(),
      suggestedActions: [
        "Show me Brand A trends",
        "What's the best performing category?",
        "Compare Fitness vs Recovery sales",
        "Show week-over-week growth",
      ],
    },
  ]);

  //scroll new messages into view
  useEffect(() => {
    if (!messageBoxRef.current) return;
    messageBoxRef.current.scrollTop = messageBoxRef.current.scrollHeight;
  }, [messageBoxRef, messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      type: "user",
      content: input,
      timestamp: new Date(),
    };

    // Generate mock AI response based on input
    const aiResponse = generateMockResponse(
      input,
      setSelectedBrand,
      setSelectedCategory,
      setViewMode,
    );
    const assistantMessage: ChatMessage = {
      id: crypto.randomUUID(),
      type: "assistant",
      content: aiResponse.content,
      timestamp: new Date(),
      suggestedActions: aiResponse.actions,
    };

    setMessages((prev) => [...prev, userMessage, assistantMessage]);
    setInput("");

    // Execute any suggested filter changes
    if (aiResponse.filterActions) {
      aiResponse.filterActions.forEach((action) => action());
    }
  };

  const handleSuggestedAction = (action: string) => {
    setInput(action);
  };

  return (
    <div className="bg-gray-400/10 p-4 py-9 rounded-md flex-col gap-3">
      <div className="flex items-center gap-2 font-bold">
        BrandAI Assistant
        <div className="ml-2 bg-black/10 p-1 rounded-sm px-3 text-xs">
          AI-Powered
        </div>
      </div>
      <p className="text-sm text-muted-foreground pb-4">
        Ask questions about your sales data and get intelligent insights
      </p>

      <div>
        <div className="space-y-4">
          {/* Chat Messages */}
          <div
            ref={messageBoxRef}
            className="h-[600px] overflow-y-auto space-y-3 p-4 bg-muted/30 rounded-lg"
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${
                  message.type === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`flex gap-2 max-w-[80%] ${
                    message.type === "user" ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  <div
                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                      message.type === "user"
                        ? "bg-white text-primary-foreground"
                        : "bg-black text-white"
                    }`}
                  >
                    {message.type === "user" ? (
                      <User className="h-4 w-4" />
                    ) : (
                      <Bot className="h-4 w-4" />
                    )}
                  </div>
                  <div
                    className={`rounded-lg p-3 ${
                      message.type === "user"
                        ? "bg-black text-white"
                        : "bg-white border"
                    }`}
                  >
                    <p className="text-sm">{message.content}</p>
                    <p className="text-xs opacity-70 mt-1">
                      {message.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Suggested Actions */}
          {messages.length > 0 &&
            messages[messages.length - 1].suggestedActions && (
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">
                  Suggested questions:
                </p>
                <div className="flex flex-wrap gap-2">
                  {messages[messages.length - 1].suggestedActions!.map(
                    (action, index) => (
                      <button
                        key={index * 1}
                        onClick={() => handleSuggestedAction(action)}
                        className="text-xs border p-2 rounded-sm cursor-pointer"
                      >
                        {action}
                      </button>
                    ),
                  )}
                </div>
              </div>
            )}

          {/* Input Form */}
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask BrandAI: e.g., 'Show me Brand A trends'"
              className="flex-1 bg-white p-2 border rounded-md"
            />
            <button
              className="bg-black text-white p-3 grid place-items-center rounded-sm disabled:opacity-35 disabled:cursor-not-allowed"
              type="submit"
              disabled={!input.trim()}
            >
              <Send className="h-4 w-4" />
            </button>
          </form>

          {/* AI Capabilities Info */}
          <div className="mt-4 p-3 bg-accent rounded-lg">
            <h4 className="font-medium text-sm mb-2">
              AI/MCP Integration Capabilities
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-muted-foreground">
              <div>• Natural language data queries</div>
              <div>• Automated trend analysis</div>
              <div>• Predictive sales forecasting</div>
              <div>• Anomaly detection</div>
              <div>• Dynamic dashboard filtering</div>
              <div>• Custom report generation</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
