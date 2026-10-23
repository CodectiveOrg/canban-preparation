import type { ResponseDto } from "@/dto/response-dto.ts";

import { richFetch } from "@/utils/fetch-utils.ts";

export async function removeItemApi(itemId: number): Promise<ResponseDto> {
  return richFetch(`/item/${itemId}`, {
    method: "DELETE",
  });
}
