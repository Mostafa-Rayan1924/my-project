import FilterBtn from "./FilterBtn";
import Search from "./Search";
export type BtnsFilterProps = {
  selectedStatus: string;
  setSelectedStatus: (value: string) => void;
  search?: string;
  setSearch?: (value: string) => void;
  setPage?: (value: number) => void;
};
const FiltersSec = ({
  selectedStatus,
  setSelectedStatus,
  search,
  setSearch,
  setPage,
}: BtnsFilterProps) => {
  return (
    <div className="space-y-3 my-5">
      <div>
        <h3 className="font-bold text-2xl">كل المنشورات</h3>
        <p className="text-muted-foreground">
          قائمة منشورات مع بحث وتصفية — بيانات محلية
        </p>
      </div>
      <Search setSearch={setSearch!} />
      <FilterBtn
        search={search}
        selectedStatus={selectedStatus}
        setSelectedStatus={setSelectedStatus}
        setPage={setPage}
      />
    </div>
  );
};

export default FiltersSec;
