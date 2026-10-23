import { useEffect, useState } from "react";

import type {
  ErrorResponseDto,
  OkResponseDto,
  ResponseDto,
} from "@/dto/response-dto.ts";

type LoadingResult = {
  response: null;
  isLoading: true;
  isError: false;
  error: null;
};

type OkResult<TResult = void> = {
  response: OkResponseDto<TResult>;
  isLoading: false;
  isError: false;
  error: null;
};

type ErrorResult = {
  response: null;
  isLoading: false;
  isError: true;
  error: ErrorResponseDto;
};

type Result<TResult = void> = LoadingResult | OkResult<TResult> | ErrorResult;

export function useApi<TResult = void>(
  api: () => Promise<ResponseDto<TResult>>,
  eventType?: string,
): Result<TResult> {
  const [response, setResponse] = useState<ResponseDto<TResult> | null>(null);

  useEffect(() => {
    const callApi = (): void => {
      api().then((response) => {
        setResponse(response);
      });
    };

    callApi();

    if (eventType) {
      window.addEventListener(eventType, callApi);
    }

    return () => {
      if (eventType) {
        window.removeEventListener(eventType, callApi);
      }
    };
  }, [api, eventType]);

  if (response === null) {
    return {
      response: null,
      isLoading: true,
      isError: false,
      error: null,
    };
  }

  if ("error" in response) {
    return {
      response: null,
      isLoading: false,
      isError: true,
      error: response,
    };
  }

  return {
    response,
    isLoading: false,
    isError: false,
    error: null,
  };
}
