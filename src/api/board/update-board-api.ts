import type { ResponseDto } from "@/dto/response-dto.ts";

import type { BoardEntity } from "@/entities/board.ts";

import { richFetch } from "@/utils/fetch-utils.ts";

type UpdateBoardRequestDto = Partial<BoardEntity>;

export async function updateBoardApi(
  boardId: number,
  dto: UpdateBoardRequestDto,
): Promise<ResponseDto> {
  return richFetch(`/board/${boardId}`, {
    method: "PATCH",
    body: JSON.stringify(dto),
  });
}
