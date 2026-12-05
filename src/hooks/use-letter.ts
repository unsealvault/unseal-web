"use client";

import {
  GET_MY_LETTER_BY_ID,
  GET_MY_LETTERS_QUERY,
  GET_PUBLIC_LETTERS_QUERY,
  GetMyLetterByIdResponse,
  GetMyLetterByIdVariables,
  SEAL_LETTER_MUTATION,
} from "@/graphql/letter";
import { SealLetterData, UserLetter } from "@/types";
import { useMutation, useQuery } from "@apollo/client/react";
import { toast } from "sonner";

export const useSealLetter = () => {
  const [sealLetterMutation, { loading: isLoading }] = useMutation<
    SealLetterData,
    any
  >(SEAL_LETTER_MUTATION);

  const sealLetter = async (inputData: any) => {
    try {
      const response = await sealLetterMutation({
        variables: { input: inputData },
      });

      const letter = response.data?.sealLetter;

      console.log("............", letter);

      toast.success("Letter sealed into the vault!");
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
