import { format, isBefore, isToday, isAfter, formatDistanceToNow } from "date-fns";
export function formatDate(date) {
  return format(new Date(date), "dd MMM yyyy");
}

export function isOverdue(date) {
  return isBefore(new Date(date), new Date());
}

export function isDueToday(date) {
  return isToday(new Date(date));
}

export function timeLeft(date) {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
}

export function isUpcoming(date) {
  return isAfter(new Date(date), new Date());
}