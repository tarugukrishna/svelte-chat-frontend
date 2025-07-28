<script lang="ts">
  import { goto } from '$app/navigation';
  import pb from '$lib/pb';

  let email = '';
  let password = '';
  let error = '';

  const register = async () => {
    try {
      await pb.collection('members').authWithPassword(email, password);
      goto('/chat');
    } catch (err) {
      error = err instanceof Error ? err.message : String(err);
    }
  };
</script>

<h1 class="text-2xl font-bold mb-4">Register</h1>

{#if error}
  <p class="text-red-600 mb-2">{error}</p>
{/if}

<form on:submit|preventDefault={register} class="flex flex-col gap-4 max-w-md mx-auto">
  <input
    type="email"
    placeholder="Email"
    bind:value={email}
    class="border p-2 rounded"
    required
  />
  <input
    type="password"
    placeholder="Password"
    bind:value={password}
    class="border p-2 rounded"
    required
  />
  <button type="submit" class="bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
    Register
  </button>
</form>
