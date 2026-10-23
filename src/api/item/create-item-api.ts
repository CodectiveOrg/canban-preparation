import type { ResponseDto } from "@/dto/response-dto.ts";

import type { ItemEntity } from "@/entities/item.ts";

import { richFetch } from "@/utils/fetch-utils.ts";

type CreateItemRequestDto = Pick<
  ItemEntity,
  "title" | "description" | "dueDate"
>;

export async function createItemApi(
  listId: number,
  dto: CreateItemRequestDto,
): Promise<ResponseDto> {
  return richFetch("/item", {
    method: "POST",
    body: JSON.stringify({ listId, ...dto }),
  });
}
