// types/chat.ts
export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp?: Date;
}

export interface ChatConversation {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: Date;
  updatedAt: Date;
}
