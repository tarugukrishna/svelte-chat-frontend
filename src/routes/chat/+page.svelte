<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import pb from '$lib/pb';

  let message = '';
  let messages: any[] = [];
  let user = pb.authStore.model;

  // Redirect if not logged in
  if (!pb.authStore.isValid) {
    goto('/login');
  }

  // Load messages and subscribe in real-time
  onMount(async () => {
    try {
      const result = await pb.collection('messages').getFullList({
        sort: '-created',
        expand: 'sender',
      });
      messages = result.reverse();

      pb.collection('messages').subscribe('*', (e) => {
        messages = [...messages, e.record];
      });
    } catch (err) {
      console.error('Error loading messages:', err);
    }
  });

  const sendMessage = async () => {
    if (!message.trim()) return;
    try {
      await pb.collection('messages').create({
        text: message,
        sender: user?.id
      });
      message = '';
    } catch (err) {
      console.error('Error sending message:', err);
    }
  };

  const logout = () => {
    pb.authStore.clear();
    goto('/login');
  };
</script>

<div class="max-w-2xl mx-auto p-4">
  <!-- Header -->
  <div class="flex justify-between items-center mb-4">
    <p class="text-sm text-gray-600">Logged in as: <strong>{user?.email}</strong></p>
    <button on:click={logout} class="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700">
      Logout
    </button>
  </div>

  <!-- Page Title -->
  <h1 class="text-2xl font-bold mb-4">💬 Chat Room</h1>

  <!-- Chat Messages -->
  <div class="flex flex-col gap-3 max-h-[60vh] overflow-y-auto bg-gray-100 p-4 rounded shadow mb-4">
    {#each messages as msg}
      <div class="{msg?.sender === user?.id ? 'text-right' : 'text-left'}">
        <div class="inline-block px-3 py-2 rounded-lg max-w-[75%]
          {msg?.sender === user?.id ? 'bg-blue-600 text-white ml-auto' : 'bg-white text-black'}">
          <strong class="block text-xs mb-1">
            {msg.expand?.sender?.email ?? 'Unknown'}
          </strong>
          {msg.text}
        </div>
      </div>
    {/each}
  </div>

  <!-- Message Form -->
  <form on:submit|preventDefault={sendMessage} class="flex gap-2">
    <input
      bind:value={message}
      type="text"
      placeholder="Type a message..."
      class="flex-1 p-2 border rounded"
      required
    />
    <button
      type="submit"
      class="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
    >
      Send
    </button>
  </form>
</div>
