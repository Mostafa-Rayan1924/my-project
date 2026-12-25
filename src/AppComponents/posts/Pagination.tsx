import { Button } from "@/components/ui/button";
import type { PaginationT } from "@/lib/types";
import { cn } from "cn";

const Pagination = ({
  data,
  setPage,
}: {
  data: PaginationT;
  setPage: (value: number) => void;
}) => {
  return (
    <div className="flex items-center gap-2  justify-between">
      <div>
        <Button
          disabled={!data?.hasPrevPage}
          className={cn(
            "py-5 px-6 text-lg cursor-pointer",
            "hover:bg-primary hover:text-white",
          )}
          onClick={() => setPage(data.page - 1)}
          variant={"outline"}>
          السابق
        </Button>
      </div>
      <div className="flex items-center  text-sm gap-1">
        صفحة <span className="text-primary font-bold">{data.page}</span> من{" "}
        <span className="text-primary font-bold">{data.totalPages}</span> -{" "}
        {data.total} منشورًا·
      </div>
      <div>
        <Button
          disabled={!data?.hasNextPage}
          className={cn(
            "py-5 px-6 text-lg cursor-pointer",
            "hover:bg-primary hover:text-white",
          )}
          onClick={() => setPage(data.page + 1)}
          variant={"outline"}>
          التالي
        </Button>
      </div>
    </div>
  );
};

export default Pagination;
