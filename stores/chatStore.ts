import { create } from 'zustand';
import { ChatMessage, Conversation } from '@/types';
import * as db from '@/services/database';
import { claudeService, detectCrisis, CRISIS_RESPONSE } from '@/services/claude';
import { useMoodStore } from './moodStore';

interface ChatState {
  conversations: Conversation[];
  currentConversationId: string | null;
  messages: ChatMessage[];
  isLoading: boolean;
  isSending: boolean;
  error: string | null;
  showCrisisAlert: boolean;

  // Actions
  loadConversations: () => Promise<void>;
  createConversation: () => Promise<Conversation>;
  selectConversation: (id: string) => Promise<void>;
  sendMessage: (content: string) => Promise<void>;
  deleteConversation: (id: string) => Promise<void>;
  dismissCrisisAlert: () => void;
  clearError: () => void;
}

export const useChatStore = create<ChatState>((set, get) => ({
  conversations: [],
  currentConversationId: null,
  messages: [],
  isLoading: false,
  isSending: false,
  error: null,
  showCrisisAlert: false,

  loadConversations: async () => {
    set({ isLoading: true, error: null });
    try {
      const conversations = await db.getConversations();
      set({ conversations, isLoading: false });

      // Auto-select most recent conversation if exists
      if (conversations.length > 0 && !get().currentConversationId) {
        await get().selectConversation(conversations[0].id);
      }
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false });
    }
  },

  createConversation: async () => {
    set({ error: null });
    try {
      const conversation = await db.createConversation();
      set((state) => ({
        conversations: [conversation, ...state.conversations],
        currentConversationId: conversation.id,
        messages: [],
      }));
      return conversation;
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    }
  },

  selectConversation: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const messages = await db.getChatMessages(id);
      set({
        currentConversationId: id,
        messages,
        isLoading: false,
      });
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false });
    }
  },

  sendMessage: async (content) => {
    const { currentConversationId, messages } = get();

    if (!currentConversationId) {
      // Create new conversation if none exists
      const conversation = await get().createConversation();
      set({ currentConversationId: conversation.id });
    }

    const conversationId = get().currentConversationId!;
    set({ isSending: true, error: null });

    // Check for crisis keywords
    const isCrisis = detectCrisis(content);

    try {
      // Add user message to database and state
      const userMessage = await db.addChatMessage({
        conversationId,
        role: 'user',
        content,
        createdAt: Date.now(),
        flaggedCrisis: isCrisis,
      });

      set((state) => ({
        messages: [...state.messages, userMessage],
      }));

      // If crisis detected, show alert and use crisis response
      if (isCrisis) {
        set({ showCrisisAlert: true });

        const assistantMessage = await db.addChatMessage({
          conversationId,
          role: 'assistant',
          content: CRISIS_RESPONSE,
          createdAt: Date.now(),
          flaggedCrisis: true,
        });

        set((state) => ({
          messages: [...state.messages, assistantMessage],
          isSending: false,
        }));

        return;
      }

      // Get recent moods for context
      const recentMoods = useMoodStore.getState().moods.slice(0, 7);

      // Send to Claude
      const response = await claudeService.sendMessage(
        content,
        get().messages.filter(m => m.conversationId === conversationId),
        recentMoods
      );

      // Add assistant response
      const assistantMessage = await db.addChatMessage({
        conversationId,
        role: 'assistant',
        content: response,
        createdAt: Date.now(),
        flaggedCrisis: false,
      });

      set((state) => ({
        messages: [...state.messages, assistantMessage],
        isSending: false,
      }));

      // Update conversation title if this is the first exchange
      if (messages.length === 0) {
        const title = content.slice(0, 50) + (content.length > 50 ? '...' : '');
        set((state) => ({
          conversations: state.conversations.map((c) =>
            c.id === conversationId ? { ...c, title } : c
          ),
        }));
      }
    } catch (error) {
      set({
        error: (error as Error).message,
        isSending: false,
      });
    }
  },

  deleteConversation: async (id) => {
    set({ error: null });
    try {
      await db.deleteConversation(id);
      set((state) => ({
        conversations: state.conversations.filter((c) => c.id !== id),
        currentConversationId:
          state.currentConversationId === id ? null : state.currentConversationId,
        messages: state.currentConversationId === id ? [] : state.messages,
      }));
    } catch (error) {
      set({ error: (error as Error).message });
    }
  },

  dismissCrisisAlert: () => {
    set({ showCrisisAlert: false });
  },

  clearError: () => {
    set({ error: null });
  },
}));
