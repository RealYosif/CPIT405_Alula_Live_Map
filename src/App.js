import React, { useState, useCallback } from "react";
import { AuthProvider, useAuth } from "./AuthContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import EventsPage from "./pages/EventsPage";
import PlacesPage from "./pages/PlacesPage";
import DetailPage from "./pages/DetailPage";
import LoginPage from "./pages/LoginPage";
import SavedPage from "./pages/SavedPage";
import "./App.css";

function AppContent() {
  const [route, setRoute] = useState({ page: "home", params: {} });
  const [savedIds, setSavedIds] = useState(new Set());
  const { loading } = useAuth();

  const navigate = useCallback((page, params = {}) => {
    setRoute({ page, params });
    window.scrollTo(0, 0);
  }, []);

  const toggleSave = (id) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // Show loading while Firebase checks auth state
  if (loading) {
    return (
      <div className="app">
        <div className="loading-screen">
          <span className="loading-logo">◆</span>
          <p className="loading-text">Loading...</p>
        </div>
      </div>
    );
  }

  let content;
  switch (route.page) {
    case "login":
      content = <LoginPage navigate={navigate} />;
      break;
    case "events":
      content = <EventsPage navigate={navigate} savedIds={savedIds} toggleSave={toggleSave} />;
      break;
    case "places":
      content = <PlacesPage navigate={navigate} savedIds={savedIds} toggleSave={toggleSave} />;
      break;
    case "detail":
      content = <DetailPage navigate={navigate} params={route.params} savedIds={savedIds} toggleSave={toggleSave} />;
      break;
    case "saved":
      content = <SavedPage navigate={navigate} savedIds={savedIds} toggleSave={toggleSave} />;
      break;
    default:
      content = <HomePage navigate={navigate} savedIds={savedIds} toggleSave={toggleSave} />;
  }

  return (
    <div className="app">
      <Navbar navigate={navigate} currentPage={route.page} />
      <main className="main-content">{content}</main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
