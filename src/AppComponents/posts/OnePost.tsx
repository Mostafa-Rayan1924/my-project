import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { ChevronRight, Loader2 } from "lucide-react";
import OnePostInfo from "./OnePostInfo";
import PostComments from "./PostComments";
import AddComment from "./AddComment";
import useGetOnePost from "@/hooks/useGetOnePost";

const OnePost = () => {
  let { id } = useParams();
  const postId = Number(id);
  const isInvalidId = !id || Number.isNaN(postId);
  if (isInvalidId) {
    return <Navigate to="/" replace />;
  }
  let { data, isLoading, isError, error } = useGetOnePost(+id!);
  if (isLoading) {
    return (
      <Loader2
        className=" animate-spin mt-10 text-primary w-full text-center"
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
    <div className="app-container my-6 space-y-6">
      <div className="flex justify-start">
        <Link
          to="/"
          className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground shadow-sm transition-colors hover:border-primary hover:bg-muted">
          <ChevronRight className="h-3.5 w-3.5" />
          القائمة
        </Link>
      </div>

      <OnePostInfo post={data?.data!} />

      {data?.data?.comments?.length! > 0 && (
        <PostComments mockPost={data?.data!} />
      )}

      <AddComment id={Number(id)} />
    </div>
  );
};

export default OnePost;
