import { useNavigate } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate()

  return (
    <nav className="bg-white border-b px-6 py-4 flex justify-between items-center">
      
      {/* Logo */}
      <h1
        onClick={() => navigate('/')}
        className="text-xl font-bold cursor-pointer text-blue-600"
      >
        📝 BlogApp
      </h1>

      {/* Buttons */}
      <div className="flex gap-4">
        <button
          onClick={() => navigate('/create')}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
        >
          + Naya Blog
        </button>

        <button
          onClick={() => navigate('/login')}
          className="border px-4 py-2 rounded-lg hover:bg-gray-50"
        >
          Login
        </button>

        <button
          onClick={() => navigate('/register')}
          className="border px-4 py-2 rounded-lg hover:bg-gray-50"
        >
          Register
        </button>
      </div>

    </nav>
  )
}

export default Navbar