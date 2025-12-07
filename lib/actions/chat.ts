"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
// import { auth } from "@clerk/nextjs/server"; // ou votre système d'authentification

// Récupérer les conversations de l'utilisateur
export async function getConversations(userId?: string) {
  try {
    const conversations = await prisma.conversation.findMany({
      where: {
        userId: userId || null,
        archived: false,
      },
      include: {
        messages: {
          orderBy: { createdAt: "asc" },
          take: 1, // Premier message pour le titre
        },
        _count: {
          select: { messages: true },
        },
      },
      orderBy: { updatedAt: "desc" },
      take: 20,
    });

    return conversations;
  } catch (error) {
    console.error("Erreur lors de la récupération des conversations:", error);
    return [];
  }
}

// Récupérer une conversation spécifique avec ses messages
export async function getConversation(conversationId: string) {
  try {
    const conversation = await prisma.conversation.findUnique({
      where: { id: conversationId },
      include: {
        messages: {
          orderBy: { createdAt: "asc" },
        },
      },
    });

    return conversation;
  } catch (error) {
    console.error("Erreur lors de la récupération de la conversation:", error);
    return null;
  }
}

// Créer une nouvelle conversation
export async function createConversation(
  userId?: string,
  initialMessage?: string
) {
  try {
    const conversation = await prisma.conversation.create({
      data: {
        userId: userId || null,
        title: initialMessage
          ? initialMessage.substring(0, 50) +
            (initialMessage.length > 50 ? "..." : "")
          : "Nouvelle conversation",
        messages: initialMessage
          ? {
              create: [
                {
                  role: "user",
                  content: initialMessage,
                },
              ],
            }
          : undefined,
      },
      include: {
        messages: true,
      },
    });

    revalidatePath("/chat");
    return conversation;
  } catch (error) {
    console.error("Erreur lors de la création de la conversation:", error);
    throw error;
  }
}

// Ajouter un message à une conversation
export async function addMessage({
  conversationId,
  role,
  content,
  metadata,
}: {
  conversationId: string;
  role: "user" | "assistant" | "system";
  content: string;
  metadata?: any;
}) {
  try {
    const message = await prisma.message.create({
      data: {
        conversationId,
        role,
        content,
        metadata,
        tokens: Math.ceil(content.length / 4), // Estimation basique
      },
    });

    // Mettre à jour la date de modification de la conversation
    await prisma.conversation.update({
      where: { id: conversationId },
      data: { updatedAt: new Date() },
    });

    revalidatePath(`/chat/${conversationId}`);
    return message;
  } catch (error) {
    console.error("Erreur lors de l'ajout du message:", error);
    throw error;
  }
}

// Archiver une conversation
export async function archiveConversation(conversationId: string) {
  try {
    await prisma.conversation.update({
      where: { id: conversationId },
      data: { archived: true },
    });

    revalidatePath("/chat");
    return { success: true };
  } catch (error) {
    console.error("Erreur lors de l'archivage de la conversation:", error);
    return { success: false, error };
  }
}

// Supprimer une conversation (soft delete)
export async function deleteConversation(conversationId: string) {
  try {
    await prisma.conversation.delete({
      where: { id: conversationId },
    });

    revalidatePath("/chat");
    return { success: true };
  } catch (error) {
    console.error("Erreur lors de la suppression de la conversation:", error);
    return { success: false, error };
  }
}

// Obtenir la réponse de l'IA (intégration avec votre backend ou API externe)
export async function getAIResponse(
  message: string,
  history: Array<{ role: string; content: string }>,
  conversationId?: string
) {
  try {
    // Appel à votre API IA ou service externe
    const response = await fetch(
      process.env.AI_API_URL || "http://localhost:5000/api/chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.AI_API_KEY}`,
        },
        body: JSON.stringify({
          message,
          history,
          conversationId,
          model: "gpt-4", // ou récupérer depuis la base de données
          temperature: 0.7,
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`API responded with status ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Erreur lors de l'appel à l'IA:", error);
    throw error;
  }
}
