import { api } from "@/lib/api";
import type { PostT } from "@/lib/types";
import { useQuery, type UseQueryResult } from "@tanstack/react-query";

const getOnePost = async (id: number): Promise<{ data: PostT }> => {
  let res = await api.get(`posts/${id}`);
  return res.data;
};
const useGetOnePost = (id: number): UseQueryResult<{ data: PostT }> => {
  let query = useQuery({
    queryKey: ["post", id],
    queryFn: () => getOnePost(id),
    staleTime: 1000 * 60 * 1,
  });
  return query;
};

export default useGetOnePost;
