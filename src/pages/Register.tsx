import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const registerSchema = z.object({
  name: z.string().min(2, 'Naam kam se kam 2 letters ka hona chahiye'),
  email: z.string().email('Sahi email daalo'),
  password: z.string().min(6, 'Password 6 letters se bada hona chahiye'),
})

type RegisterForm = z.infer<typeof registerSchema>

function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
  })

  const onSubmit = (data: RegisterForm) => {
    console.log(data)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8">

          {/* Top */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-2xl">✍️</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-800">Account banao</h1>
            <p className="text-gray-500 text-sm mt-1">Blog likhna shuru karo aaj se</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">

            {/* Name */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                Poora Naam
              </label>
              <input
                {...register('name')}
                placeholder="Jaise: Harsh Sharma"
                className={`w-full border rounded-xl px-4 py-3 text-sm outline-none transition-all
                  ${errors.name 
                    ? 'border-red-400 bg-red-50 focus:border-red-500' 
                    : 'border-gray-200 bg-gray-50 focus:border-indigo-500 focus:bg-white'
                  }`}
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                  ⚠️ {errors.name.message}
                </p>
              )}
            </div>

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
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                  ⚠️ {errors.email.message}
                </p>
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
                placeholder="kam se kam 6 letters"
                className={`w-full border rounded-xl px-4 py-3 text-sm outline-none transition-all
                  ${errors.password 
                    ? 'border-red-400 bg-red-50 focus:border-red-500' 
                    : 'border-gray-200 bg-gray-50 focus:border-indigo-500 focus:bg-white'
                  }`}
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                  ⚠️ {errors.password.message}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition-all duration-200 mt-2"
            >
              Register Karo 🚀
            </button>

          </form>

          {/* Bottom link */}
          <p className="text-center text-sm text-gray-500 mt-6">
            Pehle se account hai?{' '}
            <a href="/login" className="text-indigo-600 font-semibold hover:underline">
              Login karo
            </a>
          </p>

        </div>
      </div>
    </div>
  )
}

export default Register