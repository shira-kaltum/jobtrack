import { useLocation } from 'react-router-dom'
import Navbar from '../Navbar/Navbar.jsx'
import Footer from '../Footer/Footer.jsx'
import Sidebar from '../Sidebar/Sidebar.jsx'
import './AppLayout.css'

/**
 * Frame for every app screen (all pages except the landing page).
 * Mobile: Navbar on top, content, Footer at the bottom.
 * Desktop (from 1024px): Sidebar on the right instead of the Footer, content up to 1200px wide.
 * Background: one warm paper color.
 * The content is keyed by the page address, so every new page fades in.
 *
 * Props: title, showBack, action – passed to the Navbar; navbar={false} hides it.
 */
export default function AppLayout({ title, showBack, action, navbar = true, children }) {
  const { pathname } = useLocation()

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="app-column">
        {navbar && <Navbar title={title} showBack={showBack} action={action} />}
        <main key={pathname} className="app-main">
          {children}
        </main>
      </div>
      <Footer />
    </div>
  )
}
