document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.getElementById('navbar');
    
    // Verificar si el usuario está autenticado usando el servicio global
    const isAuthenticated = window.authService.isAuthenticated();
    
    // Crear la barra de navegación
    navbar.innerHTML = `
        <nav style="display: flex; justify-content: space-between; align-items: center;">
            <div class="logo">
                <img src="./img/logo-isima-blanco.png" alt="ISIMA">
            </div>
            <div class="nav-links">
                <a href="#" id="add-class-link" class="nav-icon" title="Agregar Clase"><i class="fas fa-plus"></i></a>
                <a href="#" id="calendar-link" class="nav-icon" title="Calendario"><i class="fas fa-envelope"></i></a>
                <a href="#" id="schedule-link" class="nav-icon" title="Horario"><i class="fas fa-calendar-alt"></i></a>
                <a href="#" id="profile-link" class="nav-icon" title="Perfil"><i class="fas fa-user"></i></a>
                ${isAuthenticated ? `
                    <a href="#" id="logout-link" class="nav-logout" style="margin-left: 1.5rem;">Cerrar Sesión</a>
                ` : `
                    <a href="./auth/login.html" class="nav-logout" style="margin-left: 1.5rem;">Iniciar Sesión</a>
                `}
            </div>
        </nav>
    `;

    // Añadir event listener al enlace de cerrar sesión si existe
    if (isAuthenticated) {
        document.getElementById('logout-link').addEventListener('click', async (e) => {
            e.preventDefault();
            await window.authService.logout();
            // Redirigir a la página de login sin mantener en historial
            window.location.replace('./auth/login.html');
        });
    }
});
