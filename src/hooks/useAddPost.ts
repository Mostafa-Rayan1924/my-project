import { api } from "@/lib/api";
import type { PostT } from "@/lib/types";
import {
  useMutation,
  useQueryClient,
  type UseMutationResult,
} from "@tanstack/react-query";
import type { AxiosError } from "axios";
type PostData = {
  title: string;
  body?: string;
  status: string;
};
const addPost = async (data: PostData): Promise<PostT> => {
  let res = await api.post("/posts", data);
  return res.data;
};
const useAddPost = (): UseMutationResult<PostT, AxiosError, PostData> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: PostData) => addPost(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["posts"],
        exact: false,
      });
    },
  });
};

export default useAddPost;
