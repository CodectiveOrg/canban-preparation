import type { ResponseDto } from "@/dto/response-dto.ts";

import { richFetch } from "@/utils/fetch-utils.ts";

type MoveItemRequestDto = { overListId: number } | { overItemId: number };

export async function moveItemApi(
  itemId: number,
  dto: MoveItemRequestDto,
): Promise<ResponseDto> {
  return richFetch(`/item/${itemId}/move`, {
    method: "POST",
    body: JSON.stringify(dto),
  });
}
