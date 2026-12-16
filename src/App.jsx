import { Routes, Route, Link } from 'react-router-dom'
import Board from './pages/Board.jsx'
import ApplicationDetail from './pages/ApplicationDetail.jsx'
import NewApplication from './pages/NewApplication.jsx'
import PasteUpdate from './pages/PasteUpdate.jsx'
import BottomNav from './components/BottomNav.jsx'

export default function App() {
  return (
    <div className="app">
      <header className="topbar">
        <Link to="/" className="logo">ג'ובטרק</Link>
      </header>
      <main className="content">
        <Routes>
          <Route path="/" element={<Board />} />
          <Route path="/application/:id" element={<ApplicationDetail />} />
          <Route path="/new" element={<NewApplication />} />
          <Route path="/paste" element={<PasteUpdate />} />
          <Route path="*" element={<p className="empty">העמוד לא נמצא</p>} />
        </Routes>
      </main>
      <BottomNav />
    </div>
  )
}