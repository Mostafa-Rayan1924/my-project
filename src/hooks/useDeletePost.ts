import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

const deletePost = async (postId: number) => {
  const res = await api.delete(`/posts/${postId}`);
  return res.data;
};

const useDeletePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (postId: number) => deletePost(postId),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["posts"],
      });
    },
  });
};

export default useDeletePost;
