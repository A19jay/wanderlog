import { useState } from 'react';
import { LoginForm } from './LoginForm';
import { SignupForm } from './SignupForm';

export const Auth = ({ onSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-500 to-blue-600 flex items-center justify-center p-4">
      {isLogin ? (
        <LoginForm onSuccess={onSuccess} onToggle={() => setIsLogin(false)} />
      ) : (
        <SignupForm onSuccess={onSuccess} onToggle={() => setIsLogin(true)} />
      )}
    </div>
  );
};