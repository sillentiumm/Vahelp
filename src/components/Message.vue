<template>
  <div
    class="message"
    :class="[message.sender, { 'new-message': message.isNew }]"
  >
    <p v-html="formattedText" />
    <span class="timestamp">{{ formattedTime }}</span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

import type { MessageType } from '@/types';

const props = defineProps<{ message: MessageType }>();

const formattedTime = computed(() =>
  props.message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
);

const formattedText = computed(() =>
  props.message.text
    .replace(/\n/g, '<br>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
);
</script>

<style lang="scss" scoped>
.message {
  margin: 8px 0;
  padding: 8px 12px;
  border-radius: 8px;
  max-width: 70%;
  word-wrap: break-word;
  position: relative;
  &.me {
    background: #0084ff;
    color: white;
    margin-left: auto;
  }
  &.other {
    background: #e5e5ea;
    color: black;
    margin-right: auto;
  }
  .timestamp {
    font-size: 0.7rem;
    opacity: 0.7;
    display: block;
    text-align: right;
    margin-top: 4px;
  }
  &.new-message {
    animation: fadeIn 0.3s ease-out;
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
