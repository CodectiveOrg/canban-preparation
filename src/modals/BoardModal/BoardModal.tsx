import { type ReactNode } from "react";

import { useNavigate } from "react-router";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";

import { createBoardApi } from "@/api/board/create-board-api.ts";
import { removeBoardApi } from "@/api/board/remove-board-api.ts";
import { updateBoardApi } from "@/api/board/update-board-api.ts";

import ColorInput from "@/components/ColorInput/ColorInput.tsx";
import TextArea from "@/components/TextArea/TextArea.tsx";
import TextInput from "@/components/TextInput/TextInput.tsx";

import FormModal from "@/modals/FormModal/FormModal.tsx";

import { BoardSchema } from "@/schemas/board-schema.ts";

import { useModalStore } from "@/stores/modal-store.ts";

import { mutateWithToast } from "@/utils/mutate-utils.ts";

type Values = z.infer<typeof BoardSchema>;

type Props = {
  boardId?: number;
  defaultValues?: Values;
};

export default function BoardModal({
  boardId,
  defaultValues,
}: Props): ReactNode {
  const closeModal = useModalStore((state) => state.closeModal);

  const navigate = useNavigate();

  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: defaultValues ?? { color: "blue" },
    resolver: zodResolver(BoardSchema),
  });

  const handleRemoveButtonClick = (): void => {
    if (boardId === undefined) {
      return;
    }

    mutateWithToast(() => removeBoardApi(boardId)).then(() => {
      closeModal();
      navigate("/");
    });
  };

  const handleFormSubmit = (values: Values): void => {
    if (boardId !== undefined) {
      mutateWithToast(() => updateBoardApi(boardId, values)).then(() => {
        closeModal();
      });
    } else {
      mutateWithToast(() => createBoardApi(values)).then(() => {
        closeModal();
      });
    }
  };

  return (
    <FormModal
      heading={
        boardId !== undefined ? "Edit Existing Board" : "Create a New Board"
      }
      onClose={() => reset()}
      onRemove={boardId !== undefined && handleRemoveButtonClick}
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
      <Controller
        name="color"
        control={control}
        render={({ field }) => (
          <ColorInput {...field} label="Color" error={errors.color?.message} />
        )}
      />
    </FormModal>
  );
}
