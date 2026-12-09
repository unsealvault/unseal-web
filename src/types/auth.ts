// src/types/auth.ts
export interface User {
  _id: string;
  email: string;
  name?: string;
  role: string;
  status: string;
}

export interface AuthResponseData {
  statusCode: number;
  success: boolean;
  message: string;
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface SignUpVariables {
  input: {
    email: string;
    password: string;
    name?: string;
    referralCode?: string;
  };
}

export interface LoginVariables {
  loginInput: {
    email: string;
    password: string;
  };
}

// signUp / verifyEmail / resendVerificationEmail — তিনটাই শুধু message ফেরত দেয়
export interface AuthMessage {
  statusCode: number;
  success: boolean;
  message: string;
}

export interface RegisterResponse {
  signUp: AuthMessage;
}

export interface VerifyEmailResponse {
  verifyEmail: AuthMessage;
}

export interface ResendVerificationResponse {
  resendVerificationEmail: AuthMessage;
}

export interface ForgotPasswordResponse {
  requestPasswordReset: AuthMessage;
}

export interface ResetPasswordResponse {
  resetPassword: AuthMessage;
}
