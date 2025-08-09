import { useState } from 'react';
import { Link, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { login } = useAuth();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const selectedPlan = searchParams.get('plan');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    try {
      await login(email, password);
      const from = location.state?.from?.pathname || '/';
      
      if (selectedPlan) {
        // Redirect to payment/subscription page with selected plan
        navigate(`/subscription?plan=${encodeURIComponent(selectedPlan)}`, { replace: true });
      } else {
        navigate(from, { replace: true });
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <section className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <Container className="max-w-md w-full">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900">Welcome Back</h1>
          <p className="mt-2 text-gray-600">
            Log in to your Timeframe-Fx account
            {selectedPlan && (
              <span className="block mt-1 text-primary-600 font-medium">
                Continue with {selectedPlan} plan
              </span>
            )}
          </p>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-center text-2xl">
              <Lock className="mr-2" size={20} />
              Sign In
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
                  {error}
                </div>
              )}
              
              <Input
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
              
              <div className="text-sm text-gray-600 bg-blue-50 p-3 rounded-md">
                <p><strong>Demo Credentials:</strong></p>
                <p>Student: student@example.com / password123</p>
                <p>Admin: admin@example.com / password123</p>
              </div>
              
              <div className="relative">
                <Input
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  className="absolute right-3 top-8 text-gray-500 hover:text-gray-700"
                  onClick={togglePasswordVisibility}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                    Remember me
                  </label>
                </div>
                
                <div className="text-sm">
                  <Link to="/forgot-password" className="font-medium text-primary-600 hover:text-primary-500">
                    Forgot your password?
                  </Link>
                </div>
              </div>
              
              <Button
                type="submit"
                variant="primary"
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Signing in...
                  </div>
                ) : (
                  'Sign In'
                )}
              </Button>
            </form>
            
            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">Or continue with</span>
                </div>
              </div>
              
              <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  className="w-full inline-flex justify-center py-2.5 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.5 12.5C22.5 10.7764 22.0479 9.09227 21.1924 7.6099C20.3368 6.12752 19.0659 4.90066 17.5329 4.07513C15.9998 3.24961 14.235 2.86084 12.4884 2.9555C10.7418 3.05016 9.0532 3.62043 7.6289 4.6C6.2046 5.57958 5.10064 6.9203 4.44684 8.48365C3.79304 10.047 3.61054 11.7652 3.92003 13.4339C4.22951 15.1025 5.01975 16.6558 6.19975 17.9012C7.37976 19.1467 8.90361 20.0358 10.5877 20.47V14.97H8.07769V12.5H10.5877V10.625C10.5877 8.475 11.9327 7.25 13.8452 7.25C14.7452 7.25 15.6877 7.4 15.6877 7.4V9.85H14.6452C13.6202 9.85 13.1627 10.525 13.1627 11.25V12.5H15.5877L15.1802 14.97H13.1627V20.47C15.1821 19.9661 16.9678 18.8066 18.2199 17.1779C19.472 15.5492 20.1173 13.5494 20.0523 11.5145C19.9873 9.4796 19.2154 7.5267 17.8798 5.99015C16.5441 4.4536 14.7343 3.43374 12.7502 3.1084C10.7661 2.78305 8.73135 3.17373 7.02514 4.21536C5.31893 5.25698 4.04229 6.89197 3.4111 8.81313C2.77991 10.7343 2.83427 12.8022 3.56713 14.6907C4.29999 16.5792 5.66965 18.1529 7.42769 19.12" fill="#DB4437" />
                  </svg>
                  Google
                </button>
                
                <button
                  type="button"
                  className="w-full inline-flex justify-center py-2.5 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M24 12.073C24 5.40365 18.629 0 12 0C5.37097 0 0 5.40365 0 12.073C0 18.0988 4.38823 23.0935 10.125 24V15.563H7.07661V12.073H10.125V9.41306C10.125 6.38751 11.9153 4.71627 14.6574 4.71627C15.9706 4.71627 17.3439 4.95189 17.3439 4.95189V7.92146H15.8303C14.34 7.92146 13.875 8.85225 13.875 9.8069V12.073H17.2031L16.6708 15.563H13.875V24C19.6118 23.0935 24 18.0988 24 12.073Z" fill="#1877F2" />
                  </svg>
                  Facebook
                </button>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <p className="mt-6 text-center text-sm text-gray-600">
          Don't have an account?{' '}
          <Link 
            to={selectedPlan ? `/register?plan=${encodeURIComponent(selectedPlan)}` : '/register'} 
            className="font-medium text-primary-600 hover:text-primary-500"
          >
            Register now
          </Link>
        </p>
      </Container>
    </section>
  );
}