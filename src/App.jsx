import { Routes, Route, Link } from 'react-router-dom'
import LandingPage from './pages/LandingPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import ForgotPasswordPage from './pages/ForgotPasswordPage.jsx'
import Board from './pages/Board.jsx'
import ApplicationDetail from './pages/ApplicationDetail.jsx'
import NewApplication from './pages/NewApplication.jsx'
import PasteUpdate from './pages/PasteUpdate.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import BottomNav from './components/BottomNav.jsx'

export default function App() {
  return (
    <div className="app">
      <header className="topbar">
        <Link to="/home" className="logo">ג'ובטרק</Link>
      </header>
      <main className="content">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/home" element={<Board />} />
          <Route path="/applications/new" element={<NewApplication />} />
          <Route path="/applications/:id" element={<ApplicationDetail />} />
          <Route path="/update" element={<PasteUpdate />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="*" element={<p className="empty">העמוד לא נמצא</p>} />
        </Routes>
      </main>
      <BottomNav />
    </div>
  )
}
