import { type ReactNode } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { createItemApi } from "@/api/item/create-item-api.ts";
import { removeItemApi } from "@/api/item/remove-item-api.ts";
import { updateItemApi } from "@/api/item/update-item-api.ts";

import TextArea from "@/components/TextArea/TextArea.tsx";
import TextInput from "@/components/TextInput/TextInput.tsx";

import FormModal from "@/modals/FormModal/FormModal.tsx";

import { ListItemSchema } from "@/schemas/list-item-schema.ts";

import { useModalStore } from "@/stores/modal-store.ts";

import { mutateWithToast } from "@/utils/mutate-utils.ts";

type Values = z.infer<typeof ListItemSchema>;

type Props = {
  listId: number;
  itemId?: number;
  defaultValues?: Values;
};

export default function ListItemModal({
  listId,
  itemId,
  defaultValues,
}: Props): ReactNode {
  const closeModal = useModalStore((state) => state.closeModal);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues,
    resolver: zodResolver(ListItemSchema),
  });

  const handleRemoveButtonClick = (): void => {
    if (itemId === undefined) {
      return;
    }

    mutateWithToast(() => removeItemApi(itemId)).then(() => {
      closeModal();
    });
  };

  const handleFormSubmit = (values: Values): void => {
    if (itemId !== undefined) {
      mutateWithToast(() => updateItemApi(itemId, values)).then(() => {
        closeModal();
      });
    } else {
      mutateWithToast(() => createItemApi(listId, values)).then(() => {
        closeModal();
      });
    }
  };

  return (
    <FormModal
      heading={itemId !== undefined ? `Edit Exising Item` : "Create a New Item"}
      onClose={() => reset()}
      onRemove={itemId !== undefined && handleRemoveButtonClick}
      onSubmit={handleSubmit(handleFormSubmit)}
    >
      <TextInput
        {...register("title")}
        label="Title"
        type="text"
        error={errors.title?.message}
      />
      <TextArea
        {...register("description")}
        label="Description"
        error={errors.description?.message}
      />
      <TextInput
        {...register("dueDate")}
        label="Due Date"
        type="date"
        error={errors.dueDate?.message}
      />
    </FormModal>
  );
}
