import type { ResponseDto } from "@/dto/response-dto.ts";

import type { ItemEntity } from "@/entities/item.ts";

import { richFetch } from "@/utils/fetch-utils.ts";

export async function getItemApi(
  itemId: number,
): Promise<ResponseDto<ItemEntity>> {
  return richFetch<ItemEntity>(`/item/${itemId}`);
}
