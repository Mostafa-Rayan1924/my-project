import type { PostT } from "@/lib/types";
import { Heart, MessageCircle, Timer } from "lucide-react";
import { Link } from "react-router-dom";

const Post = ({ item }: { item: PostT }) => {
  const createdDateTime: string = item?.created_at
    ? new Date(item.created_at).toLocaleString([], {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "";
  return (
    <div className="bg-card border border-border duration-300 hover:border-primary group rounded-lg space-y-4 py-3 px-4">
      <div className="flex items-center justify-between gap-2">
        <span className="bg-primary rounded-lg text-xs py-1 px-2 text-primary-foreground">
          {item.status}
        </span>
        <h6 className="text-muted-foreground text-xs">#{item.id}</h6>
      </div>
      <div className="space-y-1 border-b group-hover:border-primary duration-200 border-border pb-3">
        <Link to={`/${item.id}`} className="text-lg ">
          {item.title}
        </Link>
        <p className="text-muted-foreground  line-clamp-1 text-sm">
          {item?.excerpt ? item?.excerpt : "No description yet"}
        </p>
      </div>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="text-[10px] text-muted-foreground flex items-center gap-1">
            <MessageCircle size={20} />
            <span className="mt-1">{item.comments_count}</span>
          </div>
          <div className="text-[10px] text-muted-foreground flex items-center gap-1">
            <Heart size={20} />
            <span className="mt-1">{item.likes_count}</span>
          </div>
        </div>
        <h5 className="text-xs flex items-center gap-0.5 text-muted-foreground">
          {createdDateTime} <Timer className="-mt-0.5" size={10} />
        </h5>
      </div>
    </div>
  );
};

export default Post;
