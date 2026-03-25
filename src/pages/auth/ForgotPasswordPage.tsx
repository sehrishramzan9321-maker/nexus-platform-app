import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

export const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { forgotPassword } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await forgotPassword(email);
      setIsSubmitted(true);
    } catch (error) {
      // handle error if needed
    } finally {
      setIsLoading(false);
    }
  };

  // Minimal container style
  const containerClasses = "min-h-screen flex flex-col justify-center items-center bg-gray-50 px-4";

  // Minimal card style
  const cardClasses = "w-full max-w-md bg-white rounded-xl shadow-md p-6 space-y-6";

  // Minimal heading
  const headingClasses = "text-2xl font-semibold text-gray-900 text-center";

  // Minimal description
  const descriptionClasses = "text-sm text-gray-500 text-center";

  if (isSubmitted) {
    return (
      <div className={containerClasses}>
        <div className={cardClasses}>
          <div className="flex flex-col items-center space-y-4">
            <Mail className="w-12 h-12 text-blue-600" />
            <h2 className={headingClasses}>Check your email</h2>
            <p className={descriptionClasses}>
              We've sent password reset instructions to <strong>{email}</strong>.
            </p>
          </div>
          
          <div className="space-y-3 mt-4">
            <p className="text-sm text-gray-400 text-center">
              Didn't receive the email? Check your spam folder or try again.
            </p>

            <Button
              variant="outline"
              fullWidth
              onClick={() => setIsSubmitted(false)}
            >
              Try again
            </Button>

            <Link to="/login">
              <Button variant="ghost" fullWidth leftIcon={<ArrowLeft size={18} />}>
                Back to login
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={containerClasses}>
      <div className={cardClasses}>
        <div className="flex flex-col items-center space-y-4">
          <Mail className="w-12 h-12 text-blue-600" />
          <h2 className={headingClasses}>Forgot your password?</h2>
          <p className={descriptionClasses}>
            Enter your email and we'll send instructions to reset your password.
          </p>
        </div>

        <form className="space-y-4 mt-4" onSubmit={handleSubmit}>
          <Input
            label="Email address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            fullWidth
            startAdornment={<Mail size={18} />}
          />

          <Button type="submit" fullWidth isLoading={isLoading}>
            Send reset instructions
          </Button>

          <Link to="/login">
            <Button variant="ghost" fullWidth leftIcon={<ArrowLeft size={18} />}>
              Back to login
            </Button>
          </Link>
        </form>
      </div>
    </div>
  );
};