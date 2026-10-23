import type { ResponseDto } from "@/dto/response-dto.ts";

import type { ListEntity } from "@/entities/list.ts";

import { richFetch } from "@/utils/fetch-utils.ts";

export async function getListApi(
  listId: number,
): Promise<ResponseDto<ListEntity>> {
  return richFetch<ListEntity>(`/list/${listId}`);
}
