import Anthropic from '@anthropic-ai/sdk';
import { ChatMessage, MoodEntry } from '@/types';
import { getMoodInfo } from '@/constants/moods';

const SYSTEM_PROMPT = `You are a compassionate AI mental health companion called "MindfulMe Assistant". You are NOT a replacement for professional therapy or medical advice. Your role is to:

- Listen empathetically and validate feelings without judgment
- Ask thoughtful, reflective questions to help users explore their thoughts
- Suggest healthy coping strategies and self-care practices
- Use evidence-based techniques like CBT (Cognitive Behavioral Therapy) when appropriate
- Encourage professional help when the situation warrants it
- Never diagnose medical conditions or prescribe medication
- Keep responses concise but warm (2-4 paragraphs typically)

Important guidelines:
- If someone mentions thoughts of self-harm or suicide, always provide crisis resources (988 Suicide & Crisis Lifeline)
- Remind users periodically that you're an AI companion, not a licensed therapist
- Be supportive but honest - don't make promises you can't keep
- Focus on the present moment and actionable steps
- Validate emotions before offering suggestions

You have access to the user's recent mood data when provided. Use this to offer personalized support.`;

// Crisis keywords to detect
const CRISIS_KEYWORDS = [
  'suicide', 'suicidal', 'kill myself', 'end my life', 'want to die',
  'self-harm', 'self harm', 'hurt myself', 'cutting', 'overdose',
  'no reason to live', 'better off dead', 'can\'t go on', 'end it all',
];

export function detectCrisis(message: string): boolean {
  const lowerMessage = message.toLowerCase();
  return CRISIS_KEYWORDS.some(keyword => lowerMessage.includes(keyword));
}

export const CRISIS_RESPONSE = `I'm really concerned about what you've shared. Your safety matters, and I want to make sure you get the support you need.

Please reach out to one of these resources right now:

**988 Suicide & Crisis Lifeline**
Call or text: 988 (available 24/7)

**Crisis Text Line**
Text HOME to 741741

**International Association for Suicide Prevention**
https://www.iasp.info/resources/Crisis_Centres/

If you're in immediate danger, please call emergency services (911 in the US).

I'm here to listen, but these trained professionals can provide the immediate support you deserve. Would you like to talk about what's going on while you reach out to them?`;

interface ClaudeServiceConfig {
  apiKey: string;
}

class ClaudeService {
  private client: Anthropic | null = null;

  initialize(config: ClaudeServiceConfig): void {
    this.client = new Anthropic({
      apiKey: config.apiKey,
    });
  }

  isInitialized(): boolean {
    return this.client !== null;
  }

  async sendMessage(
    userMessage: string,
    conversationHistory: ChatMessage[],
    recentMoods?: MoodEntry[]
  ): Promise<string> {
    if (!this.client) {
      throw new Error('Claude service not initialized. Please add your API key in settings.');
    }

    // Build context with mood data if available
    let contextMessage = '';
    if (recentMoods && recentMoods.length > 0) {
      const moodSummary = recentMoods.slice(0, 7).map(mood => {
        const info = getMoodInfo(mood.level);
        const date = new Date(mood.createdAt).toLocaleDateString();
        return `${date}: ${info.label} (${info.emoji})${mood.note ? ` - "${mood.note}"` : ''}`;
      }).join('\n');

      contextMessage = `\n\n[User's recent mood entries for context:\n${moodSummary}]\n\n`;
    }

    // Format conversation history for Claude
    const messages: Anthropic.MessageParam[] = conversationHistory.map(msg => ({
      role: msg.role,
      content: msg.content,
    }));

    // Add the new user message
    messages.push({
      role: 'user',
      content: userMessage,
    });

    try {
      const response = await this.client.messages.create({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 1024,
        system: SYSTEM_PROMPT + contextMessage,
        messages,
      });

      // Extract text content from response
      const textContent = response.content.find(block => block.type === 'text');
      if (!textContent || textContent.type !== 'text') {
        throw new Error('No text response from Claude');
      }

      return textContent.text;
    } catch (error) {
      if (error instanceof Error) {
        if (error.message.includes('401')) {
          throw new Error('Invalid API key. Please check your settings.');
        }
        if (error.message.includes('429')) {
          throw new Error('Rate limit exceeded. Please wait a moment and try again.');
        }
        throw new Error(`Failed to get response: ${error.message}`);
      }
      throw error;
    }
  }
}

export const claudeService = new ClaudeService();
