// components/features/Chatbot.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import {
  MessageCircle,
  X,
  Send,
  Bot,
  User,
  Loader2,
  Sparkles,
  Trash2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/core/ui/button";
import { Input } from "@/components/core/ui/input";
import { ScrollArea } from "@/components/core/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/core/ui/avatar";
import { Badge } from "@/components/core/ui/badge";

interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp?: Date;
}

export default function Chatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      sender: "bot",
      text: "Bonjour ! Je suis AirGuard AI, votre assistant pour la qualité de l'air. Posez-moi vos questions sur la pollution, les prévisions ou les recommandations santé.",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Effet pour faire défiler vers le bas à chaque nouveau message
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: "user",
      text: userMessage,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      // Simulation d'une réponse IA (remplacez par votre API)
      setTimeout(() => {
        const botResponses = [
          `La qualité de l'air à Bissau est actuellement bonne avec un AQI de 42. Les niveaux de PM2.5 sont à 12 µg/m³, en dessous des recommandations de l'OMS.`,
          `Pour les personnes sensibles (asthmatiques, enfants, personnes âgées), je recommande d'éviter les activités prolongées à l'extérieur entre 12h et 16h lorsque l'ozone est au plus haut.`,
          `La pollution aux PM2.5 a montré une tendance à la baisse cette semaine, passant de 25 à 15 µg/m³ grâce aux précipitations.`,
          `Le dioxyde d'azote (NO2) peut causer des irritations respiratoires, augmenter les risques d'asthme et réduire la fonction pulmonaire. Les niveaux actuels sont acceptables.`,
          `Je vous recommande de consulter les prévisions horaires sur le tableau de bord pour planifier vos activités extérieures.`,
        ];

        const botMsg: ChatMessage = {
          id: (Date.now() + 1).toString(),
          sender: "bot",
          text: botResponses[Math.floor(Math.random() * botResponses.length)],
          timestamp: new Date(),
        };

        setMessages((prev) => [...prev, botMsg]);
        setLoading(false);
      }, 1500);

      // Pour une vraie API :
      // const res = await fetch("/api/chat", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({
      //     message: userMessage,
      //     history: messages.slice(-10) // Derniers 10 messages
      //   }),
      // });
      // const data = await res.json();
      // const botMsg: ChatMessage = {
      //   id: Date.now().toString(),
      //   sender: "bot",
      //   text: data.reply,
      //   timestamp: new Date()
      // };
      // setMessages((prev) => [...prev, botMsg]);
      // setLoading(false);
    } catch (error) {
      console.error("Erreur lors de l'envoi du message", error);
      const errorMsg: ChatMessage = {
        id: Date.now().toString(),
        sender: "bot",
        text: "Désolé, une erreur est survenue. Veuillez réessayer.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMsg]);
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: "1",
        sender: "bot",
        text: "Bonjour ! Je suis AirGuard AI, votre assistant pour la qualité de l'air. Posez-moi vos questions sur la pollution, les prévisions ou les recommandations santé.",
        timestamp: new Date(),
      },
    ]);
  };

  const formatTime = (date?: Date) => {
    if (!date) return "";
    return date.toLocaleTimeString("fr-FR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const suggestedQuestions = [
    "Qualité de l'air aujourd'hui ?",
    "Recommandations santé",
    "Prévisions pollution",
    "Niveaux PM2.5 actuels",
  ];

  return (
    <>
      {/* Bouton flottant */}
      <div className="fixed bottom-6 right-6 z-50">
        {!isOpen && (
          <Button
            onClick={() => setIsOpen(true)}
            className="h-14 w-14 rounded-full bg-linear-to-br from-primary to-primary/80 shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300 group"
            size="icon"
          >
            <MessageCircle className="h-6 w-6 group-hover:scale-110 transition-transform" />
            <span className="absolute -top-2 -right-2 flex h-6 w-6">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-6 w-6 bg-green-500 items-center justify-center">
                <Sparkles className="h-3 w-3" />
              </span>
            </span>
          </Button>
        )}
      </div>

      {/* Fenêtre du chatbot */}
      {isOpen && (
        <div
          className={cn(
            "fixed right-6 z-50 transition-all duration-300",
            isMinimized ? "bottom-6" : "bottom-24"
          )}
        >
          {!isMinimized ? (
            <div className="z-1000 w-96 h-[600px] chatBox border rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-10 duration-300">
              {/* En-tête */}
              <div className="bg-linear-to-r from-primary/10 to-primary/5 border-b p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Avatar className="h-10 w-10 bg-linear-to-br from-primary to-primary/70">
                        <AvatarFallback className="bg-transparent">
                          <Bot className="h-5 w-5" />
                        </AvatarFallback>
                      </Avatar>
                      <span className="absolute -bottom-1 -right-1 h-4 w-4 bg-green-500 rounded-full border-2 border-background"></span>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg flex items-center gap-2">
                        AirGuard AI
                        <Badge variant="outline" className="text-xs py-0 h-5">
                          <Sparkles className="h-3 w-3 mr-1" />
                          IA
                        </Badge>
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        Assistant qualité de l'air
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setIsMinimized(true)}
                      className="h-8 w-8"
                    >
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setIsOpen(false)}
                      className="h-8 w-8"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Zone de messages */}
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={cn(
                        "flex gap-3 group",
                        message.sender === "user"
                          ? "justify-end"
                          : "justify-start"
                      )}
                    >
                      {message.sender === "bot" && (
                        <Avatar className="h-8 w-8 mt-1">
                          <AvatarFallback className="bg-primary/10 text-primary">
                            <Bot className="h-4 w-4" />
                          </AvatarFallback>
                        </Avatar>
                      )}

                      <div className="max-w-[85%]">
                        <div
                          className={cn(
                            "rounded-2xl px-4 py-3",
                            message.sender === "user"
                              ? "bg-primary text-primary-foreground rounded-tr-none"
                              : "bg-muted rounded-tl-none"
                          )}
                        >
                          <div className="prose prose-sm dark:prose-invert max-w-none">
                            {message.text.split("\n").map((line, i) => (
                              <p key={i} className="mb-1 last:mb-0">
                                {line}
                              </p>
                            ))}
                          </div>
                        </div>

                        <div
                          className={cn(
                            "text-xs mt-1 px-1",
                            message.sender === "user"
                              ? "text-right text-muted-foreground"
                              : "text-muted-foreground"
                          )}
                        >
                          {formatTime(message.timestamp)}
                        </div>
                      </div>

                      {message.sender === "user" && (
                        <Avatar className="h-8 w-8 mt-1">
                          <AvatarFallback className="bg-secondary">
                            <User className="h-4 w-4" />
                          </AvatarFallback>
                        </Avatar>
                      )}
                    </div>
                  ))}

                  {loading && (
                    <div className="flex gap-3">
                      <Avatar className="h-8 w-8 mt-1">
                        <AvatarFallback className="bg-primary/10 text-primary">
                          <Bot className="h-4 w-4" />
                        </AvatarFallback>
                      </Avatar>
                      <div className="bg-muted rounded-2xl rounded-tl-none px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span className="text-muted-foreground">
                            AirGuard réfléchit...
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>

              {/* Suggestions rapides */}
              {messages.length <= 2 && (
                <div className="px-4 pb-3">
                  <div className="text-xs text-muted-foreground mb-2">
                    Questions rapides :
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {suggestedQuestions.map((question, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        className="text-xs h-auto py-1.5 px-3 rounded-full"
                        onClick={() => {
                          setInput(question);
                          setTimeout(() => {
                            const inputEl = document.querySelector(
                              'input[placeholder*="message"]'
                            ) as HTMLInputElement;
                            if (inputEl) inputEl.focus();
                          }, 100);
                        }}
                      >
                        {question}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {/* Zone de saisie */}
              <div className="border-t p-4">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSend();
                  }}
                  className="flex gap-2"
                >
                  <div className="flex-1 relative">
                    <Input
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="Posez votre question sur la qualité de l'air..."
                      className="pr-10"
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey && !loading) {
                          e.preventDefault();
                          handleSend();
                        }
                      }}
                      disabled={loading}
                    />
                    {input && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute right-2 top-1/2 -translate-y-1/2 h-6 w-6"
                        onClick={() => setInput("")}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                  <Button
                    type="submit"
                    size="icon"
                    disabled={!input.trim() || loading}
                    className="shrink-0"
                  >
                    {loading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                  </Button>
                </form>

                <div className="flex justify-between items-center mt-3">
                  <div className="text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Sparkles className="h-3 w-3" />
                      Réponses basées sur les données AirGuard
                    </span>
                  </div>

                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    onClick={clearChat}
                    title="Effacer la conversation"
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            // Fenêtre minimisée
            <Button
              onClick={() => setIsMinimized(false)}
              className="h-14 w-14 rounded-full bg-linear-to-br from-primary to-primary/80 shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300 group"
              size="icon"
            >
              <MessageCircle className="h-6 w-6 group-hover:scale-110 transition-transform" />
              <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-green-500 flex items-center justify-center">
                <span className="text-xs font-bold">{messages.length}</span>
              </span>
            </Button>
          )}
        </div>
      )}
    </>
  );
}
