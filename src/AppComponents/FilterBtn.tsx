import { Button } from "@/components/ui/button";
import type { filterBtn } from "@/lib/types";
import { items } from "@/lib/utils";
import type { BtnsFilterProps } from "./FiltersSec";

const FilterBtn = ({
  selectedStatus,
  setSelectedStatus,
  search,
  setPage,
}: BtnsFilterProps) => {
  const allItems: filterBtn[] = [{ value: "all" }, ...items];
  return (
    search?.length! === 0 && (
      <div className="flex items-center gap-2">
        {allItems?.map((item: filterBtn) => (
          <Button
            onClick={() => {
              setSelectedStatus(item?.value);
              setPage!(1);
            }}
            variant={`${selectedStatus == item.value ? "default" : "outline"}`}
            key={item?.value}
            value={item?.value}>
            {item?.value}
          </Button>
        ))}
      </div>
    )
  );
};

export default FilterBtn;
