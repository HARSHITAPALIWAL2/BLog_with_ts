import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

// Register se chhota schema — sirf email aur password
const loginSchema = z.object({
  email: z.string().email('Sahi email daalo'),
  password: z.string().min(6, 'Password 6 letters se bada hona chahiye'),
})

type LoginForm = z.infer<typeof loginSchema>

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = (data: LoginForm) => {
    console.log(data)
    // baad mein API call karenge
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8">

          {/* Top */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-2xl">👋</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-800">Wapas aao!</h1>
            <p className="text-gray-500 text-sm mt-1">Login karo apne account mein</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">

            {/* Email */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                Email Address
              </label>
              <input
                {...register('email')}
                placeholder="harsh@gmail.com"
                className={`w-full border rounded-xl px-4 py-3 text-sm outline-none transition-all
                  ${errors.email
                    ? 'border-red-400 bg-red-50 focus:border-red-500'
                    : 'border-gray-200 bg-gray-50 focus:border-indigo-500 focus:bg-white'
                  }`}
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">⚠️ {errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                Password
              </label>
              <input
                {...register('password')}
                type="password"
                placeholder="tera password"
                className={`w-full border rounded-xl px-4 py-3 text-sm outline-none transition-all
                  ${errors.password
                    ? 'border-red-400 bg-red-50 focus:border-red-500'
                    : 'border-gray-200 bg-gray-50 focus:border-indigo-500 focus:bg-white'
                  }`}
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">⚠️ {errors.password.message}</p>
              )}
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition-all duration-200 mt-2"
            >
              Login Karo 🚀
            </button>

          </form>

          {/* Bottom */}
          <p className="text-center text-sm text-gray-500 mt-6">
            Account nahi hai?{' '}
            <a href="/register" className="text-indigo-600 font-semibold hover:underline">
              Register karo
            </a>
          </p>

        </div>
      </div>
    </div>
  )
}

export default Login