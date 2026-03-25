import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, CircleDollarSign, Building2, LogIn, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { UserRole } from '../../types';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('entrepreneur');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);
    
    try {
      await login(email, password, role);
      navigate(role === 'entrepreneur' ? '/dashboard/entrepreneur' : '/dashboard/investor');
    } catch (err) {
      setError((err as Error).message);
      setIsLoading(false);
    }
  };
  
  const fillDemoCredentials = (userRole: UserRole) => {
    if (userRole === 'entrepreneur') {
      setEmail('sarah@techwave.io');
      setPassword('password123');
    } else {
      setEmail('michael@vcinnovate.com');
      setPassword('password123');
    }
    setRole(userRole);
  };
  
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-[#EBF4F6] px-4">
      {/* Login Box */}
      <div className="w-full max-w-md bg-white rounded-xl shadow-md p-8 space-y-6">
        {/* Header */}
        <div className="flex flex-col items-center space-y-2">
          {/* Logo remains unchanged */}
          <div className="flex justify-center">
            <div className="w-12 h-12 bg-primary-600 rounded-md flex items-center justify-center">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
                <path d="M20 7H4C2.89543 7 2 7.89543 2 9V19C2 20.1046 2.89543 21 4 21H20C21.1046 21 22 20.1046 22 19V9C22 7.89543 21.1046 7 20 7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16 21V5C16 3.89543 15.1046 3 14 3H10C8.89543 3 8 3.89543 8 5V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
          <h2 className="text-2xl font-semibold text-[#09637E] text-center">Sign in to Business Nexus</h2>
          <p className="text-sm text-gray-600 text-center">Connect with investors and entrepreneurs</p>
        </div>

        {/* Error */}
        {error && (
          <div className="flex items-start space-x-2 bg-[#FEE2E2] border border-[#EF4444] text-[#EF4444] px-4 py-3 rounded-md">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Role Selector */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">I am a</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                className={`py-2 px-3 border rounded-md flex items-center justify-center text-sm font-medium transition-colors ${
                  role === 'entrepreneur'
                    ? 'border-[#09637E] bg-[#7AB2B2] text-white'
                    : 'border-gray-300 text-gray-700 hover:bg-[#EBF4F6]'
                }`}
                onClick={() => setRole('entrepreneur')}
              >
                <Building2 size={16} className="mr-1" />
                Entrepreneur
              </button>
              <button
                type="button"
                className={`py-2 px-3 border rounded-md flex items-center justify-center text-sm font-medium transition-colors ${
                  role === 'investor'
                    ? 'border-[#09637E] bg-[#7AB2B2] text-white'
                    : 'border-gray-300 text-gray-700 hover:bg-[#EBF4F6]'
                }`}
                onClick={() => setRole('investor')}
              >
                <CircleDollarSign size={16} className="mr-1" />
                Investor
              </button>
            </div>
          </div>

          {/* Inputs */}
          <Input
            label="Email address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            fullWidth
            startAdornment={<User size={16} />}
          />
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            fullWidth
          />

          {/* Remember & Forgot */}
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 border-gray-300 rounded text-[#09637E] focus:ring-[#088395]"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">Remember me</label>
            </div>
            <div className="text-sm">
              <a href="#" className="font-medium text-[#09637E] hover:text-[#088395]">Forgot your password?</a>
            </div>
          </div>

          {/* Submit */}
          <Button type="submit" fullWidth isLoading={isLoading} leftIcon={<LogIn size={18} />}>
            Sign in
          </Button>
        </form>

        {/* Demo Accounts */}
        <div className="mt-6 text-center">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Demo Accounts</span>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              onClick={() => fillDemoCredentials('entrepreneur')}
              leftIcon={<Building2 size={16} />}
            >
              Entrepreneur Demo
            </Button>
            <Button
              variant="outline"
              onClick={() => fillDemoCredentials('investor')}
              leftIcon={<CircleDollarSign size={16} />}
            >
              Investor Demo
            </Button>
          </div>
        </div>

        {/* Sign Up */}
        <div className="mt-6 text-center text-sm text-gray-500">
          Don't have an account?{' '}
          <Link to="/register" className="text-[#09637E] hover:text-[#088395] font-medium">Sign up</Link>
        </div>
      </div>
    </div>
  );
};