<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import supabase from '#lib/supabase.ts';
	import { mensajeDe, traducirAuth } from '#lib/errores.ts';

	type Modo = 'login' | 'registro';
	type Aviso = { tipo: 'success' | 'danger'; texto: string } | null;

	let modo: Modo = $state('login');
	let email = $state('');
	let password = $state('');
	let cargando = $state(false);
	let revisando = $state(true);
	let aviso: Aviso = $state(null);

	onMount(async () => {
		try {
			const { data } = await supabase.auth.getSession();
			if (data.session) await goto('/home');
		} catch (err) {
			console.error(err);
		} finally {
			revisando = false;
		}
	});

	function cambiarModo(nuevo: Modo) {
		modo = nuevo;
		aviso = null;
		password = '';
	}

	async function enviar(event: SubmitEvent) {
		event.preventDefault();
		aviso = null;

		const correo = email.trim().toLowerCase();
		if (!correo || !password) {
			aviso = { tipo: 'danger', texto: 'Completa tu correo y tu contraseña.' };
			return;
		}
		if (password.length < 6) {
			aviso = { tipo: 'danger', texto: 'La contraseña debe tener al menos 6 caracteres.' };
			return;
		}

		cargando = true;
		try {
			if (modo === 'login') {
				const { error } = await supabase.auth.signInWithPassword({ email: correo, password });
				if (error) throw error;
				aviso = { tipo: 'success', texto: 'Sesión iniciada correctamente.' };
				await goto('/home');
			} else {
				const { data, error } = await supabase.auth.signUp({ email: correo, password });
				if (error) throw error;

				if (data.session) {
					aviso = { tipo: 'success', texto: 'Cuenta creada. Entrando...' };
					await goto('/home');
				} else {
					aviso = { tipo: 'success', texto: 'Cuenta creada. Revisa tu correo para confirmarla.' };
					password = '';
				}
			}
		} catch (err) {
			const texto = err instanceof Error ? traducirAuth(err.message) : mensajeDe(err);
			aviso = { tipo: 'danger', texto };
		} finally {
			cargando = false;
		}
	}
</script>

<svelte:head>
	<title>Acceso | Product Manager</title>
</svelte:head>

<main class="min-vh-100 d-flex align-items-center py-5 bg-body-tertiary">
	<div class="container" style="max-width: 440px;">
		<div class="card shadow-sm">
			<div class="card-body p-4 p-md-5">
				<h1 class="h3 text-center mb-1">Product Manager</h1>
				<p class="text-center text-secondary mb-4">Inicia sesión para registrar productos.</p>

				{#if revisando}
					<div class="text-center py-4">
						<div class="spinner-border" role="status"><span class="visually-hidden">Cargando...</span></div>
					</div>
				{:else}
					<div class="btn-group w-100 mb-4" role="group" aria-label="Tipo de acceso">
						<button
							type="button"
							class="btn {modo === 'login' ? 'btn-primary' : 'btn-outline-primary'}"
							onclick={() => cambiarModo('login')}>Iniciar sesión</button
						>
						<button
							type="button"
							class="btn {modo === 'registro' ? 'btn-primary' : 'btn-outline-primary'}"
							onclick={() => cambiarModo('registro')}>Crear cuenta</button
						>
					</div>

					{#if aviso}
						<div class="alert alert-{aviso.tipo}" role="alert">{aviso.texto}</div>
					{/if}

					<form onsubmit={enviar} novalidate>
						<div class="mb-3">
							<label for="email" class="form-label">Correo electrónico</label>
							<input
								id="email"
								type="email"
								class="form-control"
								autocomplete="email"
								bind:value={email}
								disabled={cargando}
							/>
						</div>

						<div class="mb-4">
							<label for="password" class="form-label">Contraseña</label>
							<input
								id="password"
								type="password"
								class="form-control"
								autocomplete={modo === 'login' ? 'current-password' : 'new-password'}
								bind:value={password}
								disabled={cargando}
							/>
							<div class="form-text">Mínimo 6 caracteres.</div>
						</div>

						<button class="btn btn-primary w-100" type="submit" disabled={cargando}>
							{#if cargando}<span class="spinner-border spinner-border-sm me-2"></span>{/if}
							{modo === 'login' ? 'Iniciar sesión' : 'Crear cuenta'}
						</button>
					</form>
				{/if}
			</div>
		</div>
	</div>
</main>
