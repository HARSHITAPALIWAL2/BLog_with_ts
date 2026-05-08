import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Register from './pages/Register'
import Login from './pages/Login'
import Home from './pages/Home'
import BlogDetail from './pages/BlogDetail'
import CreateBlog from './pages/CreateBlog'
import Navbar from './components/Navbar'

function App() {
  return (
    <BrowserRouter>
      {/* Navbar har page pe dikhe */}
      <Navbar />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog/:id" element={<BlogDetail />} />
        <Route path="/create" element={<CreateBlog />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App