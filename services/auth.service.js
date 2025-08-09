// Producción: apunta a tu API en Railway
const API_URL = 'https://isima-api-production.up.railway.app';

class AuthService {
    async loginAlumno(correo, matricula) {
        try {
            const requestBody = {
                correo,
                contraseña: matricula
            };
            
            console.log('Intentando login con:', requestBody);
            
            const response = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(requestBody)
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => null);
                console.error('Detalles del error:', {
                    status: response.status,
                    statusText: response.statusText,
                    errorData,
                    requestBody
                });
                throw new Error(`Error en la autenticación: ${response.status} ${response.statusText}`);
            }

            const data = await response.json();
            
            // Guardamos el token en el almacenamiento local
            localStorage.setItem('access_token', data.access_token);
            localStorage.setItem('refresh_token', data.refresh_token);
            localStorage.setItem('user', JSON.stringify(data.usuario));

            return data;
        } catch (error) {
            console.error('Error en el login:', error);
            throw error;
        }
    }

    async logout() {
        try {
            const refresh_token = localStorage.getItem('refresh_token');
            if (refresh_token) {
                await fetch(`${API_URL}/auth/logout`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ refresh_token })
                });
            }
        } catch (error) {
            console.error('Error en el logout:', error);
        } finally {
            // Limpiamos el almacenamiento local
            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
            localStorage.removeItem('user');
        }
    }

    isAuthenticated() {
        return !!localStorage.getItem('access_token');
    }

    getCurrentUser() {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    }
}

// Exportar la instancia de AuthService adjuntándola al objeto window
window.authService = new AuthService(); 