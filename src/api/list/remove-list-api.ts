import type { ResponseDto } from "@/dto/response-dto.ts";

import { richFetch } from "@/utils/fetch-utils.ts";

export async function removeListApi(listId: number): Promise<ResponseDto> {
  return richFetch(`/list/${listId}`, {
    method: "DELETE",
  });
}
