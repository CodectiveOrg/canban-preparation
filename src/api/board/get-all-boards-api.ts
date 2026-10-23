import type { ResponseDto } from "@/dto/response-dto.ts";

import type { BoardEntity } from "@/entities/board.ts";

import { richFetch } from "@/utils/fetch-utils.ts";

export async function getAllBoardsApi(): Promise<ResponseDto<BoardEntity[]>> {
  return richFetch<BoardEntity[]>("/board");
}
