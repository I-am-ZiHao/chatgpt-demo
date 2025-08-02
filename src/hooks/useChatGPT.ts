import { useState } from 'react';
import OpenAI from 'openai';
import type { Message } from '../type/Message';

const client = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true, // Required for browser usage
});

export function useChatGPT() {
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async (userMessage: string): Promise<Message> => {
    setIsLoading(true);

    try {
      // Mock API call - uncomment below for real API
      const response = await client.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [{ role: 'user', content: userMessage }],
      });

      // Mock response
      // return new Promise((resolve) => {
      //     setTimeout(() => {
      //         const responses = [
      //             "That's an interesting question! Let me think about that...",
      //             "I understand what you're asking. Here's what I think...",
      //             "Great question! Based on my knowledge, I would say...",
      //             "I'm glad you asked that. Let me provide you with some insights...",
      //             "That's a good point. Here's my perspective on this...",
      //             "I appreciate your question. Let me break this down for you...",
      //             "That's a complex topic. Let me explain it this way...",
      //             "I see what you mean. Here's what I can tell you about that...",
      //             "Interesting perspective! Let me add my thoughts...",
      //             "That's a great observation. Here's what I think about this..."
      //         ];

      //         const randomResponse = responses[Math.floor(Math.random() * responses.length)];

      //         const aiMessage: Message = {
      //             content: randomResponse,
      //             role: 'AI'
      //         };

      //         setIsLoading(false);
      //         resolve(aiMessage);
      //     }, 1500); // 1.5 second delay to simulate API call
      // });

      // Real API response - uncomment when ready
      const aiMessage: Message = {
        content:
          response.choices[0]?.message.content ||
          "Sorry, I couldn't generate a response.",
        role: 'AI',
      };

      return aiMessage;
    } catch (error) {
      console.error('Error calling ChatGPT API:', error);

      // Fallback response in case of API error
      const fallbackMessage: Message = {
        content: 'Sorry, I encountered an error. Please try again later.',
        role: 'AI',
      };

      return fallbackMessage;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    sendMessage,
    isLoading,
  };
}
