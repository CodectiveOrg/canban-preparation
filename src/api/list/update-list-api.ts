import type { ResponseDto } from "@/dto/response-dto.ts";

import type { ListEntity } from "@/entities/list.ts";

import { richFetch } from "@/utils/fetch-utils.ts";

type UpdateListRequestDto = Partial<ListEntity>;

export async function updateListApi(
  listId: number,
  dto: UpdateListRequestDto,
): Promise<ResponseDto> {
  return richFetch(`/list/${listId}`, {
    method: "PATCH",
    body: JSON.stringify(dto),
  });
}
