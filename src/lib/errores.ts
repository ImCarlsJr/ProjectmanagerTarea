export function mensajeDe(error: unknown): string {
	if (error && typeof error === 'object' && 'message' in error && typeof error.message === 'string') {
		return error.message;
	}
	return 'Ocurrió un error inesperado. Intenta de nuevo.';
}

const traducciones: Record<string, string> = {
	'Invalid login credentials': 'El correo o la contraseña no son correctos.',
	'Email not confirmed': 'Confirma tu correo antes de iniciar sesión.',
	'User already registered': 'Ya existe una cuenta con este correo.',
	'Password should be at least 6 characters': 'La contraseña debe tener al menos 6 caracteres.',
	'Unable to validate email address: invalid format': 'Ingresa un correo electrónico válido.',
	'Email rate limit exceeded': 'Se enviaron demasiados correos. Intenta más tarde.'
};

export function traducirAuth(mensaje: string): string {
	return traducciones[mensaje] ?? 'No pudimos completar la solicitud. Intenta de nuevo.';
}
