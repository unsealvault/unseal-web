import { gql } from "@apollo/client";

export const SEND_CONTACT_MESSAGE = gql`
  mutation SendContactMessage($input: SendContactInput!) {
    sendContactMessage(input: $input) {
      success
      message
      ticketId
    }
  }
`;