import { type MouseEvent, type ReactNode } from "react";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

import clsx from "clsx";

import IconButton from "@/components/IconButton/IconButton.tsx";

import MingcuteEdit2Line from "@/icons/MingcuteEdit2Line.tsx";

import ListItemModal from "@/modals/ListItemModal/ListItemModal.tsx";

import { useModalStore } from "@/stores/modal-store.ts";

import type { ItemEntity } from "@/entities/item.ts";

import styles from "./ListItem.module.css";

type Props = {
  presentational?: boolean;
  listIndex: number;
  listId: number;
  itemIndex: number;
  item: ItemEntity;
};

export default function ListItem({
  presentational,
  listIndex,
  listId,
  itemIndex,
  item,
}: Props): ReactNode {
  const showModal = useModalStore((state) => state.showModal);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
    over,
  } = useSortable({
    id: item.id,
    data: { isList: false, listIndex, listId, itemIndex, item },
  });

  const overListIndex = over?.data.current?.listIndex;

  const handleEditButtonClick = (e: MouseEvent<HTMLButtonElement>): void => {
    e.stopPropagation();

    showModal(() => (
      <ListItemModal
        listId={listId}
        itemId={item.id}
        defaultValues={{ ...item, dueDate: item.dueDate ?? "" }}
      />
    ));
  };

  return (
    <>
      <div
        ref={setNodeRef}
        className={clsx(
          styles["list-item"],
          presentational && styles.presentational,
        )}
        style={{
          opacity: isDragging ? "0.5" : undefined,
          transform: CSS.Translate.toString(transform),
          transition: listIndex === overListIndex ? transition : undefined,
        }}
        {...listeners}
        {...attributes}
      >
        {item.title}
        <IconButton onPointerDown={handleEditButtonClick}>
          <MingcuteEdit2Line />
        </IconButton>
      </div>
    </>
  );
}
