import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import {
  isAfter,
  isBefore,
  isToday,
  subHours,
  subDays,
  parseISO,
} from "date-fns";
import type { Task, Note } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Inbox 24h ルール: 作成から24時間以内のアイテムのみクイックキャプチャに表示
 */
export function isWithin24Hours(createdAt: string): boolean {
  const created = parseISO(createdAt);
  const cutoff = subHours(new Date(), 24);
  return isAfter(created, cutoff);
}

/**
 * Cold Task 判定: due_dateが14日以上過ぎ、かつHigh Priority以外
 */
export function isColdTask(task: Task): boolean {
  if (!task.due_date || task.priority === "high") return false;
  const due = parseISO(task.due_date);
  const cutoff = subDays(new Date(), 14);
  return isBefore(due, cutoff);
}

/**
 * Fleeting Note 判定: リソース未紐付け or is_fleeting かつ 30日更新なし
 */
export function isFleetingExpired(
  note: Note,
  hasResources: boolean
): boolean {
  if (!note.is_fleeting && hasResources) return false;
  const updated = parseISO(note.updated_at);
  const cutoff = subDays(new Date(), 30);
  return isBefore(updated, cutoff);
}

/**
 * 今日期限のタスクかどうか
 */
export function isDueToday(task: Task): boolean {
  if (!task.due_date) return false;
  return isToday(parseISO(task.due_date));
}

/**
 * Snoozed 中のタスクを表示すべきか（snooze_until が過ぎているか）
 */
export function isSnoozedActive(task: Task): boolean {
  if (task.status !== "snoozed" || !task.snooze_until) return false;
  return isBefore(parseISO(task.snooze_until), new Date());
}
