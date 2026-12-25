import type { CommentT } from "@/lib/types";
import type { PostT } from "@/lib/types";

const PostComments = ({ mockPost }: { mockPost: PostT }) => {
  const createdDateTime: string = mockPost?.created_at
    ? new Date(mockPost.created_at).toLocaleString([], {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "";

  return (
    <section className="space-y-3">
      <div className="flex items-center gap-2">
        <h2 className="text-base font-bold text-foreground">التعليقات</h2>
        <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-semibold tabular-nums text-muted-foreground">
          {mockPost.comments?.length ?? 0}
        </span>
      </div>

      <div className="rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
        <ul className="space-y-3">
          {mockPost.comments?.map((comment) => (
            <li className="flex items-start gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary/60 mt-1 text-[11px] font-bold "></span>
              <div className="min-w-0 flex-1 rounded-xl border border-border bg-muted/40 px-4 py-3">
                <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
                  <span className="font-bold text-foreground" dir="auto">
                    {comment.author}
                  </span>
                  <span>{createdDateTime}</span>
                  <span dir="ltr">#{comment.id}</span>
                </div>
                <p
                  className="mt-1.5 text-[13.5px] leading-relaxed text-foreground/85"
                  dir="auto">
                  {comment.body}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default PostComments;
