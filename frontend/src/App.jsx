import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Password, { ACCESS_SESSION_KEY } from './components/Password';
import Home from './components/Home';
import Calculator from './components/Calculator';
import Orbs from './components/Orbs';
import TeamBuilder from './components/TeamBuilder';
import Glossary from './components/Glossary';
import MarshallStats from './components/MarshallStats';
import './styles.css'

function ProtectedRoute({ children }) {
  return sessionStorage.getItem(ACCESS_SESSION_KEY) === 'granted'
    ? children
    : <Navigate to="/" replace />;
}

function App() {
  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Password />} />
        <Route path="/Home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/Calculator" element={<ProtectedRoute><Calculator /></ProtectedRoute>} />
        <Route path="/Orbs" element={<ProtectedRoute><Orbs /></ProtectedRoute>} />
        <Route path="/TeamBuilder" element={<ProtectedRoute><TeamBuilder /></ProtectedRoute>} />
        <Route path="/Glossary" element={<ProtectedRoute><Glossary /></ProtectedRoute>} />
        <Route path="/MarshallStats" element={<ProtectedRoute><MarshallStats /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
