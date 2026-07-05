import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useThemeStore } from './store/themeStore'
import Layout from './components/Layout'
import Home from './pages/Home'
import TopicPage from './pages/TopicPage'
import Roadmap from './pages/Roadmap'
import Playground from './pages/Playground'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Profile from './pages/Profile'
import NotFound from './pages/NotFound'

function App() {
  const { theme } = useThemeStore()

  return (
    <div className={theme}>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="/roadmap" element={<Roadmap />} />
            <Route path="/playground" element={<Playground />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/:category/:topic" element={<TopicPage />} />
          </Route>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App
