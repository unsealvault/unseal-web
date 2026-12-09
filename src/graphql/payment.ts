// payment.ts - পয়েন্ট টপ-আপ: Paddle checkout শুরু করা, পেমেন্টের পর পয়েন্ট যোগ হয়েছে কি না দেখা, এবং পেমেন্ট হিস্টোরি।
import { gql } from "@apollo/client";

// packageId: basic | plus | pro | ultimate (দাম ও পয়েন্ট সার্ভারে নির্ধারিত)
export const CREATE_PAYMENT_CHECKOUT = gql`
  mutation CreatePaymentCheckout($input: CreatePaymentCheckoutInput!) {
    createPaymentCheckout(input: $input) {
      transactionId
      checkout_url
    }
  }
`;

// পেমেন্টের পর webhook এসে পয়েন্ট যোগ করা (credited = true) পর্যন্ত এটি poll করা হয়
export const PAYMENT_STATUS = gql`
  query PaymentStatus($transactionId: String!) {
    paymentStatus(transactionId: $transactionId) {
      status
      points
      credited
    }
  }
`;

// লগইন করা ইউজারের নিজের পেমেন্ট হিস্টোরি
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
