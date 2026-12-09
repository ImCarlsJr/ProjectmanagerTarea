<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import type { User } from '@supabase/supabase-js';
	import supabase from '#lib/supabase.ts';
	import Nav from '#lib/components/Nav.svelte';
	import Listapost from '#lib/components/Listapost.svelte';

	let user: User | null = $state(null);
	let cerrando = $state(false);
	let listo = $state(false);

	onMount(async () => {
		const { data } = await supabase.auth.getSession();
		if (!data.session) {
			await goto('/');
			return;
		}
		user = data.session.user;
		listo = true;
	});

	async function cerrarSesion() {
		cerrando = true;
		try {
			await supabase.auth.signOut();
			await goto('/');
		} finally {
			cerrando = false;
		}
	}
</script>

<svelte:head>
	<title>Mis productos | Product Manager</title>
</svelte:head>

{#if listo && user}
	<Nav {user} signingOut={cerrando} onSignOut={cerrarSesion} />

	<main class="container py-4">
		<div class="d-flex justify-content-between align-items-center mb-4">
			<h1 class="h3 mb-0">Mis productos</h1>
			<a href="/post" class="btn btn-primary">Nuevo producto</a>
		</div>
		<Listapost userId={user.id} />
	</main>
{:else}
	<div class="text-center py-5">
		<div class="spinner-border" role="status"><span class="visually-hidden">Cargando...</span></div>
	</div>
{/if}
