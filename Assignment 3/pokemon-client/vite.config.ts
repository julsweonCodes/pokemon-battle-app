import { defineConfig } from 'vite';
import sveltePreprocess from 'svelte-preprocess';
import { svelte } from '@sveltejs/vite-plugin-svelte';

export default defineConfig({
	plugins: [
	  svelte({
		preprocess: sveltePreprocess()
	  })
	]
  }); 