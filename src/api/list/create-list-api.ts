import type { ResponseDto } from "@/dto/response-dto.ts";

import type { ListEntity } from "@/entities/list.ts";

import { richFetch } from "@/utils/fetch-utils.ts";

type CreateListRequestDto = Pick<ListEntity, "title" | "description">;

export async function createListApi(
  boardId: number,
  dto: CreateListRequestDto,
): Promise<ResponseDto> {
  return richFetch("/list", {
    method: "POST",
    body: JSON.stringify({ boardId, ...dto }),
  });
}
