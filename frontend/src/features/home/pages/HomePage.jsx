import ModuleCard from "../../../shared/components/ModuleCard.jsx";
import useAuth from "../../auth/hooks/useAuth.js";

/**
 * Panel inicial del usuario autenticado.
 */
export default function HomePage() {
  const { user } = useAuth();
  const displayName = user?.displayName || "Usuario autenticado";

  return (
    <section className="home-page" aria-labelledby="home-title">
      <header className="home-page__header">
        <h1 id="home-title" className="home-page__title">
          ¡Tu próximo plan está más cerca de lo que piensas!
        </h1>
        <p className="home-page__subtitle">
          Selecciona el módulo al que deseas ingresar.
        </p>
      </header>

      <div className="home-search">
        <span className="material-symbols-outlined">search</span>
        <input type="text" placeholder="¿Qué quieres hacer hoy?" aria-label="Buscar" />
      </div>

      <section aria-label="Categorías" className="category-grid">
        <button type="button" className="category-item category-item--primary">
          <span className="category-icon">
            <span className="material-symbols-outlined">sports_soccer</span>
          </span>
          <span>Deportes</span>
        </button>
        <button type="button" className="category-item category-item--secondary">
          <span className="category-icon">
            <span className="material-symbols-outlined">theater_comedy</span>
          </span>
          <span>Cultura</span>
        </button>
        <button type="button" className="category-item category-item--tertiary">
          <span className="category-icon">
            <span className="material-symbols-outlined">park</span>
          </span>
          <span>Naturaleza</span>
        </button>
        <button type="button" className="category-item category-item--danger">
          <span className="category-icon">
            <span className="material-symbols-outlined">groups</span>
          </span>
          <span>Social</span>
        </button>
        <button type="button" className="category-item category-item--soft">
          <span className="category-icon">
            <span className="material-symbols-outlined">restaurant</span>
          </span>
          <span>Comida</span>
        </button>
        <button type="button" className="category-item category-item--purple">
          <span className="category-icon">
            <span className="material-symbols-outlined">palette</span>
          </span>
          <span>Arte</span>
        </button>
        <button type="button" className="category-item category-item--rose">
          <span className="category-icon">
            <span className="material-symbols-outlined">music_note</span>
          </span>
          <span>Música</span>
        </button>
        <button type="button" className="category-item category-item--mint">
          <span className="category-icon">
            <span className="material-symbols-outlined">more_horiz</span>
          </span>
          <span>Otros</span>
        </button>
      </section>

      <article className="card-featured">
        <div className="card-featured__media" />
        <div className="card-featured__content">
          <span className="card-featured__tag">Bienestar</span>
          <h2 className="card-featured__title">Yoga al aire libre</h2>
          <div className="card-featured__meta">
            <span className="card-featured__meta-item">
              <span className="material-symbols-outlined">location_on</span>
              2.5 km
            </span>
            <span className="card-featured__meta-item">
              <span className="material-symbols-outlined">calendar_today</span>
              Sáb, 10:00 AM
            </span>
            <span className="card-featured__meta-item">
              <span className="material-symbols-outlined material-symbols-outlined--filled">star</span>
              4.8
            </span>
          </div>
        </div>
      </article>

      <div className="row g-4 mt-1">
        <div className="col-md-6">
          <ModuleCard
            title="Empresas"
            description="Registra empresas asociadas al usuario autenticado y deja disponible la información para otros módulos."
            to="/companies"
            actionLabel="Ir a Empresas"
            variant="primary"
          />
        </div>

        <div className="col-md-6">
          <ModuleCard
            title="Materiales"
            description="Consulta y registra publicaciones de materiales relacionadas con las empresas disponibles."
            to="/materials"
            actionLabel="Ir a Materiales"
            variant="success"
          />
        </div>
      </div>

      <div className="event-grid" aria-label="Eventos próximos">
        <article className="event-card">
          <div className="event-card__image" />
          <div className="event-card__content">
            <span className="event-card__badge">Food</span>
            <h3 className="event-card__title">Street Food Festival</h3>
            <div className="event-card__meta">
              <span>2k+ interesados</span>
              <strong>Free</strong>
            </div>
          </div>
        </article>

        <article className="event-card">
          <div className="event-card__image" />
          <div className="event-card__content">
            <span className="event-card__badge">Sports</span>
            <h3 className="event-card__title">Beach Volleyball Challenge</h3>
            <div className="event-card__meta">
              <span>320 asistentes</span>
              <strong>€12</strong>
            </div>
          </div>
        </article>

        <article className="event-card">
          <div className="event-card__image" />
          <div className="event-card__content">
            <span className="event-card__badge">Culture</span>
            <h3 className="event-card__title">Night Market Experience</h3>
            <div className="event-card__meta">
              <span>580 inscritos</span>
              <strong>€18</strong>
            </div>
          </div>
        </article>
      </div>

      <article className="card shadow-sm mb-4 d-none">
        <div className="card-body text-center p-4">
          <h2 className="h4">Usuario autenticado</h2>
          <p className="mb-1">
            <strong>Nombre:</strong> {displayName}
          </p>
          <p className="mb-0">
            <strong>Correo:</strong> {user?.email ?? "No disponible"}
          </p>
        </div>
      </article>
    </section>
  );
}
