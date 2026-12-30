import type { ServiceId } from "@/modular/types";

export type ServiceGroupId = "flowers" | "more";

export const flowerServiceIds: ServiceId[] = [
  "wedding",
  "corporate",
  "hotel",
  "funeral",
  "birthday",
  "everyday",
];

export const moreServiceIds: ServiceId[] = ["chandelier", "decor"];

export const serviceGroupAnchors: Record<ServiceGroupId, string> = {
  flowers: "blumen",
  more: "mehr",
};

export function getServiceGroup(id: ServiceId): ServiceGroupId {
  return moreServiceIds.includes(id) ? "more" : "flowers";
}
