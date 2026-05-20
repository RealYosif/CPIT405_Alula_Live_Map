import React, { useState, useEffect } from "react";
import { useAuth } from "../AuthContext";
import { EVENTS_DATA, CATEGORY_COLORS, GOOGLE_MAPS_API_KEY } from "../data";
import { usePlacePhoto } from "../usePlacePhotos";
import "./DetailPage.css";

function DetailPage({ navigate, params, savedIds, toggleSave }) {
  const { user } = useAuth();
  const event = EVENTS_DATA.find((e) => e.id === params.id);
  const { photoUrl, loading: photoLoading } = usePlacePhoto(event);
  const [imgError, setImgError] = useState(false);
  const [weather, setWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(true);

  useEffect(() => {
    if (!event) return;
    setWeatherLoading(true);
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${event.lat}&longitude=${event.lng}&current_weather=true`)
      .then((r) => r.json())
      .then((data) => { setWeather(data.current_weather); setWeatherLoading(false); })
      .catch(() => setWeatherLoading(false));
  }, [event]);

  if (!event) return <div className="page"><p className="empty-msg">Event not found.</p></div>;

  const mapEmbedUrl = `https://www.google.com/maps/embed/v1/place?key=${GOOGLE_MAPS_API_KEY}&q=${event.lat},${event.lng}&zoom=15`;

  return (
    <div className="page">
      <button className="back-btn" onClick={() => navigate("events")}>← Back to Events</button>
      <div className="detail-card">
        {photoLoading ? (
          <div className="detail-img-placeholder"><span className="placeholder-icon-lg">📍</span></div>
        ) : photoUrl && !imgError ? (
          <img src={photoUrl} alt={event.title} className="detail-img"
            onError={() => setImgError(true)} />
        ) : (
          <div className="detail-img-placeholder"><span className="placeholder-icon-lg">📍</span></div>
        )}
        <div className="detail-body">
          <div className="detail-top">
            <span className="cat-tag" style={{ background: CATEGORY_COLORS[event.category] }}>{event.category}</span>
            {user && (
              <button className={`save-btn ${savedIds.has(event.id) ? "save-btn-active" : ""}`}
                onClick={() => toggleSave(event.id)}>
                {savedIds.has(event.id) ? "♥ Saved" : "♡ Save"}
              </button>
            )}
          </div>
          <h1 className="detail-title">{event.title}</h1>
          <div className="detail-meta">
            <div className="meta-item"><span className="meta-icon">📍</span>{event.venue}</div>
            <div className="meta-item"><span className="meta-icon">📅</span>{event.date}</div>
            <div className="meta-item"><span className="meta-icon">🕐</span>{event.time}</div>
            <div className="meta-item"><span className="meta-icon">💰</span>{event.price === 0 ? "Free" : `${event.price} SAR`}</div>
          </div>
          <p className="detail-desc">{event.description}</p>

          <div className="detail-map-container">
            <h3 className="weather-title">Venue Location</h3>
            <iframe title={`Map of ${event.venue}`} src={mapEmbedUrl}
              className="detail-map-iframe" allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>

          <div className="weather-box">
            <h3 className="weather-title">Current Weather at Venue</h3>
            {weatherLoading ? (
              <p className="weather-loading">Loading weather data...</p>
            ) : weather ? (
              <div className="weather-info">
                <span className="weather-temp">{weather.temperature}°C</span>
                <span className="weather-wind">Wind: {weather.windspeed} km/h</span>
              </div>
            ) : (
              <p className="weather-loading">Weather data unavailable</p>
            )}
          </div>

          <div className="detail-actions">
            <a href={`https://www.google.com/maps/dir/?api=1&destination=${event.lat},${event.lng}`}
              target="_blank" rel="noopener noreferrer" className="directions-btn">Get Directions →</a>
            <a href={event.ticketUrl} target="_blank" rel="noopener noreferrer" className="ticket-btn">Book Tickets</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DetailPage;
