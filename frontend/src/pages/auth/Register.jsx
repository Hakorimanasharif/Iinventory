import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight, Code } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import Alert from '../../components/Alert.jsx';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await register(name, email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please check your details.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4 font-sans">
      <div className="w-full max-w-[1100px] bg-white rounded-[2rem] shadow-2xl shadow-slate-200 overflow-hidden flex min-h-[600px]">
        {/* Left Side - Image/Branding */}
        <div className="hidden lg:flex flex-col justify-between w-1/2 bg-primary-600 p-12 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-30 pointer-events-none">
            <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] bg-white rounded-full blur-[150px]"></div>
            <div className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] bg-primary-900 rounded-full blur-[150px]"></div>
          </div>
          
          <div className="relative z-10 flex items-center gap-3">
            <div className="w-10 h-10 bg-white text-primary-600 rounded-xl flex items-center justify-center font-bold text-xl">I</div>
            <span className="text-2xl font-black tracking-tight">InventoryPro</span>
          </div>

          <div className="relative z-10">
            <h1 className="text-5xl font-black leading-tight mb-6">
              Join the <br />
              <span className="text-primary-950">Revolution</span> <br />
              in Logistics.
            </h1>
            <p className="text-primary-100 text-lg max-w-sm">
              Get started with our enterprise-grade inventory management tools and optimize your supply chain today.
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-6">
             <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-md border border-white/10">
               <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
               <span className="text-xs font-bold uppercase tracking-widest">System Online</span>
             </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="w-full lg:w-1/2 p-8 md:p-16 flex flex-col justify-center">
          <div className="max-w-md mx-auto w-full">
            <div className="mb-10">
              <h2 className="text-3xl font-black text-slate-900 mb-2">Create Account</h2>
              <p className="text-slate-500 font-medium">Start your 14-day free trial today.</p>
            </div>

            {error && (
              <div className="mb-6 animate-in fade-in slide-in-from-top-2 duration-300">
                <Alert variant="error" message={error} onClose={() => setError('')} />
              </div>
            )}

            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="space-y-1">
                <label className="text-sm font-bold text-slate-700">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe" 
                    required
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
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

              <div className="space-y-1">
                <label className="text-sm font-bold text-slate-700">Password</label>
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

              <button type="submit" className="w-full bg-primary-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-primary-700 transition-all active:scale-[0.98] group mt-4">
                Get Started <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>

            <div className="my-6 flex items-center gap-4">
              <div className="h-px bg-slate-100 flex-1"></div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">or sign up with</span>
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

            <p className="mt-8 text-center text-slate-600 font-medium">
              Already have an account? <Link to="/login" className="text-primary-600 font-bold hover:underline">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
