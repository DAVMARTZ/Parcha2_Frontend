import { NavLink, Outlet, useNavigate } from "react-router-dom";
import useAuth from "../../features/auth/hooks/useAuth.js";

/**
 * Estructura visual común para todas las rutas privadas.
 */
export default function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  const navClassName = ({ isActive }) =>
    `nav-link${isActive ? " active" : ""}`;

  return (
    <div className="app-shell app-shell--logged">
      <header className="topbar">
        <div className="topbar__brand">
          <span className="topbar__brand-icon material-symbols-outlined material-symbols-outlined--filled">
            hub
          </span>
          <span>EcoRed Circular</span>
        </div>

        <nav className="topbar__nav">
          <NavLink className={navClassName} to="/home">
            Inicio
          </NavLink>
          <NavLink className={navClassName} to="/companies">
            Empresas
          </NavLink>
          <NavLink className={navClassName} to="/materials">
            Materiales
          </NavLink>
        </nav>

        <div className="topbar__actions">
          <div className="topbar__search">
            <span className="material-symbols-outlined">search</span>
            <input type="text" aria-label="Buscar" placeholder="Buscar" />
          </div>
          <button type="button" className="topbar__action" aria-label="Notificaciones">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button type="button" className="topbar__action" aria-label="Favoritos">
            <span className="material-symbols-outlined">favorite</span>
          </button>
          <button type="button" className="topbar__action topbar__action--profile" aria-label="Perfil de usuario">
            <span className="material-symbols-outlined">person</span>
          </button>
          <div className="d-flex align-items-center gap-2">
            <span className="small text-truncate user-email">{user?.email}</span>
            <button type="button" className="btn btn-outline-danger btn-sm" onClick={handleLogout}>
              Cerrar sesión
            </button>
          </div>
        </div>
      </header>

      <main className="app-content">
        <Outlet />
      </main>

      <nav className="mobile-bottom-nav" aria-label="Navegación móvil">
        <NavLink className="mobile-bottom-nav__item active" to="/home">
          <span className="material-symbols-outlined material-symbols-outlined--filled">explore</span>
          <span>Inicio</span>
        </NavLink>
        <NavLink className="mobile-bottom-nav__item" to="/companies">
          <span className="material-symbols-outlined">group</span>
          <span>Empresas</span>
        </NavLink>
        <NavLink className="mobile-bottom-nav__item" to="/materials">
          <span className="material-symbols-outlined">recycling</span>
          <span>Materiales</span>
        </NavLink>
      </nav>
    </div>
  );
}
