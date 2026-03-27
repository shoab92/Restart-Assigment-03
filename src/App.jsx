import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router';
import Layout from './Layout';
import Home from './Pages/Home';
import Allapps from './Pages/Allapps';
import Installed from './Pages/Installed';
import SMplan from './Pages/SMplan';
import AppsProfile from './Pages/AppsProfile';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="apps" element={<Allapps />} />
          <Route path="apps/:id" element={<SMplan />} />
          <Route path="installation" element={<Installed />} />
          <Route path="profile" element={<AppsProfile />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;