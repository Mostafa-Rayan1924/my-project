import { toast } from "@/components/ui/toast";
import useAddComment from "@/hooks/useAddComment";
import { Loader2 } from "lucide-react";
import React, { useState } from "react";

const AddComment = ({ id }: { id: number }) => {
  let [body, setBody] = useState("");
  let addComment = useAddComment(+id);
  let handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (body.trim() !== "") {
      addComment.mutate(
        {
          author: "mostafa rayan",
          body,
        },
        {
          onSuccess: () => {
            setBody("");
            toast.add({
              type: "success",
              description: "Comment created Successfully",
              priority: "high",
            });
          },
        },
      );
    } else {
      toast.add({
        type: "error",
        description: "enter comment body",
        priority: "high",
      });
    }
  };
  return (
    <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
      <h2 className="text-base font-bold text-foreground">أضف تعليقًا</h2>
      <form onSubmit={handleSubmit} className="mt-4 space-y-2">
        <div className="w-full">
          <div className="space-y-1.5">
            <label
              htmlFor="comment-body"
              className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
              <span>
                التعليق <span className="text-rose-500">*</span>
              </span>
              <span className="font-normal text-muted-foreground">body</span>
            </label>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              id="comment-body"
              rows={3}
              placeholder="اكتب تعليقك..."
              className="w-full resize-y rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            disabled={addComment.isPending}
            className={` w-[50%] mx-auto cursor-pointer  rounded-lg bg-primary p-3   font-semibold text-primary-foreground transition-colors hover:bg-primary/90 ${addComment.isPending && "opacity-50 cursor-not-allowed"}`}>
            {addComment.isPending ? (
              <Loader2
                size={20}
                className="text-white animate-spin text-center w-full mx-auto"
              />
            ) : (
              " إضافة التعليق "
            )}
          </button>
        </div>
      </form>
    </section>
  );
};

export default AddComment;
