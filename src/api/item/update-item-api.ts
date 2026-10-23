import type { ResponseDto } from "@/dto/response-dto.ts";

import type { ItemEntity } from "@/entities/item.ts";

import { richFetch } from "@/utils/fetch-utils.ts";

type UpdateItemRequestDto = Partial<ItemEntity>;

export async function updateItemApi(
  itemId: number,
  dto: UpdateItemRequestDto,
): Promise<ResponseDto> {
  return richFetch(`/item/${itemId}`, {
    method: "PATCH",
    body: JSON.stringify(dto),
  });
}
