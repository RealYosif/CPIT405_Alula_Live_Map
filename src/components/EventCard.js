import React, { useState } from "react";
import { useAuth } from "../AuthContext";
import { CATEGORY_COLORS } from "../data";
import { usePlacePhoto } from "../usePlacePhotos";
import "./EventCard.css";

function EventCard({ event, navigate, savedIds, toggleSave }) {
  const { user } = useAuth();
  const { photoUrl, loading } = usePlacePhoto(event);
  const [imgError, setImgError] = useState(false);

  return (
    <article className="event-card" onClick={() => navigate("detail", { id: event.id })} role="button" tabIndex={0}
      onKeyDown={(e) => { if (e.key === "Enter") navigate("detail", { id: event.id }); }}>
      <div className="event-card-img-wrap">
        {loading ? (
          <div className="event-card-img-placeholder">
            <span className="placeholder-icon">📍</span>
          </div>
        ) : photoUrl && !imgError ? (
          <img src={photoUrl} alt={event.title} className="event-card-img" loading="lazy"
            onError={() => setImgError(true)} />
        ) : (
          <div className="event-card-img-placeholder">
            <span className="placeholder-icon">📍</span>
          </div>
        )}
        <span className="event-card-cat" style={{ background: CATEGORY_COLORS[event.category] }}>{event.category}</span>
        {user && (
          <button className="event-card-save" onClick={(e) => { e.stopPropagation(); toggleSave(event.id); }}
            aria-label={savedIds.has(event.id) ? "Unsave event" : "Save event"}>
            {savedIds.has(event.id) ? "♥" : "♡"}
          </button>
        )}
      </div>
      <div className="event-card-body">
        <h3 className="event-card-title">{event.title}</h3>
        <p className="event-card-venue">{event.venue}</p>
        <div className="event-card-meta">
          <span>{event.date}</span>
          <span className="event-card-price">{event.price === 0 ? "Free" : `${event.price} SAR`}</span>
        </div>
      </div>
    </article>
  );
}

export default EventCard;
