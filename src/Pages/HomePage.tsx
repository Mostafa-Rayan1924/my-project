import FiltersSec from "@/AppComponents/FiltersSec";
import Posts from "@/AppComponents/posts/Posts";
import { useState } from "react";

const HomePage = () => {
  let [selectedStatus, setSelectedStatus] = useState<string>("all");
  let [search, setSearch] = useState<string>("");
  let [page, setPage] = useState(1);
  return (
    <div className="app-container">
      <FiltersSec
        selectedStatus={selectedStatus}
        setSelectedStatus={setSelectedStatus}
        setSearch={setSearch}
        search={search}
        setPage={setPage}
      />
      <Posts
        selectedStatus={selectedStatus}
        search={search}
        page={page}
        setPage={setPage}
      />
    </div>
  );
};

export default HomePage;
