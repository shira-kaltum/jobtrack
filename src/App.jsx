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
import NotFoundPage from './pages/NotFoundPage.jsx'
import CalendarPage from './pages/CalendarPage.jsx'
import ArchivePage from './pages/ArchivePage.jsx'

export default function App() {
  return (
    <Routes>
      {/* Landing page – no Navbar, Footer or Sidebar */}
      <Route path="/" element={<LandingPage />} />

      {/* Logged-out pages – a card in the middle, no Navbar, Footer or Sidebar */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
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
      <Route path="/calendar" element={<AppLayout title="יומן" showBack={false}><CalendarPage /></AppLayout>} />
      <Route path="/archive" element={<AppLayout title="ארכיון" showBack={false}><ArchivePage /></AppLayout>} />
      <Route path="/profile" element={<AppLayout title="פרופיל" showBack={false}><ProfilePage /></AppLayout>} />
      <Route
        path="*"
        element={<NotFoundPage />}
      />
    </Routes>
  )
}
