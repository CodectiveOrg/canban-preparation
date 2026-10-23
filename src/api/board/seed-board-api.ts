import type { ResponseDto } from "@/dto/response-dto.ts";

import { richFetch } from "@/utils/fetch-utils.ts";

export async function seedBoardApi(): Promise<ResponseDto> {
  return richFetch("/board/seed", {
    method: "POST",
  });
}
