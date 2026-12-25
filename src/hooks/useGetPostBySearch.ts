import { api } from "@/lib/api";
import type { ResponseProps } from "@/lib/types";
import { useQuery, type UseQueryResult } from "@tanstack/react-query";

let getPostsBySearch = async (search: string): Promise<ResponseProps> => {
  let res = await api.get(`/posts?search=${search}`);
  return res.data;
};
const useGetPostBySearch = (search: string): UseQueryResult<ResponseProps> => {
  const query = useQuery({
    queryKey: ["posts", "search", search],
    queryFn: () => getPostsBySearch(search),
    staleTime: 1000 * 60 * 5,
    enabled: search.length > 0,
  });
  return query;
};

export default useGetPostBySearch;
