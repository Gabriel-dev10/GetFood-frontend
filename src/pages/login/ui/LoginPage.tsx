import { motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/app/providers/auth-provider';
import { validateEmail } from '@/shared/lib/validators';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [isBlocked, setIsBlocked] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isBlocked) return;

    if (!email || !senha) {
      setError('Preencha todos os campos.');
      return;
    }

    if (!validateEmail(email)) {
      setError('E-mail inválido.');
      return;
    }

    setError('');
    setIsLoading(true);

    try {
      await login(email, senha);
      navigate('/');
    } catch (err) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Credenciais inválidas! Verifique seu e-mail e senha.';
      setError(typeof msg === 'string' ? msg : 'Credenciais inválidas.');
      setIsLoading(false);
      setAttempts(prev => prev + 1);
    }
  };

  useEffect(() => {
    if (attempts >= 3) {
      setIsBlocked(true);
      setAttempts(0);
      setSecondsLeft(60);
    }
  }, [attempts]);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (isBlocked && secondsLeft > 0) {
      setError(`Muitas tentativas falhas. Tente novamente em ${secondsLeft}s.`);
      timer = setInterval(() => {
        setSecondsLeft(prev => prev - 1);
      }, 1000);
    } else if (isBlocked && secondsLeft === 0) {
      setIsBlocked(false);
      setError('');
      navigate('/login/esqueceu-senha');
    }
    return () => clearInterval(timer);
  }, [isBlocked, secondsLeft, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-12 bg-gradient-to-tr from-[#1a1a1a] to-black">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="w-full max-w-md bg-gradient-to-br from-[#1e1e1e] to-[#2b2b2b] rounded-3xl shadow-2xl p-8 border border-white/10 text-white"
      >
        <h1 className="text-3xl font-extrabold text-center mb-8 select-none">
          <span className="text-[#ff7043]">.</span>Get<span className="text-[#ff7043]">Food</span>
        </h1>

        <h2 className="text-xl font-semibold text-center mb-6 text-gray-200">Entrar na sua conta</h2>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-1">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="exemplo@gmail.com"
              className="w-full px-4 py-3 rounded-lg bg-[#2a2a2a] border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#ff7043] text-gray-200 placeholder-gray-500"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="relative">
            <label htmlFor="senha" className="block text-sm font-medium text-gray-400 mb-1">
              Senha
            </label>
            <input
              id="senha"
              type={showPassword ? 'text' : 'password'}
              placeholder="Digite sua senha"
              className="w-full px-4 py-3 pr-10 rounded-lg bg-[#2a2a2a] border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#ff7043] text-gray-200 placeholder-gray-500"
              value={senha}
              onChange={e => setSenha(e.target.value)}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-9 text-gray-400 hover:text-gray-200"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {error && <p className="text-red-500 text-sm font-medium text-center">{error}</p>}

          <div className="text-right">
            <Link to="/login/esqueceu-senha" className="text-sm text-[#ff7043] hover:underline">
              Esqueceu a senha?
            </Link>
          </div>

          <button
            type="submit"
            className={`w-full bg-gradient-to-r from-[#ff7043] to-[#ff5722] hover:from-[#ff5722] hover:to-[#e64a19] text-white font-semibold py-3 rounded-full shadow-lg transition-all ${
              isLoading || isBlocked ? 'opacity-50 cursor-not-allowed' : ''
            }`}
            disabled={isLoading || isBlocked}
          >
            {isLoading ? 'Entrando...' : isBlocked ? 'Bloqueado' : 'Entrar'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-400">
          <p>
            Não tem uma conta?{' '}
            <Link to="/cadastrar" className="text-[#ff7043] hover:underline">
              Criar
            </Link>
          </p>
          <Link to="/" className="block mt-2 text-[#ff7043] hover:underline">
            Voltar à página inicial
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
