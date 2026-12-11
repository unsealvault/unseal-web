import { useState } from 'react';
import { toast } from '@/lib/toast';   
import { useQuery } from "@apollo/client/react"; 
import { IUser } from '@/types'; 
import {
  GET_ME,
  loginUser,
  loginWithGoogleUser,
  registerUser,
  requestPasswordReset,
  resendVerificationEmail,
  resetPassword,
  verifyEmail,
} from '@/graphql/auth';


export const useRegister = () => {
  const [isLoading, setIsLoading] = useState(false);

  const register = async (
    name: string,
    email: string,
    password: string,
    referralCode?: string,
  ) => {
    setIsLoading(true);

    try {
      const response: any = await registerUser(name, email, password, referralCode);

      const signUpData = response?.signUp || response?.data?.signUp;

      if (!signUpData || !signUpData.success) {
        throw new Error(signUpData?.message || 'Registration failed.');
      }

      toast.success('Account created! Check your email to verify it.');
      return signUpData;
    } catch (err: any) {
      const message = err?.message || 'Registration failed. Please try again.';
      toast.error(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return { register, isLoading };
};



export const useVerifyEmail = () => {
  const [isLoading, setIsLoading] = useState(false);

  // No toast here — the verify page shows the result
  const verify = async (token: string) => {
    setIsLoading(true);
    try {
      const response = await verifyEmail(token);
      const data = response?.verifyEmail;
      if (!data?.success) {
        throw new Error(data?.message || 'Verification failed.');
      }
      return data;
    } finally {
      setIsLoading(false);
    }
  };

  return { verify, isLoading };
};

export const useResendVerification = () => {
  const [isLoading, setIsLoading] = useState(false);

  const resend = async (email: string) => {
    setIsLoading(true);
    try {
      const response = await resendVerificationEmail(email);
      const data = response?.resendVerificationEmail;
      toast.success('Verification email sent. Check your inbox.');
      return data;
    } catch (err: any) {
      toast.error(err?.message || 'Could not send the email. Please try again.');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return { resend, isLoading };
};

// API doesn't reveal whether the email exists — always a generic message; on success the page shows "check your inbox"
export const useRequestPasswordReset = () => {
  const [isLoading, setIsLoading] = useState(false);

  const requestReset = async (email: string) => {
    setIsLoading(true);
    try {
      const response = await requestPasswordReset(email);
      const data = response?.requestPasswordReset;
      if (!data?.success) {
        throw new Error(data?.message || 'Could not send the reset link. Please try again.');
      }
      return data;
    } catch (err: any) {
      toast.error(err?.message || 'Could not send the reset link. Please try again.');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return { requestReset, isLoading };
};

// No toast here — the reset page shows the result
export const useResetPassword = () => {
  const [isLoading, setIsLoading] = useState(false);

  const reset = async (token: string, newPassword: string) => {
    setIsLoading(true);
    try {
      const response = await resetPassword(token, newPassword);
      const data = response?.resetPassword;
      if (!data?.success) {
        throw new Error(data?.message || 'Could not reset your password.');
      }
      return data;
    } finally {
      setIsLoading(false);
    }
  };

  return { reset, isLoading };
};

export const useGoogleLogin = () => {
  const [isLoading, setIsLoading] = useState(false);

  const loginWithGoogle = async (idToken: string, referralCode?: string) => {
    setIsLoading(true);
    try {
      const result = await loginWithGoogleUser(idToken, referralCode);
      toast.success("Welcome! You're signed in.");
      return result;
    } catch (err: any) {
      toast.error(err?.message || 'Google sign-in failed. Please try again.');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return { loginWithGoogle, isLoading };
};

export const useLogin = () => {
  const [isLoading, setIsLoading] = useState(false);

  const login = async (email: string, password: string) => { 
    
    try {
      const result = await loginUser(email, password); 
      // console.log("Login result:", result.login.message);
      toast.success('Welcome back!');
      return result; 
    } catch (err: any) {
      const message = err.message || "Login failed. Please try again.";
      toast.error(message,);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }; 

  return { login, isLoading };
};



export const useGetCurrentUser = () => {
  const { data, loading, error, refetch } = useQuery<{ me: IUser }>(GET_ME,{
    fetchPolicy: "network-only", 
  });

  const userData = data?.me || null;
  // console.log("use data from graphql hook-:", userData);
  return {
    user: userData,      
    isLoading: loading,  
    error: error,     
    refetchMe: refetch, 
  };
};