import { Routes, Route } from 'react-router-dom'
import AppLayout from './components/AppLayout/AppLayout.jsx'
import LandingPage from './pages/LandingPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import ForgotPasswordPage from './pages/ForgotPasswordPage.jsx'
import HomePage from './pages/HomePage.jsx'
import ApplicationPage from './pages/ApplicationPage.jsx'
import AddApplicationPage from './pages/AddApplicationPage.jsx'
import UpdatePage from './pages/UpdatePage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'

export default function App() {
  return (
    <Routes>
      {/* Landing page – no Navbar, Footer or Sidebar */}
      <Route path="/" element={<LandingPage />} />

      <Route path="/login" element={<AppLayout title="התחברות"><LoginPage /></AppLayout>} />
      <Route path="/register" element={<AppLayout title="הרשמה"><RegisterPage /></AppLayout>} />
      <Route
        path="/forgot-password"
        element={<AppLayout title="שכחתי סיסמה"><ForgotPasswordPage /></AppLayout>}
      />
      {/* The home page has its own header instead of the Navbar */}
      <Route path="/home" element={<AppLayout navbar={false}><HomePage /></AppLayout>} />
      <Route
        path="/applications/new"
        element={<AppLayout navbar={false}><AddApplicationPage /></AppLayout>}
      />
      <Route
        path="/applications/:id"
        element={<AppLayout navbar={false}><ApplicationPage /></AppLayout>}
      />
      <Route path="/update" element={<AppLayout navbar={false}><UpdatePage /></AppLayout>} />
      <Route path="/profile" element={<AppLayout title="פרופיל" showBack={false}><ProfilePage /></AppLayout>} />
      <Route
        path="*"
        element={<AppLayout title="העמוד לא נמצא"><p className="empty">העמוד לא נמצא</p></AppLayout>}
      />
    </Routes>
  )
}
