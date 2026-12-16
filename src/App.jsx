import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar.jsx'
import Footer from './components/Footer/Footer.jsx'
import LandingPage from './pages/LandingPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import ForgotPasswordPage from './pages/ForgotPasswordPage.jsx'
import Board from './pages/Board.jsx'
import ApplicationDetail from './pages/ApplicationDetail.jsx'
import NewApplication from './pages/NewApplication.jsx'
import PasteUpdate from './pages/PasteUpdate.jsx'
import ProfilePage from './pages/ProfilePage.jsx'

// A screen with the shared Navbar on top and Footer at the bottom
function Screen({ title, showBack, action, children }) {
  return (
    <div className="app">
      <Navbar title={title} showBack={showBack} action={action} />
      <main className="content">{children}</main>
      <Footer />
    </div>
  )
}

const notifications = { icon: 'bell', label: 'התראות' }
const favorite = { icon: 'heart', label: 'שמירה במועדפים', tone: 'primary' }

export default function App() {
  return (
    <Routes>
      {/* Landing page – no Navbar or Footer */}
      <Route path="/" element={<LandingPage />} />

      <Route path="/login" element={<Screen title="התחברות"><LoginPage /></Screen>} />
      <Route path="/register" element={<Screen title="הרשמה"><RegisterPage /></Screen>} />
      <Route path="/forgot-password" element={<Screen title="שכחתי סיסמה"><ForgotPasswordPage /></Screen>} />
      <Route
        path="/home"
        element={<Screen title="המסלול שלי" showBack={false} action={notifications}><Board /></Screen>}
      />
      <Route path="/applications/new" element={<Screen title="מועמדות חדשה"><NewApplication /></Screen>} />
      <Route
        path="/applications/:id"
        element={<Screen title="פרטי מועמדות" action={favorite}><ApplicationDetail /></Screen>}
      />
      <Route path="/update" element={<Screen title="זיהוי ועדכון"><PasteUpdate /></Screen>} />
      <Route path="/profile" element={<Screen title="פרופיל" showBack={false}><ProfilePage /></Screen>} />
      <Route path="*" element={<Screen title="העמוד לא נמצא"><p className="empty">העמוד לא נמצא</p></Screen>} />
    </Routes>
  )
}
