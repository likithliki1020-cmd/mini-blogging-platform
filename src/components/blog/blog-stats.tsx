import { Eye, Heart, MessageSquare } from "lucide-react";

interface BlogStatsProps {
  views    : number;
  likes    : number;
  comments?: number;
}

export function BlogStats({ views, likes, comments }: BlogStatsProps) {
  return (
    <div className="mt-4 flex items-center gap-5 text-sm text-muted-foreground">
      <span className="flex items-center gap-1.5">
        <Eye className="h-4 w-4" /> {views.toLocaleString()} views
      </span>
      <span className="flex items-center gap-1.5">
        <Heart className="h-4 w-4" /> {likes.toLocaleString()} likes
      </span>
      {comments !== undefined && (
        <span className="flex items-center gap-1.5">
          <MessageSquare className="h-4 w-4" /> {comments.toLocaleString()} comments
        </span>
      )}
    </div>
  );
}