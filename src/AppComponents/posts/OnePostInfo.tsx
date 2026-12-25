import { toast } from "@/components/ui/toast";
import useDeletePost from "@/hooks/useDeletePost";
import useToggleLike from "@/hooks/useToggleLike";
import type { PostT } from "@/lib/types";
import { Heart, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const OnePostInfo = ({ post }: { post: PostT }) => {
  const navigate = useNavigate();
  const deletePost = useDeletePost();
  const toggleLike = useToggleLike(post.id);
  const storageKey = `liked-post-${post.id}`;
  const [liked, setLiked] = useState<boolean>(() => {
    return localStorage.getItem(storageKey) === "true";
  });

  useEffect(() => {
    setLiked(localStorage.getItem(storageKey) === "true");
  }, [storageKey]);

  const createdDateTime: string = post?.created_at
    ? new Date(post.created_at).toLocaleString([], {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "";

  const handleDelete = () => {
    deletePost.mutate(post.id, {
      onSuccess: () => {
        localStorage.removeItem(storageKey);
        toast.add({
          type: "success",
          description: "Post deleted Successfully",
          priority: "high",
        });

        navigate("/");
      },

      onError: (error) => {
        toast.add({
          type: "error",
          description: error.message || "Failed to delete post",
          priority: "high",
        });
      },
    });
  };

  const handleToggleLike = () => {
    const prevLiked = liked;
    // 1. تحديث حالة الزر لحظياً قبل انتظار السيرفر
    setLiked(!prevLiked);

    toggleLike.mutate(
      { name: "Mostafa Rayan" },
      {
        onSuccess: (res) => {
          // 2. تأكيد الحالة النهائية من رد السيرفر (الهوك يتولى تحديث localStorage)
          setLiked(res.data.liked);
          toast.add({
            type: "success",
            description: res.data.liked
              ? "Post liked Successfully"
              : "Like removed Successfully",
            priority: "high",
          });
        },

        onError: (error) => {
          // 3. التراجع عن حالة الزر عند حدوث خطأ
          setLiked(prevLiked);
          toast.add({
            type: "error",
            description: error.message || "Failed to toggle like",
            priority: "high",
          });
        },
      },
    );
  };

  return (
    <article className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold tracking-wider text-emerald-700 uppercase dark:border-primary/25 dark:bg-emerald-500/10 dark:text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            {post.status}
          </span>

          <span
            className="text-xs font-semibold text-muted-foreground"
            dir="ltr">
            #{post.id}
          </span>
        </div>

        {/* Delete Confirmation */}
        <AlertDialog>
          <AlertDialogTrigger>
            <button
              type="button"
              disabled={deletePost.isPending}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-600 transition-colors hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-400">
              <Trash2 className="h-3.5 w-3.5" />
              حذف
            </button>
          </AlertDialogTrigger>

          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>هل أنت متأكد من حذف البوست؟</AlertDialogTitle>

              <AlertDialogDescription>
                سيتم حذف هذا البوست نهائيًا، ولا يمكن التراجع عن هذه العملية.
              </AlertDialogDescription>
            </AlertDialogHeader>

            <AlertDialogFooter>
              <AlertDialogCancel disabled={deletePost.isPending}>
                إلغاء
              </AlertDialogCancel>

              <AlertDialogAction
                disabled={deletePost.isPending}
                onClick={(e: any) => {
                  e.preventDefault();
                  handleDelete();
                }}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                {deletePost.isPending ? "جاري الحذف..." : "نعم، احذف"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      <h1
        className="mt-4 text-right text-2xl font-bold leading-snug text-foreground sm:text-[26px]"
        dir="auto">
        {post.title}
      </h1>

      <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <span>{createdDateTime}</span>
        <span>·</span>
        <span>{post.comments?.length ?? 0} تعليقات</span>
      </div>

      <p
        className="mt-3 whitespace-pre-line text-right text-[15px] leading-8 text-muted-foreground"
        dir="auto">
        {post.body}
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        <span className="text-xs text-muted-foreground">
          باسم: {"(Mostafa Rayan)"}
        </span>

        <button
          type="button"
          onClick={handleToggleLike}
          className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600 dark:hover:border-rose-500/40 dark:hover:bg-rose-500/10 dark:hover:text-rose-400 ${
            liked
              ? "border-rose-300 bg-rose-50 text-rose-600 dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-400"
              : "border-border bg-background text-foreground"
          }`}>
          <Heart
            className={`h-4 w-4 ${
              liked ? "fill-rose-500 text-rose-500" : "text-muted-foreground"
            }`}
          />
          <span className="tabular-nums">{post.likes_count}</span>
          <span className="h-3.5 w-px bg-border" />
          <span>{liked ? "تم الإعجاب" : "أعجبني"}</span>
        </button>
      </div>
    </article>
  );
};

export default OnePostInfo;
