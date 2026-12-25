import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const Username = () => {
  return (
    <Dialog>
      <form>
        <DialogTrigger
          render={
            <Button className={"cursor-pointer"} size={"lg"} variant="outline">
              <svg
                className="text-muted-foreground text-2xl "
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24">
                <title>user</title>
                <path
                  fill="currentColor"
                  d="M12 4a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 10c4.42 0 8 1.79 8 4v2H4v-2c0-2.21 3.58-4 8-4"
                />
              </svg>
            </Button>
          }
        />
        <DialogContent className="sm:max-w-sm">
          <DialogHeader className="mt-6">
            <DialogTitle>اسمك</DialogTitle>
            <DialogDescription>
              يُستخدم في التعليقات والإعجابات في هذه الجلسة فقط، ويُصفَّر عند
              إعادة التحميل.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="name-1">اسمك</Label>
              <Input id="name-1" name="name" defaultValue="مصطفي ريان" />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="outline">الغاء</Button>} />
            <Button type="submit">حفظ</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
};

export default Username;
