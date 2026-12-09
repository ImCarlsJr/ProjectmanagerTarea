<script lang="ts">
	import type { User } from '@supabase/supabase-js';
	import { page } from '$app/state';

	type Props = {
		user: User;
		signingOut?: boolean;
		onSignOut: () => void | Promise<void>;
	};

	let { user, signingOut = false, onSignOut }: Props = $props();
</script>

<nav class="navbar navbar-expand-md bg-body-tertiary border-bottom sticky-top">
	<div class="container">
		<a class="navbar-brand fw-bold" href="/home">Product Manager</a>
		<button
			class="navbar-toggler"
			type="button"
			data-bs-toggle="collapse"
			data-bs-target="#menu-principal"
			aria-controls="menu-principal"
			aria-expanded="false"
			aria-label="Menú"
		>
			<span class="navbar-toggler-icon"></span>
		</button>

		<div class="collapse navbar-collapse" id="menu-principal">
			<ul class="navbar-nav me-auto">
				<li class="nav-item">
					<a class="nav-link" class:active={page.url.pathname === '/home'} href="/home">Mis productos</a>
				</li>
				<li class="nav-item">
					<a class="nav-link" class:active={page.url.pathname === '/post'} href="/post">Nuevo producto</a>
				</li>
			</ul>
			<span class="navbar-text small me-3">{user.email}</span>
			<button class="btn btn-outline-danger btn-sm" type="button" onclick={onSignOut} disabled={signingOut}>
				{signingOut ? 'Cerrando...' : 'Cerrar sesión'}
			</button>
		</div>
	</div>
</nav>
