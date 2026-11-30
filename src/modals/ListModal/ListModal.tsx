import { type ReactNode } from "react";

import { useParams } from "react-router";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { createListApi } from "@/api/list/create-list-api.ts";
import { removeListApi } from "@/api/list/remove-list-api.ts";
import { updateListApi } from "@/api/list/update-list-api.ts";

import TextArea from "@/components/TextArea/TextArea.tsx";
import TextInput from "@/components/TextInput/TextInput.tsx";

import FormModal from "@/modals/FormModal/FormModal.tsx";

import { ListSchema } from "@/schemas/list-schema.ts";

import { useModalStore } from "@/stores/modal-store.ts";

import { mutateWithToast } from "@/utils/mutate-utils.ts";

type Values = z.infer<typeof ListSchema>;

type Props = {
  listId?: number;
  defaultValues?: Values;
};

export default function ListModal({ listId, defaultValues }: Props): ReactNode {
  const { boardId } = useParams();

  const closeModal = useModalStore((state) => state.closeModal);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues,
    resolver: zodResolver(ListSchema),
  });

  const handleRemoveButtonClick = (): void => {
    if (listId === undefined) {
      return;
    }

    mutateWithToast(() => removeListApi(listId)).then(() => {
      closeModal();
    });
  };

  const handleFormSubmit = (values: Values): void => {
    if (listId !== undefined) {
      mutateWithToast(() => updateListApi(listId, values)).then(() => {
        closeModal();
      });
    } else {
      mutateWithToast(() => createListApi(+boardId!, values)).then(() => {
        closeModal();
      });
    }
  };

  return (
    <FormModal
      heading={
        listId !== undefined ? "Edit Existing List" : "Create a New List"
      }
      onClose={() => reset()}
      onRemove={listId !== undefined && handleRemoveButtonClick}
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
    </FormModal>
  );
}
