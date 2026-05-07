import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Code } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import Alert from '../../components/Alert.jsx';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4 font-sans">
      <div className="w-full max-w-[1100px] bg-white rounded-[2rem] shadow-2xl shadow-slate-200 overflow-hidden flex min-h-[600px]">
        {/* Left Side - Image/Branding */}
        <div className="hidden lg:flex flex-col justify-between w-1/2 bg-slate-900 p-12 text-white relative">
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary-500 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary-800 rounded-full blur-[120px]"></div>
          </div>
          
          <div className="relative z-10 flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center font-bold text-xl">I</div>
            <span className="text-2xl font-black tracking-tight">InventoryPro</span>
          </div>

          <div className="relative z-10">
            <h1 className="text-5xl font-black leading-tight mb-6">
              Precision <br />
              <span className="text-primary-500">Inventory</span> <br />
              Management.
            </h1>
            <p className="text-slate-400 text-lg max-w-sm">
              The world's most advanced spare parts tracking system for modern workshops and distributors.
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center text-[10px] font-bold">
                  {i === 4 ? '+2k' : ''}
                </div>
              ))}
            </div>
            <p className="text-sm text-slate-400 font-medium">Trusted by 2,000+ businesses worldwide.</p>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="w-full lg:w-1/2 p-8 md:p-16 flex flex-col justify-center">
          <div className="max-w-md mx-auto w-full">
            <div className="mb-10">
              <h2 className="text-3xl font-black text-slate-900 mb-2">Welcome Back</h2>
              <p className="text-slate-500 font-medium">Please enter your details to sign in.</p>
            </div>

            {error && (
              <div className="mb-6 animate-in fade-in slide-in-from-top-2 duration-300">
                <Alert variant="error" message={error} onClose={() => setError('')} />
              </div>
            )}

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com" 
                    required
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-bold text-slate-700">Password</label>
                  <a href="#" className="text-xs font-bold text-primary-600 hover:underline">Forgot?</a>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••" 
                    required
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 py-2">
                <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
                <span className="text-sm text-slate-600 font-medium">Remember for 30 days</span>
              </div>

              <button type="submit" className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all active:scale-[0.98] group">
                Sign In <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>

            <div className="my-8 flex items-center gap-4">
              <div className="h-px bg-slate-100 flex-1"></div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">or continue with</span>
              <div className="h-px bg-slate-100 flex-1"></div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-2 py-3 border border-slate-200 rounded-2xl font-bold text-slate-700 hover:bg-slate-50 transition-colors">
                <Code className="w-5 h-5" /> GitHub
              </button>
              <button className="flex items-center justify-center gap-2 py-3 border border-slate-200 rounded-2xl font-bold text-slate-700 hover:bg-slate-50 transition-colors">
                <span className="w-5 h-5 flex items-center justify-center font-black">G</span> Google
              </button>
            </div>

            <p className="mt-10 text-center text-slate-600 font-medium">
              Don't have an account? <Link to="/register" className="text-primary-600 font-bold hover:underline">Sign up for free</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
