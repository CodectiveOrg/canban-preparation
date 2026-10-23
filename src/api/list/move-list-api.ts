import type { ResponseDto } from "@/dto/response-dto.ts";

import { richFetch } from "@/utils/fetch-utils.ts";

type MoveListRequestDto = { overId: number };

export async function moveListApi(
  listId: number,
  dto: MoveListRequestDto,
): Promise<ResponseDto> {
  return richFetch(`/list/${listId}/move`, {
    method: "POST",
    body: JSON.stringify(dto),
  });
}
