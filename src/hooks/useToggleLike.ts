import { api } from "@/lib/api";
import type { PostT } from "@/lib/types";
import {
  useMutation,
  useQueryClient,
  type UseMutationResult,
} from "@tanstack/react-query";
import type { AxiosError } from "axios";

type LikeBody = {
  name?: string;
};

type ToggleLikeRes = {
  data: {
    post_id: number;
    liked: boolean;
    likes_count: number;
  };
};

type MutationContext = {
  previousPost: any;
  previousLikedState: boolean;
};

const toggleLike = async (
  id: number,
  body?: LikeBody,
): Promise<ToggleLikeRes> => {
  const res = await api.post(`/posts/${id}/likes/toggle`, body);
  return res.data;
};

const useToggleLike = (
  id: number,
): UseMutationResult<
  ToggleLikeRes,
  AxiosError,
  LikeBody | undefined,
  MutationContext
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body) => toggleLike(id, body),

    onMutate: async () => {
      // 1. إيقاف أي طلبات جلب جارية لنفس البوست حتى لا تكتب فوق التحديث اللحظي
      await queryClient.cancelQueries({ queryKey: ["post", id] });

      // 2. أخذ نسخة احتياطية من الكاش وحالة اللايك الحالية للرجوع إليها عند الخطأ
      const previousPost: any = queryClient.getQueryData(["post", id]);
      const previousLikedState =
        localStorage.getItem(`liked-post-${id}`) === "true";

      // 3. حساب الحالة الجديدة وتحديث الكاش و localStorage فوراً
      const nextLikedState = !previousLikedState;
      if (nextLikedState) {
        localStorage.setItem(`liked-post-${id}`, "true");
      } else {
        localStorage.removeItem(`liked-post-${id}`);
      }

      if (previousPost) {
        queryClient.setQueryData(["post", id], {
          ...previousPost,
          data: {
            ...previousPost.data,
            likes_count: nextLikedState
              ? previousPost.data.likes_count + 1
              : Math.max(0, previousPost.data.likes_count - 1),
          },
        });
      }

      // إرجاع النسخة الاحتياطية لتمريرها إلى onError
      return { previousPost, previousLikedState };
    },

    onError: (e, _variables, context) => {
      // 4. التراجع عن التغييرات عند فشل الطلب
      if (context?.previousPost) {
        queryClient.setQueryData(["post", id], context.previousPost);
      }
      if (context?.previousLikedState) {
        localStorage.setItem(`liked-post-${id}`, "true");
      } else {
        localStorage.removeItem(`liked-post-${id}`);
      }
    },

    onSettled: async () => {
      // 5. مزامنة البيانات الحقيقية من السيرفر بعد نجاح أو فشل العملية
      await queryClient.invalidateQueries({ queryKey: ["post", id] });
      queryClient.invalidateQueries({ queryKey: ["posts"], exact: false });
    },
  });
};

export default useToggleLike;
