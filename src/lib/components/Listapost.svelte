<script lang="ts">
	import { onMount } from 'svelte';
	import supabase from '#lib/supabase.ts';
	import { mensajeDe } from '#lib/errores.ts';

	type Producto = {
		id: string;
		name: string;
		description: string;
		price: number;
		stock: number;
		category: string;
		created_at: string;
	};

	let { userId }: { userId: string } = $props();

	let productos: Producto[] = $state([]);
	let cargando = $state(true);
	let error = $state('');

	onMount(cargarProductos);

	async function cargarProductos() {
		cargando = true;
		error = '';
		try {
			const { data, error: err } = await supabase
				.from('products')
				.select('id, name, description, price, stock, category, created_at')
				.eq('user_id', userId)
				.order('created_at', { ascending: false });
			if (err) throw err;
			productos = data ?? [];
		} catch (err) {
			error = mensajeDe(err);
		} finally {
			cargando = false;
		}
	}
</script>

{#if cargando}
	<div class="text-center py-5">
		<div class="spinner-border" role="status"><span class="visually-hidden">Cargando...</span></div>
	</div>
{:else if error}
	<div class="alert alert-danger" role="alert">No se pudieron cargar los productos: {error}</div>
{:else if productos.length === 0}
	<div class="alert alert-light border">
		Todavía no has registrado productos. <a href="/post">Registra el primero</a>.
	</div>
{:else}
	<div class="table-responsive">
		<table class="table table-hover align-middle mb-0">
			<thead>
				<tr>
					<th>Producto</th>
					<th>Categoría</th>
					<th class="text-end">Precio</th>
					<th class="text-end">Stock</th>
					<th>Fecha</th>
				</tr>
			</thead>
			<tbody>
				{#each productos as p (p.id)}
					<tr>
						<td>
							<div class="fw-semibold">{p.name}</div>
							<div class="small text-secondary">{p.description}</div>
						</td>
						<td><span class="badge text-bg-secondary">{p.category}</span></td>
						<td class="text-end">${Number(p.price).toFixed(2)}</td>
						<td class="text-end">{p.stock}</td>
						<td class="small text-secondary">{new Date(p.created_at).toLocaleDateString('es')}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
{/if}
