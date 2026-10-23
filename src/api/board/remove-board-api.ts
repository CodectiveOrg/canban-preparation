import type { ResponseDto } from "@/dto/response-dto.ts";

import { richFetch } from "@/utils/fetch-utils.ts";

export async function removeBoardApi(boardId: number): Promise<ResponseDto> {
  return richFetch(`/board/${boardId}`, {
    method: "DELETE",
  });
}
