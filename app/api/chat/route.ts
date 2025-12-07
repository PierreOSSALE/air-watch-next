// app/api/chat/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const { message, conversationId, history } = await request.json();

    // Optionnel: Enregistrer le message utilisateur dans la base de données
    if (conversationId) {
      await prisma.message.create({
        data: {
          conversationId,
          role: "user",
          content: message,
        },
      });
    }

    // Ici, vous pouvez appeler votre service IA
    // Pour l'instant, on retourne une réponse simulée
    const responses = [
      `Basé sur les dernières données, ${
        message.toLowerCase().includes("qualité")
          ? "la qualité de l'air est bonne aujourd'hui."
          : "je peux vous dire que les niveaux de pollution sont dans les normes."
      }`,
      `D'après notre base de données AirGuard, ${
        message.toLowerCase().includes("recommandation")
          ? "je recommande de limiter les activités extérieures en fin d'après-midi."
          : "les prévisions indiquent une amélioration pour demain."
      }`,
      `En analysant les tendances récentes, ${
        message.toLowerCase().includes("pollution")
          ? "les niveaux de PM2.5 ont diminué de 15% cette semaine."
          : "la situation reste stable dans votre région."
      }`,
    ];

    const reply = responses[Math.floor(Math.random() * responses.length)];

    // Optionnel: Enregistrer la réponse IA
    if (conversationId) {
      await prisma.message.create({
        data: {
          conversationId,
          role: "assistant",
          content: reply,
        },
      });
    }

    return NextResponse.json({
      reply,
      timestamp: new Date().toISOString(),
      sources: ["Données AirGuard", "Base de données AQI", "Prévisions météo"],
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Erreur lors du traitement de votre demande" },
      { status: 500 }
    );
  }
}
