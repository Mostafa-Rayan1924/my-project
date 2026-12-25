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
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { items } from "@/lib/utils";
import type { filterBtn } from "@/lib/types";
import React, { useState } from "react";
import useAddPost from "@/hooks/useAddPost";
import { toast } from "@/components/ui/toast";

const AddPostBtn = () => {
  const [open, setOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    status: "",
    body: "",
  });
  const addPost = useAddPost();
  const isDisabled =
    addPost.isPending || !formData.title.trim() || !formData.status.trim();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (isDisabled) return;

    addPost.mutate(formData, {
      onSuccess: () => {
        setFormData({
          title: "",
          status: "",
          body: "",
        });

        toast.add({
          type: "success",
          description: "Post created Successfully",
          priority: "high",
        });

        setOpen(false);
      },

      onError: (error) => {
        toast.add({
          type: "error",
          description: error.message || "Something went wrong",
          priority: "high",
        });
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            className="cursor-pointer text-[17px] text-white"
            size="lg"
            variant="default">
            <span className="text-lg">+</span> اضافة بوست
          </Button>
        }
      />

      <DialogContent className="md:max-w-md lg:max-w-lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <DialogHeader className="mt-6">
            <DialogTitle>بوست جديد</DialogTitle>
            <DialogDescription>يضاف الي البوستات تلقائياً</DialogDescription>
          </DialogHeader>

          <FieldGroup>
            <Field>
              <Label htmlFor="title-1">العنوان</Label>
              <Input
                value={formData.title}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    title: e.target.value,
                  }))
                }
                id="title-1"
                name="title"
                placeholder="اكتب عنوان البوست..."
              />
            </Field>
          </FieldGroup>

          <FieldGroup>
            <Field>
              <Label htmlFor="status-1">الحالة</Label>
              <Select
                value={formData.status || undefined}
                onValueChange={(value) =>
                  setFormData((prev) => ({
                    ...prev,
                    status: value ?? "",
                  }))
                }>
                <SelectTrigger id="status-1">
                  <SelectValue placeholder="اختر الحالة" />
                </SelectTrigger>

                <SelectContent>
                  <SelectGroup>
                    {items.map((item: filterBtn) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.value}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
          </FieldGroup>

          <FieldGroup>
            <Field>
              <Label htmlFor="desc-1">الوصف</Label>
              <textarea
                value={formData.body}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    body: e.target.value,
                  }))
                }
                className="h-25 resize-none border border-border rounded-lg p-2"
                id="desc-1"
                name="body"
                placeholder="اكتب وصف البوست..."
              />
            </Field>
          </FieldGroup>

          <DialogFooter>
            <DialogClose
              render={
                <Button variant="outline" disabled={addPost.isPending}>
                  الغاء
                </Button>
              }
            />

            <Button type="submit" disabled={isDisabled} className="min-w-24">
              {addPost.isPending ? "جاري الإضافة..." : "حفظ"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddPostBtn;
