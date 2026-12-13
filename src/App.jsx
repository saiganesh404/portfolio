import './App.css'
import NavBar from './component/NavBar'
import Home from "./pages/Home"
import Projects from "./pages/Projects"
import About from "./pages/About"
import Skills from "./pages/Skills"
import Blogs from "./pages/Blogs"
import BlogPost from "./pages/BlogPost"
import { HashRouter, Routes, Route, Link } from 'react-router'

function NotFound() {
  return (
    <div style={{ padding: '15px' }}>
      <h1>404 - Page Not Found</h1>
      <p style={{ marginTop: '1rem', color: '#a0a0a0' }}>
        The page you are looking for does not exist.{' '}
        <Link to="/" style={{ color: 'white' }}>Go home</Link>
      </p>
    </div>
  )
}

export default function App() {
  return (
    <div className="main">
      <HashRouter>
        <NavBar />
        <main className='main-content'>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/about' element={<About />} />
            <Route path='/skills' element={<Skills />} />
            <Route path='/projects' element={<Projects />} />
            <Route path='/blogs' element={<Blogs />} />
            <Route path='/blogs/:slug' element={<BlogPost />} />
            <Route path='*' element={<NotFound />} />
          </Routes>
        </main>
      </HashRouter>
    </div>
  )
}
