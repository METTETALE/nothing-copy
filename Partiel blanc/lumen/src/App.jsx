// SUJET BLANC — POINT DE DÉPART (SANS CORRECTION)
// Étape 1 : composer l'en-tête et les trois routes.
// Étape 2 : charger les données JSON Server avec useEffect.
// Étape 3 : remonter l'état du profil actif dans ce composant.
// Étape 4 : transmettre les props et callbacks aux pages.

import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import WorkshopsPage from './pages/WorkshopsPage';
import ReservationsPage from './pages/ReservationsPage';
import Header from './components/Header';

export default function App() {

  const [profileId, setProfileId] = useState("lea");

  return (
    <>
      <Header profileId={profileId} setProfileId={setProfileId} />
      <Routes>
        <Route path="/" element={<HomePage profileId={profileId} setProfileId={setProfileId} />} />
        <Route path="/workshops" element={<WorkshopsPage />} />
        <Route path="/reservations" element={<ReservationsPage profileId={profileId} />} />
      </Routes>
    </>

  );
}
