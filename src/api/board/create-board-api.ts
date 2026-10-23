import type { ResponseDto } from "@/dto/response-dto.ts";

import type { BoardEntity } from "@/entities/board.ts";

import { richFetch } from "@/utils/fetch-utils.ts";

type CreateBoardRequestDto = Pick<
  BoardEntity,
  "title" | "description" | "color"
>;

export async function createBoardApi(
  dto: CreateBoardRequestDto,
): Promise<ResponseDto> {
  return richFetch("/board", {
    method: "POST",
    body: JSON.stringify(dto),
  });
}
