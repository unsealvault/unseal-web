"use client";
import { useMutation } from "@apollo/client/react";
import { toast } from "sonner";
import { CREATE_Payment_CHECKOUT } from "@/graphql/payment";

export const usePaymentCheckout = () => {
  const [createCheckout, { loading }] = useMutation<{
    createPaymentCheckout: { checkout_url: string };
  }>(CREATE_Payment_CHECKOUT);

  const handleBuy = async () => {
    try {
      const { data } = await createCheckout();
      const url = data?.createPaymentCheckout?.checkout_url;
      if (!url) throw new Error("Checkout URL not found");
      window.location.href = url;
    } catch (err: any) {
      toast.error(err?.message || "Could not start checkout");
    }
  };

  return { handleBuy, isLoading: loading };
};