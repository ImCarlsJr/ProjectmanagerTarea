<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import type { User } from '@supabase/supabase-js';
	import supabase from '#lib/supabase.ts';
	import Nav from '#lib/components/Nav.svelte';
	import { mensajeDe } from '#lib/errores.ts';

	const CATEGORIAS = ['Electrónica', 'Ropa', 'Alimentos', 'Hogar', 'Oficina', 'Otros'];

	type Campo = 'nombre' | 'descripcion' | 'precio' | 'stock' | 'categoria';
	type Errores = Partial<Record<Campo, string>>;
	type Aviso = { tipo: 'success' | 'danger'; texto: string } | null;

	let user: User | null = $state(null);
	let listo = $state(false);
	let guardando = $state(false);
	let cerrando = $state(false);
	let intentado = $state(false);
	let aviso: Aviso = $state(null);

	let nombre = $state('');
	let descripcion = $state('');
	let precio = $state<number | null>(null);
	let stock = $state<number | null>(null);
	let categoria = $state('');

	let errores: Errores = $derived(validar());

	function validar(): Errores {
		const e: Errores = {};
		if (!nombre.trim()) e.nombre = 'El nombre es obligatorio.';
		if (!descripcion.trim()) e.descripcion = 'La descripción es obligatoria.';
		if (precio === null || Number.isNaN(precio) || precio <= 0) {
			e.precio = 'El precio debe ser mayor que cero.';
		}
		if (stock === null || Number.isNaN(stock) || !Number.isInteger(stock) || stock < 0) {
			e.stock = 'El stock debe ser un número entero no negativo.';
		}
		if (!categoria) e.categoria = 'Selecciona una categoría.';
		return e;
	}

	onMount(async () => {
		const { data } = await supabase.auth.getSession();
		if (!data.session) {
			await goto('/');
			return;
		}
		user = data.session.user;
		listo = true;
	});

	function limpiar() {
		nombre = '';
		descripcion = '';
		precio = null;
		stock = null;
		categoria = '';
		intentado = false;
	}

	async function guardar(event: SubmitEvent) {
		event.preventDefault();
		intentado = true;
		aviso = null;

		if (Object.keys(errores).length > 0) {
			aviso = { tipo: 'danger', texto: 'Revisa los campos marcados en rojo.' };
			return;
		}

		guardando = true;
		try {
			const { data: sesion, error: errorSesion } = await supabase.auth.getUser();
			if (errorSesion || !sesion.user) {
				throw new Error('Tu sesión expiró. Inicia sesión de nuevo.');
			}

			const { error } = await supabase.from('products').insert({
				name: nombre.trim(),
				description: descripcion.trim(),
				price: precio as number,
				stock: stock as number,
				category: categoria,
				user_id: sesion.user.id
			});
			if (error) throw error;

			limpiar();
			aviso = { tipo: 'success', texto: 'Producto registrado correctamente.' };
		} catch (err) {
			aviso = { tipo: 'danger', texto: mensajeDe(err) };
		} finally {
			guardando = false;
		}
	}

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
	<title>Nuevo producto | Product Manager</title>
</svelte:head>

{#if listo && user}
	<Nav {user} signingOut={cerrando} onSignOut={cerrarSesion} />

	<main class="container py-4" style="max-width: 760px;">
		<h1 class="h3 mb-1">Registrar producto</h1>
		<p class="text-secondary mb-4">El producto quedará asociado a tu cuenta.</p>

		{#if aviso}
			<div class="alert alert-{aviso.tipo}" role="alert">{aviso.texto}</div>
		{/if}

		<div class="card shadow-sm">
			<div class="card-body p-4">
				<form onsubmit={guardar} novalidate>
					<div class="row g-3">
						<div class="col-md-8">
							<label for="nombre" class="form-label">Nombre</label>
							<input
								id="nombre"
								type="text"
								class="form-control"
								class:is-invalid={intentado && errores.nombre}
								bind:value={nombre}
								disabled={guardando}
							/>
							{#if intentado && errores.nombre}
								<div class="invalid-feedback">{errores.nombre}</div>
							{/if}
						</div>

						<div class="col-md-4">
							<label for="categoria" class="form-label">Categoría</label>
							<select
								id="categoria"
								class="form-select"
								class:is-invalid={intentado && errores.categoria}
								bind:value={categoria}
								disabled={guardando}
							>
								<option value="">Selecciona...</option>
								{#each CATEGORIAS as c (c)}
									<option value={c}>{c}</option>
								{/each}
							</select>
							{#if intentado && errores.categoria}
								<div class="invalid-feedback">{errores.categoria}</div>
							{/if}
						</div>

						<div class="col-12">
							<label for="descripcion" class="form-label">Descripción</label>
							<textarea
								id="descripcion"
								class="form-control"
								rows="4"
								class:is-invalid={intentado && errores.descripcion}
								bind:value={descripcion}
								disabled={guardando}
							></textarea>
							{#if intentado && errores.descripcion}
								<div class="invalid-feedback">{errores.descripcion}</div>
							{/if}
						</div>

						<div class="col-md-6">
							<label for="precio" class="form-label">Precio</label>
							<input
								id="precio"
								type="number"
								min="0.01"
								step="0.01"
								class="form-control"
								class:is-invalid={intentado && errores.precio}
								bind:value={precio}
								disabled={guardando}
							/>
							{#if intentado && errores.precio}
								<div class="invalid-feedback">{errores.precio}</div>
							{/if}
						</div>

						<div class="col-md-6">
							<label for="stock" class="form-label">Stock</label>
							<input
								id="stock"
								type="number"
								min="0"
								step="1"
								class="form-control"
								class:is-invalid={intentado && errores.stock}
								bind:value={stock}
								disabled={guardando}
							/>
							{#if intentado && errores.stock}
								<div class="invalid-feedback">{errores.stock}</div>
							{/if}
						</div>
					</div>

					<div class="d-flex justify-content-end gap-2 mt-4">
						<button type="button" class="btn btn-outline-secondary" onclick={limpiar} disabled={guardando}>
							Limpiar
						</button>
						<button type="submit" class="btn btn-success" disabled={guardando}>
							{#if guardando}<span class="spinner-border spinner-border-sm me-2"></span>{/if}
							Guardar producto
						</button>
					</div>
				</form>
			</div>
		</div>
	</main>
{:else}
	<div class="text-center py-5">
		<div class="spinner-border" role="status"><span class="visually-hidden">Cargando...</span></div>
	</div>
{/if}
