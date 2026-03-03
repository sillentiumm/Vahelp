<template>
  <div class="home-view">
    <template v-if="isMobile">
      <ChatList
        v-if="!route.query.chatId"
        :chats="chatStore.chats"
        :activeChatId="chatStore.activeChatId"
        @selectChat="selectChat"
        class="mobile-chatlist"
      />
      <ChatWindow
        v-else
        :activeChat="chatStore.activeChat"
        @sendMessage="chatStore.sendMessage"
      />
    </template>

    <template v-else>
      <ChatList
        :chats="chatStore.chats"
        :activeChatId="chatStore.activeChatId"
        @selectChat="selectChat"
      />
      <ChatWindow
        :activeChat="chatStore.activeChat"
        @sendMessage="chatStore.sendMessage"
        class="desktop-chat"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useTypedChatStore } from '@/stores/useChatStore';

import ChatList from '@/components/ChatList.vue';
import ChatWindow from '@/components/ChatWindow.vue';

const route = useRoute();
const router = useRouter();
const chatStore = useTypedChatStore();
const isMobile = ref(window.innerWidth <= 768);

function updateIsMobile() {
  isMobile.value = window.innerWidth <= 768;
}

function selectChat(id: number) {
  chatStore.selectChat(id);
  router.push({ query: { chatId: id } });
}

onMounted(() => {
  window.addEventListener('resize', updateIsMobile);
  chatStore.fetchUsers();
  chatStore.readMessages()
  if (route.query.chatId) {
    chatStore.selectChat(Number(route.query.chatId));
  }
});

onUnmounted(() => {
  window.removeEventListener('resize', updateIsMobile);
});
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.home-view {
  display: flex;
  height: 100vh;
  .desktop-chat {
    flex: 1;
  }
}

@media (max-width: 768px) {
  .desktop-chat {
    display: none;
  }
  .mobile-chatlist {
    width: 100vw;
  }
}
</style>
