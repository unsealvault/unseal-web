
import { graphqlRequest } from "@/lib/gqlClient";
import {
  ForgotPasswordResponse,
  RegisterResponse,
  ResendVerificationResponse,
  ResetPasswordResponse,
  VerifyEmailResponse,
} from "@/types/auth";
import { gql } from "@apollo/client";

export const SIGN_UP_MUTATION = `
mutation SignUp($input: SignUpInput!) {
  signUp(input: $input) {
    statusCode
    success
    message
  }
}
`;


export const VERIFY_EMAIL_MUTATION = `
mutation VerifyEmail($input: VerifyEmailInput!) {
  verifyEmail(input: $input) {
    statusCode
    success
    message
  }
}
`;

export const RESEND_VERIFICATION_MUTATION = `
mutation ResendVerificationEmail($input: ResendVerificationInput!) {
  resendVerificationEmail(input: $input) {
    statusCode
    success
    message
  }
}
`;

export const REQUEST_PASSWORD_RESET_MUTATION = `
mutation RequestPasswordReset($input: ForgotPasswordInput!) {
  requestPasswordReset(input: $input) {
    statusCode
    success
    message
  }
}
`;

export const RESET_PASSWORD_MUTATION = `
mutation ResetPassword($input: ResetPasswordInput!) {
  resetPassword(input: $input) {
    statusCode
    success
    message
  }
}
`;

export const LOGIN_MUTATION = `
mutation login($loginInput: LoginInput!) {
  login(loginInput: $loginInput) {
    statusCode
    success
    message
    accessToken
    refreshToken
    user { 
     _id
    }
  }
}
`;


export const GOOGLE_LOGIN_MUTATION = `
mutation LoginWithGoogle($input: GoogleLoginInput!) {
  loginWithGoogle(input: $input) {
    statusCode
    success
    message
    user {
      _id
    }
  }
}
`;

export const LOGOUT_MUTATION = `
mutation Logout {
  logout {
    statusCode
    success
    message
  }
}
`;

export const GET_ME = gql`
  query GetMe {
  me {
     _id
    name
    email
    role
    profilePhoto
  }
}
`;


export const registerUser = async (
  name: string,
  email: string,
  password: string,
  referralCode?: string,
): Promise<RegisterResponse> => {

  return graphqlRequest(
    SIGN_UP_MUTATION,
    {
      input: {
       name: name.trim(),
        email: email.trim().toLowerCase(),
        password: password,
        ...(referralCode?.trim() ? { referralCode: referralCode.trim() } : {}),
      },
    },
  );
};

export const loginUser = async (email: string, password: string) => {
  return graphqlRequest(LOGIN_MUTATION, {
    loginInput: { email, password },
  });
};

// Cookies set by the API can only be cleared by the API — call the backend logout from the browser (credentials: include)
export const logoutUser = async () => {
  return graphqlRequest(LOGOUT_MUTATION);
};

export const verifyEmail = async (token: string): Promise<VerifyEmailResponse> => {
  return graphqlRequest(VERIFY_EMAIL_MUTATION, { input: { token } });
};

export const resendVerificationEmail = async (
  email: string,
): Promise<ResendVerificationResponse> => {
  return graphqlRequest(RESEND_VERIFICATION_MUTATION, {
    input: { email: email.trim().toLowerCase() },
  });
};

// ⚠️ Mutation name `requestPasswordReset` is also in CAPTCHA_OPERATION in lib/auth-fetch.ts (sends the Turnstile token)
export const requestPasswordReset = async (
  email: string,
): Promise<ForgotPasswordResponse> => {
  return graphqlRequest(REQUEST_PASSWORD_RESET_MUTATION, {
    input: { email: email.trim().toLowerCase() },
  });
};

export const resetPassword = async (
  token: string,
  newPassword: string,
): Promise<ResetPasswordResponse> => {
  return graphqlRequest(RESET_PASSWORD_MUTATION, {
    input: { token, newPassword },
  });
};

// ⚠️ Mutation name `loginWithGoogle` is also in AUTH_OPERATION in lib/auth-fetch.ts (no refresh+retry on failure)
// referralCode (optional) only applies when a new account is created
export const loginWithGoogleUser = async (
  idToken: string,
  referralCode?: string,
) => {
  return graphqlRequest(GOOGLE_LOGIN_MUTATION, {
    input: {
      idToken,
      ...(referralCode?.trim() ? { referralCode: referralCode.trim() } : {}),
    },
  });
};
