import apiClient from "./client";
import type { ApiResponse } from "@/types/api";
import type { AskAnswer, AskTarget } from "@/types/ask";

const PATH: Record<AskTarget, string> = { lesson: "lessons", subject: "subjects" };

export const askApi = {
  ask: (target: AskTarget, id: string, question: string) =>
    apiClient.post<ApiResponse<AskAnswer>>(`/${PATH[target]}/${id}/ask`, { question }),
};
