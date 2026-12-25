import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RotateCcw } from "lucide-react";
import { useState } from "react";

const Search = ({ setSearch }: { setSearch: (value: string) => void }) => {
  let [q, setQ] = useState("");
  return (
    <div className="w-full">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSearch(q);
        }}>
        <FieldGroup>
          <Field>
            <div className="flex items-center gap-2">
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                className="bg-background py-5 px-4 text-base "
                id="name-1"
                name="name"
                placeholder="ابحث بالعنوان"
              />
              {q.length > 0 && (
                <div
                  onClick={() => {
                    setSearch("");
                    setQ("");
                  }}
                  className="border border-border cursor-pointer size-11 hover:bg-primary hover:text-white duration-300 grid place-items-center text-muted-foreground  rounded-lg p-1">
                  <RotateCcw size={19} />
                </div>
              )}
            </div>
          </Field>
        </FieldGroup>
      </form>
    </div>
  );
};

export default Search;
