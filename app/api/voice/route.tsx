import { google } from "@ai-sdk/google";
import { generateObject } from "ai";
import { z } from "zod";

export const runtime = "edge";

const model = google("models/gemini-2.5-flash"); // adjust model if needed

export async function POST(request: Request) {
    const formData = await request.formData();
    const audio = formData.get("audio") as File;
    const audioBuffer = await audio.arrayBuffer();
    if (!audio) {
        return new Response("No audio provided", { status: 400 });
    }

    const result = await generateObject({
        model,
        schema: z.object({
        title: z.string(),
        description: z.string(),
        intent: z.string(),
        sentiment: z.enum(["positive", "neutral", "negative"]),
        }),
        messages: [
        {
            role: "user",
            content: [
                { 
                    type: 'text', 
                    text: `
                        Analyze the voice message. 
                        Return ONLY the JSON according to the schema.
                    `
                },
                {
                    type: 'file',
                    mediaType: 'audio/mpeg',
                    data: audioBuffer,
                },
            ],
        },
        ],
    });

    return Response.json(result.object);
}
