
import { graphqlRequest } from "@/lib/gqlClient";
import {
  RegisterResponse,
  ResendVerificationResponse,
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
  }
}
`;


export const registerUser = async (
  name: string,
  email: string,
  password: string,
): Promise<RegisterResponse> => {

  return graphqlRequest(
    SIGN_UP_MUTATION,
    {
      input: {
       name: name.trim(),
        email: email.trim().toLowerCase(),
        password: password,
      },
    },
  );
};

export const loginUser = async (email: string, password: string) => {
  return graphqlRequest(LOGIN_MUTATION, {
    loginInput: { email, password },
  });
};

// API-র সেট করা cookie শুধু API-ই মুছতে পারে — তাই browser থেকে (credentials: include) backend-এর logout কল করতে হয়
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
