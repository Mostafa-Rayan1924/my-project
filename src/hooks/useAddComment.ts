import { api } from "@/lib/api";
import type { CommentT } from "@/lib/types";
import {
  useMutation,
  useQueryClient,
  type UseMutationResult,
} from "@tanstack/react-query";
import type { AxiosError } from "axios";
type dataP = {
  author: string;
  body: string;
};
let addComment = async (id: number, body: dataP): Promise<CommentT> => {
  let res = await api.post(`/posts/${id}/comments`, body);
  return res.data;
};
const useAddComment = (
  id: number,
): UseMutationResult<CommentT, AxiosError, dataP> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body) => addComment(id, body),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["post"],
      });
    },
    onError: (e) => {
      console.log(e.message);
    },
  });
};

export default useAddComment;
