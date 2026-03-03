<template>
  <div class="chat-list">
    <div
      v-for="chat in chats"
      :key="chat.id"
      class="chat-item"
      :class="{ active: activeChatId === chat.id }"
      @click="$emit('selectChat', chat.id)"
    >
      <div class="avatar" :class="chat.user.status" />
      <div class="chat-info">
        <h3>{{ chat.user.name }}</h3>
        <p>{{ truncateMessage(chat.lastMessage) }}</p>
      </div>
      <div v-if="chat.unreadCount > 0" class="unread-badge">
        {{ chat.unreadCount }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ChatType } from '@/types';

const props = defineProps<{
  chats: ChatType[];
  activeChatId: number | null;
}>();

const emit = defineEmits(['selectChat']);

function truncateMessage(message: string): string {
  if (message.length > 32) {
    return message.substring(0, 32) + '...';
  }
  return message;
}
</script>

<style lang="scss" scoped>
.chat-list {
  width: 300px;
  border-right: 1px solid #ddd;
  overflow-y: auto;
  height: 100vh;
  .chat-item {
    display: flex;
    padding: 12px;
    border-bottom: 1px solid #eee;
    cursor: pointer;
    align-items: center;
    &.active {
      background: #f5f5f5;
    }
    .avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      position: relative;
      &.online::after {
        content: '';
        position: absolute;
        bottom: 14px;
        right: 14px;
        width: 12px;
        height: 12px;
        background: #4caf50;
        border-radius: 50%;
        border: 2px solid white;
      }
      &.offline::after {
        background: #ccc;
        content: '';
        position: absolute;
        bottom: 14px;
        right: 14px;
        width: 12px;
        height: 12px;
        border-radius: 50%;
        border: 2px solid white;
      }
    }
    
    .chat-info {
      flex: 1;
      h3 {
        margin: 0 0 4px 0;
        font-size: 1rem;
      }
      p {
        margin: 0;
        font-size: 0.8rem;
        color: #666;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
    }
    .unread-badge {
      background: #0084ff;
      color: white;
      border-radius: 50%;
      width: 20px;
      height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.7rem;
    }
  }
}
</style>
