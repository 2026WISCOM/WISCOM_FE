import guestbookList from "../assets/guestbook_list.json";
import type { CreateGuestbookRequest, GuestbookEntry } from "../types/guestbook";

// API 대신 로컬 JSON 목업 데이터를 사용합니다.
export async function getGuestbooks(_signal?: AbortSignal): Promise<GuestbookEntry[]> {
  return guestbookList.result;
}

export async function createGuestbook(_entry: CreateGuestbookRequest): Promise<GuestbookEntry> {
  throw new Error("현재 방명록 등록이 중단되어 있습니다.");
}
