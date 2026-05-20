import React, { useState } from "react";
import { useAuth } from "../AuthContext";
import { EVENTS_DATA, CATEGORIES, CATEGORY_COLORS, GOOGLE_MAPS_API_KEY } from "../data";
import { usePlacePhoto } from "../usePlacePhotos";
import EventCard from "../components/EventCard";
import CategoryBar from "../components/CategoryBar";
import "./HomePage.css";

function HomePage({ navigate, savedIds, toggleSave }) {
  const [selectedCat, setSelectedCat] = useState("all");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const { user } = useAuth();

  const filtered = selectedCat === "all" ? EVENTS_DATA : EVENTS_DATA.filter((e) => e.category === selectedCat);

  const mapEmbedUrl = `https://www.google.com/maps/embed/v1/place?key=${GOOGLE_MAPS_API_KEY}&q=AlUla,Saudi+Arabia&zoom=11`;

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Discover AlUla</h1>
          <p className="hero-subtitle">Explore events, heritage sites, and hidden gems — all on one interactive map</p>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Explore by Category</h2>
        <CategoryBar selected={selectedCat} onChange={setSelectedCat} />
      </section>

      <section className="section">
        <h2 className="section-title">AlUla Map</h2>
        <div className="map-container">
          <iframe title="AlUla Map" src={mapEmbedUrl}
            className="map-iframe" allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          <div className="map-pins">
            {filtered.map((ev) => (
              <button key={ev.id} className="map-pin"
                style={{ background: CATEGORY_COLORS[ev.category] || "#D4A574" }}
                title={ev.title} onClick={() => setSelectedEvent(ev)} aria-label={`View ${ev.title}`}>
                {CATEGORIES.find((c) => c.key === ev.category)?.icon || "✦"}
              </button>
            ))}
          </div>
        </div>
      </section>

      {selectedEvent && <EventModal event={selectedEvent} onClose={() => setSelectedEvent(null)}
        user={user} savedIds={savedIds} toggleSave={toggleSave} navigate={navigate} />}

      <section className="section">
        <h2 className="section-title">Upcoming Events</h2>
        <div className="events-grid">
          {filtered.slice(0, 6).map((ev) => (
            <EventCard key={ev.id} event={ev} navigate={navigate} savedIds={savedIds} toggleSave={toggleSave} />
          ))}
        </div>
        {filtered.length > 6 && (
          <div className="center-wrap">
            <button className="view-all-btn" onClick={() => navigate("events")}>View All Events →</button>
          </div>
        )}
      </section>
    </div>
  );
}

function EventModal({ event, onClose, user, savedIds, toggleSave, navigate }) {
  const { photoUrl, loading } = usePlacePhoto(event);
  const [imgError, setImgError] = useState(false);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        {loading ? (
          <div className="modal-img-placeholder"><span>📍</span></div>
        ) : photoUrl && !imgError ? (
          <img src={photoUrl} alt={event.title} className="modal-img"
            onError={() => setImgError(true)} />
        ) : (
          <div className="modal-img-placeholder"><span>📍</span></div>
        )}
        <div className="modal-body">
          <span className="cat-tag" style={{ background: CATEGORY_COLORS[event.category] }}>{event.category}</span>
          <h3 className="modal-title">{event.title}</h3>
          <p className="modal-meta">{event.venue} · {event.date} · {event.time}</p>
          <p className="modal-desc">{event.description}</p>
          <div className="modal-footer">
            <span className="modal-price">{event.price === 0 ? "Free" : `${event.price} SAR`}</span>
            <div className="modal-actions">
              {user && (
                <button className={`save-btn ${savedIds.has(event.id) ? "save-btn-active" : ""}`}
                  onClick={() => toggleSave(event.id)}>
                  {savedIds.has(event.id) ? "♥ Saved" : "♡ Save"}
                </button>
              )}
              <button className="detail-btn" onClick={() => { onClose(); navigate("detail", { id: event.id }); }}>
                View Details →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
