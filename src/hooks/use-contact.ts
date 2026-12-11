"use client";
import { SEND_CONTACT_MESSAGE } from "@/graphql/contact";
import { useMutation } from "@apollo/client/react";
import { toast } from "@/lib/toast";

export type ContactTopic =
  | "General Support"
  | "Billing & Refunds"
  | "Privacy & Data"
  | "Abuse / Legal Report";

export interface ContactFormData {
  name: string;
  email: string;
  topic: ContactTopic;
  orderId?: string;
  message: string;
}

// GraphQL enum value ↔ UI label map (send the enum key)
const TOPIC_TO_ENUM: Record<ContactTopic, string> = {
  "General Support": "GENERAL",
  "Billing & Refunds": "BILLING",
  "Privacy & Data": "PRIVACY",
  "Abuse / Legal Report": "ABUSE",
};

export const useContact = () => {
  const [mutate, { loading }] = useMutation<{
    sendContactMessage: { success: boolean; message: string; ticketId?: string };
  }>(SEND_CONTACT_MESSAGE);

  const sendMessage = async (form: ContactFormData) => {
    try {
      const { data } = await mutate({
        variables: {
          input: {
            name: form.name,
            email: form.email,
            topic: TOPIC_TO_ENUM[form.topic],
            orderId: form.orderId || null,
            message: form.message,
          },
        },
      });
      return data?.sendContactMessage ?? null;
    } catch (err: any) {
      toast.error(err?.message || "Could not send your message. Please try again.");
      return null;
    }
  };

  return { sendMessage, isLoading: loading };
};