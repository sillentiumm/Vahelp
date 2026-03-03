import { defineStore } from 'pinia';
import type { ChatType, MessageType, UserType } from '@/types';

interface ChatState {
  chats: ChatType[];
  activeChatId: number | null;
}

function reviveDates(data: any): any {
  if (data && typeof data === 'object') {
    if ('timestamp' in data && typeof data.timestamp === 'string') {
      data.timestamp = new Date(data.timestamp);
    }
    for (const key in data) {
      if (typeof data[key] === 'object') {
        data[key] = reviveDates(data[key]);
      }
    }
  }
  return data;
}

export const useChatStore = defineStore('chat', {
  state: (): ChatState => ({
    chats: [],
    activeChatId: null,
  }),

  getters: {
    activeChat: (state): ChatType | null => {
      return state.chats.find(chat => chat.id === state.activeChatId) || null;
    },
  },

  actions: {
    async fetchUsers() {
      if (this.chats.length > 0) return;

      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      const users: UserType[] = await response.json();

      this.chats = users.slice(0, 5).map((user, index) => {
        const messagesCount = 5 + Math.floor(Math.random() * 20);
        const chat: ChatType = {
          id: user.id,
          user: {
            ...user,
            status: Math.random() > 0.5 ? 'online' : 'offline',
          },
          messages: this.generateMessages(user.name, messagesCount),
          unreadCount: messagesCount,
          lastMessage: '',
        };
        chat.lastMessage = chat.messages[chat.messages.length - 1]?.text || 'Сообщение';
        return chat;
      });
    },

    generateMessages(name: string, messagesCount: number): MessageType[] {
      const messages: MessageType[] = [];

      for (let i = 0; i < messagesCount; i++) {
        messages.push({
          id: `msg-${Date.now()}-${i}`,
          text: `Сообщение #${i + 1} с ${name}.`,
          sender: Math.random() > 0.5 ? 'me' : 'other',
          timestamp: new Date(Date.now() - (messagesCount - i) * 60000),
        });
      }

      return messages;
    },

    selectChat(id: number) {
      this.activeChatId = id;
      const chat = this.chats.find(chat => chat.id === id);
      if (chat) {
        chat.unreadCount = 0;
        chat.user.status = Math.random() > 0.5 ? 'online' : 'offline';
      }
    },

    sendMessage(message: MessageType) {
      const chat = this.chats.find(chat => chat.id === this.activeChatId);
      if (!chat) return;

      chat.messages.push(message);
      chat.lastMessage = message.text;

      setTimeout(() => {
        const reply: MessageType = {
          id: `msg-${Date.now()}`,
          text: 'Спасибо за сообщение!)',
          sender: 'other',
          timestamp: new Date(),
          isNew: true,
        };
        chat.messages.push(reply);
        chat.lastMessage = reply.text;
      }, 1000 + Math.random() * 1000);
    }, 

    readMessages() {
      const chat = this.chats.find(chat => chat.id === this.activeChatId);
    }
  },

  persist: {
    key: 'chat-store',
    storage: localStorage,
    serializer: {
      serialize: JSON.stringify,
      deserialize: (str) => reviveDates(JSON.parse(str)),
    },
  },
});

interface ChatStore extends ReturnType<typeof useChatStore> {
  activeChat: ChatType | null;
  generateMessages(name: string): MessageType[];
  fetchUsers(): Promise<void>;
  selectChat(id: number): void;
  sendMessage(message: MessageType): void;
  readMessages(): void
}

export function useTypedChatStore() {
  return useChatStore() as unknown as ChatStore;
}
