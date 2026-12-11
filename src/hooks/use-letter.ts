"use client";

import {
  DELETE_MY_LETTER,
  GET_MY_LETTER_BY_ID,
  GET_MY_LETTERS_QUERY,
  GET_PUBLIC_LETTERS_QUERY,
  GetMyLetterByIdResponse,
  GetMyLetterByIdVariables,
  MAKE_LETTER_PRIVATE,
  MAKE_LETTER_PUBLIC,
  SEAL_LETTER_MUTATION,
  UNSEAL_LETTER_NOW,
  UPDATE_LETTER_RECIPIENT,
} from "@/graphql/letter";
import { MY_POINTS } from "@/graphql/points";
import { SealLetterData, UserLetter } from "@/types";
import { useMutation, useQuery } from "@apollo/client/react";
import { toast } from "@/lib/toast";

export const useSealLetter = () => {
  const [sealLetterMutation, { loading: isLoading }] = useMutation<
    SealLetterData,
    any
  >(SEAL_LETTER_MUTATION, {
    // Sealing costs points — refetch the balance
    refetchQueries: [MY_POINTS],
  });

  const sealLetter = async (inputData: any) => {
    try {
      const response = await sealLetterMutation({
        variables: { input: inputData },
      });

      const letter = response.data?.sealLetter;

      toast.success("Letter sealed. It will arrive on its delivery date.");
      return letter;
    } catch (error) {
      console.error("Failed to seal capsule:", error);
      throw error; 
    }
  };

  return { sealLetter, isLoading };
};

const EMPTY_LETTERS: UserLetter[] = [];

export const usePublicLetters = () => {
  const { data, loading, error, refetch } = useQuery<{ publicLetters: UserLetter[] }>(
    GET_PUBLIC_LETTERS_QUERY,
    {
      fetchPolicy: "cache-and-network",
    },
  );

  return {
    letters: data?.publicLetters ?? EMPTY_LETTERS,
    isLoading: loading,
    error: error?.message || null,
    refetch,
  };
};

interface MyLettersData {
  myLetters: UserLetter[];
}

export const useMyLetters = () => {
  const { data, loading, error, refetch } = useQuery<MyLettersData>(
    GET_MY_LETTERS_QUERY,
    {
      fetchPolicy: "cache-and-network",
    },
  );

  return {
    letters: data?.myLetters ?? [],
    isLoading: loading,
    error: error?.message || null,
    refetch,
  };
};

export function useMyLetterById(letterId: string) {
  const { data, loading, error, refetch } = useQuery<
    GetMyLetterByIdResponse,
    GetMyLetterByIdVariables
  >(GET_MY_LETTER_BY_ID, {
    variables: { id: letterId },
    skip: !letterId,
    fetchPolicy: "cache-and-network",
  });

  return {
    singleLetterById: data?.getMyLetterById ?? null,
    isLoading: loading,
    error: error ? error.message : null,
    refetchLetter: refetch,
  };
}


// ---------- Manage letter (owner only; server re-checks) ----------

// After delete, refetch my letters and stats (avoid stale cached letters)
export const useDeleteLetter = () => {
  const [mutate, { loading }] = useMutation<{ deleteMyLetter: boolean }, { letterId: string }>(
    DELETE_MY_LETTER,
    { refetchQueries: [GET_MY_LETTERS_QUERY], awaitRefetchQueries: true },
  );

  const deleteLetter = async (letterId: string): Promise<boolean> => {
    const res = await mutate({ variables: { letterId } });
    return !!res.data?.deleteMyLetter;
  };

  return { deleteLetter, isLoading: loading };
};

// Costs 15 points — refetch the balance too
export const useUpdateLetterRecipient = () => {
  const [mutate, { loading }] = useMutation<
    { updateLetterRecipient: UserLetter },
    { input: { letterId: string; recipientEmail: string } }
  >(UPDATE_LETTER_RECIPIENT, { refetchQueries: [MY_POINTS] });

  const updateRecipient = async (letterId: string, recipientEmail: string) => {
    const res = await mutate({ variables: { input: { letterId, recipientEmail } } });
    return res.data?.updateLetterRecipient ?? null;
  };

  return { updateRecipient, isLoading: loading };
};

export const useUnsealLetterNow = () => {
  const [mutate, { loading }] = useMutation<
    { unsealLetterNow: UserLetter },
    { letterId: string }
  >(UNSEAL_LETTER_NOW, {
    refetchQueries: [GET_MY_LETTERS_QUERY, MY_POINTS],
  });

  const unsealNow = async (letterId: string) => {
    const res = await mutate({ variables: { letterId } });
    return res.data?.unsealLetterNow ?? null;
  };

  return { unsealNow, isLoading: loading };
};

export const useMakeLetterPublic = () => {
  const [mutate, { loading }] = useMutation<
    { makeLetterPublic: UserLetter },
    { input: { letterId: string; authorName?: string } }
  >(MAKE_LETTER_PUBLIC);

  const makePublic = async (letterId: string, authorName?: string) => {
    const name = authorName?.trim();
    const res = await mutate({
      variables: { input: { letterId, ...(name ? { authorName: name } : {}) } },
    });
    return res.data?.makeLetterPublic ?? null;
  };

  return { makePublic, isLoading: loading };
};

export const useMakeLetterPrivate = () => {
  const [mutate, { loading }] = useMutation<
    { makeLetterPrivate: UserLetter },
    { letterId: string }
  >(MAKE_LETTER_PRIVATE, {
    // Costs points and removes the letter from the public page
    refetchQueries: [GET_MY_LETTERS_QUERY, GET_PUBLIC_LETTERS_QUERY, MY_POINTS],
  });

  const makePrivate = async (letterId: string) => {
    const res = await mutate({ variables: { letterId } });
    return res.data?.makeLetterPrivate ?? null;
  };

  return { makePrivate, isLoading: loading };
};
