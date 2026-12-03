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
      paymentId
    }
  }
`;

export const GET_PUBLIC_LETTERS_QUERY = gql`
  query GetPublicLetters {
    publicLetters {
      _id 
    encryptedContent
    content
    encryptionMode
    status
    audience
    authorName
    images
    audio
    videos
    files
    createdAt 
    }
  }
`;

export const GET_MY_LETTERS_QUERY = gql`
  query GetMyVaultLetters {
    myLetters {
      _id
      recipientEmail
      encryptedContent
      content
      encryptionMode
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
      paymentId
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
      encryptedContent
      content
      encryptionMode
      files
      images
      recipientEmail
      status
      userId
      videos
      visibility
      paymentId
    }
  }
`;
