// payment.ts - GraphQL মিউটেশন/কোয়েরি: প্রতিটি পেইড চিঠির জন্য Paddle checkout শুরু করা এবং পেমেন্ট confirm হয়েছে কি না দেখা।
import { gql } from "@apollo/client";

export const CREATE_PAYMENT_CHECKOUT = gql`
  mutation CreatePaymentCheckout($input: CreatePaymentCheckoutInput!) {
    createPaymentCheckout(input: $input) {
      transactionId
      paymentToken
      checkout_url
    }
  }
`;

// পেমেন্টের পর webhook এসে confirm করা পর্যন্ত এটি poll করা হয় (paymentToken গোপন, তাই লগইন লাগে না)
export const PAYMENT_STATUS = gql`
  query PaymentStatus($paymentToken: String!) {
    paymentStatus(paymentToken: $paymentToken) {
      status
      years
      consumed
    }
  }
`;

// লগইন করা ইউজারের নিজের পেমেন্ট হিস্টোরি (ড্যাশবোর্ড)
export const MY_PAYMENTS = gql`
  query MyPayments {
    myPayments {
      _id
      transactionId
      invoiceNumber
      paymentMethod
      status
      years
      amountCents
      currency
      consumed
      letterId
      recipientEmail
      deliverAt
      paidAt
      refundedAt
      paidAsGuest
    }
  }
`; 
