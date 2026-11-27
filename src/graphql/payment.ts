import { gql } from "@apollo/client";

export const CREATE_Payment_CHECKOUT = gql`
  mutation CreatePaymentCheckout {
    createPaymentCheckout {
      checkout_url
    }
  }
`;