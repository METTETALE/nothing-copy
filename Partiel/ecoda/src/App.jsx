import { useState } from 'react';
import { Routes, Route } from 'react-router';
import Index from './pages/Index';
import Defis from './pages/Defis';
import Header from './components/layout/header.jsx';
import Badges from './pages/Badges';
import NotFound from './pages/NotFound';

export default function App() {

  const [profileId, setProfileId] = useState(2);

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Index profileId={profileId} />} />
        <Route path="/defis" element={<Defis profileId={profileId} />} />
        <Route path="/badges" element={<Badges profileId={profileId} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>

  );
}
