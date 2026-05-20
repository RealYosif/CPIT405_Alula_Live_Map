import React, { useState } from "react";
import { EVENTS_DATA } from "../data";
import EventCard from "../components/EventCard";
import CategoryBar from "../components/CategoryBar";
import "./EventsPage.css";

function EventsPage({ navigate, savedIds, toggleSave }) {
  const [catFilter, setCatFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("date");

  let filtered = catFilter === "all" ? [...EVENTS_DATA] : EVENTS_DATA.filter((e) => e.category === catFilter);
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter((e) => e.title.toLowerCase().includes(q) || e.venue.toLowerCase().includes(q));
  }
  if (sort === "date") filtered.sort((a, b) => a.date.localeCompare(b.date));
  else if (sort === "price") filtered.sort((a, b) => a.price - b.price);
  else if (sort === "name") filtered.sort((a, b) => a.title.localeCompare(b.title));

  return (
    <div className="page">
      <div className="feed-header">
        <h1 className="page-title">Events Feed</h1>
        <p className="page-subtitle">Browse all upcoming events in AlUla</p>
      </div>
      <div className="feed-controls">
        <input className="search-input" placeholder="Search events..." value={search}
          onChange={(e) => setSearch(e.target.value)} aria-label="Search events" />
        <select className="sort-select" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort events">
          <option value="date">Sort by Date</option>
          <option value="price">Sort by Price</option>
          <option value="name">Sort by Name</option>
        </select>
      </div>
      <CategoryBar selected={catFilter} onChange={setCatFilter} />
      <div className="events-grid">
        {filtered.map((ev) => (
          <EventCard key={ev.id} event={ev} navigate={navigate} savedIds={savedIds} toggleSave={toggleSave} />
        ))}
      </div>
      {filtered.length === 0 && <p className="empty-msg">No events found matching your criteria.</p>}
    </div>
  );
}

export default EventsPage;
