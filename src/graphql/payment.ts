// payment.ts - points top-up: start Paddle checkout, check whether points were added after payment, and payment history.
import { gql } from "@apollo/client";

// packageId: basic | plus | pro | ultimate (price and points are set by the server)
export const CREATE_PAYMENT_CHECKOUT = gql`
  mutation CreatePaymentCheckout($input: CreatePaymentCheckoutInput!) {
    createPaymentCheckout(input: $input) {
      transactionId
      checkout_url
    }
  }
`;

// Polled after payment until the webhook adds the points (credited = true)
export const PAYMENT_STATUS = gql`
  query PaymentStatus($transactionId: String!) {
    paymentStatus(transactionId: $transactionId) {
      status
      points
      credited
    }
  }
`;

// Payment history of the logged-in user
export const MY_PAYMENTS = gql`
  query MyPayments {
    myPayments {
      _id
      transactionId
      invoiceNumber
      paymentMethod
      status
      packageName
      points
      basePoints
      extraPoints
      amountCents
      currency
      paidAt
      refundedAt
    }
  }
`;

// Estimate of what a refund would return for one payment (calls Paddle, so it is fetched on demand)
export const MY_REFUND_QUOTE = gql`
  query MyRefundQuote($transactionId: String!) {
    myRefundQuote(transactionId: $transactionId) {
      transactionId
      eligible
      reason
      usedPoints
      unusedPoints
      extraPoints
      refundPoints
      refundAmountCents
      currency
    }
  }
`;
