import { api } from "@/lib/api";
import type { PostT, ResponseProps } from "@/lib/types";
import { useQuery, type UseQueryResult } from "@tanstack/react-query";

export let getPosts = async (
  selectedStatus: string,
  page: number,
): Promise<ResponseProps> => {
  if (selectedStatus === "all") {
    let res = await api.get(`/posts?status=all&page=${page}&limit=5`);
    return res.data;
  } else {
    let res = await api.get(
      `/posts?status=${selectedStatus}&page=${page}&limit=5`,
    );
    return res.data;
  }
};
const useGetPost = (
  selectedStatus: string,
  page: number,
): UseQueryResult<ResponseProps> => {
  const query = useQuery({
    queryKey: ["posts", selectedStatus, page],
    queryFn: () => getPosts(selectedStatus, page),
    staleTime: 1000 * 60 * 1,
  });
  return query;
};

export default useGetPost;
