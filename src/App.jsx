import { Routes, Route } from 'react-router-dom'
import AppLayout from './components/AppLayout/AppLayout.jsx'
import LandingPage from './pages/LandingPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import ForgotPasswordPage from './pages/ForgotPasswordPage.jsx'
import HomePage from './pages/HomePage.jsx'
import ApplicationDetail from './pages/ApplicationDetail.jsx'
import NewApplication from './pages/NewApplication.jsx'
import PasteUpdate from './pages/PasteUpdate.jsx'
import ProfilePage from './pages/ProfilePage.jsx'

const favorite = { icon: 'heart', label: 'שמירה במועדפים', tone: 'primary' }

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
        element={<AppLayout title="מועמדות חדשה"><NewApplication /></AppLayout>}
      />
      <Route
        path="/applications/:id"
        element={<AppLayout title="פרטי מועמדות" action={favorite}><ApplicationDetail /></AppLayout>}
      />
      <Route path="/update" element={<AppLayout title="זיהוי ועדכון"><PasteUpdate /></AppLayout>} />
      <Route path="/profile" element={<AppLayout title="פרופיל" showBack={false}><ProfilePage /></AppLayout>} />
      <Route
        path="*"
        element={<AppLayout title="העמוד לא נמצא"><p className="empty">העמוד לא נמצא</p></AppLayout>}
      />
    </Routes>
  )
}
