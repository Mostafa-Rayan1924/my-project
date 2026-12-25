import useGetPost, { getPosts } from "@/hooks/useGetPost";
import Pagination from "./Pagination";
import Post from "./Post";
import type { PostT } from "@/lib/types";
import { Loader2 } from "lucide-react";
import useGetPostBySearch from "@/hooks/useGetPostBySearch";
import { useEffect } from "react";
import { queryOptions, useQueryClient } from "@tanstack/react-query";

const Posts = ({
  selectedStatus,
  search,
  page,
  setPage,
}: {
  selectedStatus: string;
  search: string;
  page: number;
  setPage: (value: number) => void;
}) => {
  let { data, isLoading, isError, error } = useGetPost(selectedStatus, page);
  let searchData = useGetPostBySearch(search);
  const queryClient = useQueryClient();
  // دي بتخليني اجيب الداتا بتاعت الصفحة اللي جايه قبل لما ادوس عليها عشان احسن اللودينج
  useEffect(() => {
    let nextPage = page + 1;
    if (nextPage > data?.pagination?.totalPages!) return;
    queryClient.prefetchQuery(
      queryOptions({
        queryKey: ["posts", selectedStatus, nextPage],
        queryFn: () => getPosts(selectedStatus, nextPage),
      }),
    );
  }, [page, selectedStatus, data?.pagination?.totalPages, queryClient]);

  if (isLoading) {
    return (
      <Loader2
        className=" animate-spin text-primary w-full text-center"
        size={50}
      />
    );
  }
  if (isError) {
    return (
      <div className="w-full text-center text-red-500 text-2xl">
        Error: {error?.message}
      </div>
    );
  }

  return (
    <div className="space-y-3 mb-6">
      <h3>
        {search.length == 0
          ? data?.data?.length
          : searchData?.data?.data?.length}{" "}
        منشوراً
      </h3>
      <div className="space-y-6">
        <div className="grid md:grid-cols-2 gap-2">
          {search.length == 0 &&
            !searchData?.data?.data?.length == true &&
            data?.data?.map((item: PostT) => (
              <Post key={item.id} item={item} />
            ))}
          {searchData?.data?.data?.length! > 0 &&
            searchData?.data?.data?.map((item: PostT) => (
              <Post key={item.id} item={item} />
            ))}
        </div>
        {search.length == 0 && (
          <Pagination data={data?.pagination!} setPage={setPage} />
        )}
      </div>
    </div>
  );
};

export default Posts;
