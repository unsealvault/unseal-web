import { UserLetter } from "@/types";
import { gql } from "@apollo/client";

export interface GetMyLetterByIdResponse {
  getMyLetterById: UserLetter | null;
}

export interface GetMyLetterByIdVariables {
  id: string;
}

export const SEAL_LETTER_MUTATION = gql`
  mutation SealDirectLetter($input: CreateLetterInput!) {
    sealLetter(input: $input) {
      _id
      userId
      recipientEmail
      deliverAt
      audience
      visibility
      authorName 
      images
      audio
      videos
      files
      pointsCost
    }
  }
`;

export const GET_PUBLIC_LETTERS_QUERY = gql`
  query GetPublicLetters {
    publicLetters {
      _id 
    content
    status
    audience
    authorName
    images
    audio
    videos
    files
    createdAt
    deliverAt
    }
  }
`;

export const GET_MY_LETTERS_QUERY = gql`
  query GetMyPublicLetterItems {
    myLetters {
      _id
      recipientEmail
      content
      status
      deliverAt
      createdAt
      audience
      visibility
      authorName
      images
      audio
      videos
      files
      pointsCost
    }
  }
`;

export const GET_MY_LETTER_BY_ID = gql`
  query GetMyLetterById($id: String!) {
    getMyLetterById(_id: $id) {
      _id
      audience
      audio
      authorName
      createdAt
      deliverAt
      content
      files
      images
      recipientEmail
      status
      userId
      videos
      visibility
      pointsCost
    }
  }
`;


// ---------- Manage letter (owner only) ----------
const MANAGED_LETTER_FIELDS = `
  _id
  recipientEmail
  deliverAt
  status
  audience
  visibility
  authorName
`;

export const DELETE_MY_LETTER = gql`
  mutation DeleteMyLetter($letterId: ID!) {
    deleteMyLetter(letterId: $letterId)
  }
`;

// Fee: 15 points (charged on the server)
export const UPDATE_LETTER_RECIPIENT = gql`
  mutation UpdateLetterRecipient($input: UpdateLetterRecipientInput!) {
    updateLetterRecipient(input: $input) {
      ${MANAGED_LETTER_FIELDS}
    }
  }
`;

// Unseal before delivery (fee: 15 points, charged on the server)
export const UNSEAL_LETTER_NOW = gql`
  mutation UnsealLetterNow($letterId: ID!) {
    unsealLetterNow(letterId: $letterId) {
      ${MANAGED_LETTER_FIELDS}
    }
  }
`;

// Back to private (fee: 50 points, charged on the server)
export const MAKE_LETTER_PRIVATE = gql`
  mutation MakeLetterPrivate($letterId: ID!) {
    makeLetterPrivate(letterId: $letterId) {
      ${MANAGED_LETTER_FIELDS}
    }
  }
`;

export const MAKE_LETTER_PUBLIC = gql`
  mutation MakeLetterPublic($input: MakeLetterPublicInput!) {
    makeLetterPublic(input: $input) {
      ${MANAGED_LETTER_FIELDS}
    }
  }
`;