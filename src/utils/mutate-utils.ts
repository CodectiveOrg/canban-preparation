import { toast } from "react-toastify";

import type { ResponseDto } from "@/dto/response-dto.ts";

export async function mutateWithToast<TResult = void>(
  api: () => Promise<ResponseDto<TResult>>,
): Promise<void> {
  const response = await api();

  if ("error" in response) {
    toast.error(response.message);
    return;
  }

  toast.success(response.message);

  window.dispatchEvent(new Event("boardupdate"));
}
