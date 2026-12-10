// user.ts - GraphQL queries/mutations for the profile page.
// `me` is normalized as User:<_id> in the Apollo cache, so mutation responses
// also update the navbar's GET_ME automatically.
import { gql } from "@apollo/client";

export const GET_MY_PROFILE = gql`
  query GetMyProfile {
    me {
      _id
      name
      email
      createdAt
      profilePhoto
      penName
      bio
      backupEmail
      preferences {
        defaultPublicAnonymous
        reminderOneMonth
        reminderOneWeek
      }
    }
  }
`;

// Counts only — unlike myLetters, doesn't decrypt every letter
export const GET_MY_LETTER_STATS = gql`
  query GetMyLetterStats {
    myLetterStats {
      total
      locked
      unsealed
    }
  }
`;

export const UPDATE_MY_PROFILE = gql`
  mutation UpdateMyProfile($input: UpdateProfileInput!) {
    updateMyProfile(input: $input) {
      _id
      name
      penName
      bio
      backupEmail
    }
  }
`;

// Both return _id + profilePhoto, so the Apollo cache updates the profile page and the navbar avatar.
export const UPDATE_MY_PROFILE_PHOTO = gql`
  mutation UpdateMyProfilePhoto($input: UpdateProfilePhotoInput!) {
    updateMyProfilePhoto(input: $input) {
      _id
      profilePhoto
    }
  }
`;

export const REMOVE_MY_PROFILE_PHOTO = gql`
  mutation RemoveMyProfilePhoto {
    removeMyProfilePhoto {
      _id
      profilePhoto
    }
  }
`;

export const UPDATE_MY_PREFERENCES = gql`
  mutation UpdateMyPreferences($input: UpdatePreferencesInput!) {
    updateMyPreferences(input: $input) {
      _id
      preferences {
        defaultPublicAnonymous
        reminderOneMonth
        reminderOneWeek
      }
    }
  }
`;

export const CHANGE_MY_PASSWORD = gql`
  mutation ChangeMyPassword($input: ChangePasswordInput!) {
    changeMyPassword(input: $input) {
      statusCode
      success
      message
    }
  }
`;

export const DELETE_MY_ACCOUNT = gql`
  mutation DeleteMyAccount($input: DeleteAccountInput!) {
    deleteMyAccount(input: $input) {
      statusCode
      success
      message
    }
  }
`;

// ---------- ADMIN ----------
export const ADMIN_USERS = gql`
  query AdminUsers($search: String, $limit: Int) {
    adminUsers(search: $search, limit: $limit) {
      _id
      name
      email
      role
      status
      isEmailVerified
      createdAt
    }
  }
`;

export const SUSPEND_USER = gql`
  mutation SuspendUser($userId: ID!) {
    suspendUser(userId: $userId) {
      _id
      status
    }
  }
`;

export const UNSUSPEND_USER = gql`
  mutation UnsuspendUser($userId: ID!) {
    unsuspendUser(userId: $userId) {
      _id
      status
    }
  }
`;
