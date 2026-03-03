<template>
  <div class="chat-window">
    <div v-if="!activeChat" class="empty-state">
      <p>Выберите чат</p>
    </div>
    <template v-else>
      <div class="chat-header">
        <div class="avatar" :class="activeChat.user.status" />
        <h2>{{ activeChat.user.name }}</h2>
      </div>
      <div ref="messagesContainer" class="messages">
        <Message
          v-for="message in activeChat.messages"
          :key="message.id"
          :message="message"
          :chat-id="activeChat.id"
        />
      </div>
      <div class="message-input">
        <textarea
          v-model="newMessage"
          @keydown.enter.exact.prevent="sendMessage"
          @keydown.enter.shift.exact="newMessage += '\n'"
          placeholder="Введите сообщение..."
        />
        <button @click="sendMessage">Отправить</button>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, nextTick } from 'vue';

import Message from './Message.vue';

import type { ChatType, MessageType } from '@/types';

const props = defineProps<{
  activeChat: ChatType | null;
}>();

const emit = defineEmits(['sendMessage']);

const newMessage = ref('');
const messagesContainer = ref<HTMLElement | null>(null);

function sendMessage() {
  if (!newMessage.value.trim() || !props.activeChat) return;

  const message: MessageType = {
    id: `msg-${Date.now()}`,
    text: newMessage.value,
    sender: 'me',
    timestamp: new Date(),
    isNew: true,
  };

  emit('sendMessage', message);
  newMessage.value = '';
}

function ScrollToBottom() {
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight;
  }
}

watch(
  () => props.activeChat?.messages,
  () => {
    nextTick(() => {
      ScrollToBottom()
    });
  },
  { deep: true }
);

onMounted(() => {
  ScrollToBottom()
});
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.chat-window {
  flex: 1;
  display: flex;
  flex-direction: column;
  height: 100vh;
  .empty-state {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
    color: $text-gray;
  }
  .chat-header {
    padding: 16px;
    border-bottom: 1px solid $border-color;
    display: flex;
    align-items: center;
    .avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      position: relative;
      &.online::after {
        content: '';
        position: absolute;
        bottom: 10px;
        right: 10px;
        width: 10px;
        height: 10px;
        background: $online-color;
        border-radius: 50%;
        border: 1.5px solid $text-light;
      }
      &.offline::after {
        background: $offline-color;
        content: '';
        position: absolute;
        bottom: 10px;
        right: 10px;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        border: 1.5px solid $text-light;
      }
    }
  }

  .messages {
    flex: 1;
    padding: 16px;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
  }
  .message-input {
    padding: 16px;
    border-top: 1px solid $border-color;
    display: flex;
    textarea {
      flex: 1;
      padding: 10px;
      border: 1px solid $border-color;
      border-radius: 20px;
      resize: none;
      margin-right: 8px;
      max-height: 100px;
    }
    button {
      padding: 10px 20px;
      background: $primary-color;
      color: $text-light;
      border: none;
      border-radius: 20px;
      cursor: pointer;
    }
  }
}
</style>

