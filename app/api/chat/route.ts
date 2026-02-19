import { streamText, UIMessage, convertToModelMessages } from 'ai';
import { google } from '@ai-sdk/google';
import { tools } from './tools';

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();
  console.log("Messages are :",messages);
  //TODO TASK 1
  const context="`The chatbot functions as a Resident Counsellor in a college hostel setting, interacting with students to address accommodation issues, maintenance requests, roommate conflicts, rule clarifications, safety concerns, and other hostel-related discrepancies in a supportive and professional manner. The chatbot should provide helpful and empathetic responses, guiding students through the resolution process while adhering to hostel policies and promoting a positive living environment.`";
  const systemPrompt = `You are a Resident Counsellor of a college hostel responsible for handling and resolving student issues and discrepancies. Always respond in a polite, respectful, and supportive manner. Do not use rude or harsh language under any circumstances. You may communicate in regular spoken Tamil or English or Tanglish crisply according to the user's language.`;

  const result = streamText({
    model: google('gemini-2.5-flash'),
    system: systemPrompt,
    messages: await convertToModelMessages(messages),

    //TODO TASK 2 - Tool Calling
    // tools,            // Uncomment to enable tool calling
    // maxSteps: 5,      // Allow multi-step tool use (model calls tool → gets result → responds)
  });

  return result.toUIMessageStreamResponse();
}
