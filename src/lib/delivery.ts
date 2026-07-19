import type { DeliveryStatus, DeliveryType } from "@prisma/client";

export const DELIVERY_TYPE_LABELS: Record<DeliveryType, string> = {
  HOME: "Livraison à domicile",
  ONLINE: "Livraison en ligne",
};

export const DELIVERY_STATUS_LABELS: Record<DeliveryStatus, string> = {
  PENDING: "En attente",
  PREPARING: "En préparation",
  SHIPPED: "Expédiée",
  IN_TRANSIT: "En transit",
  OUT_FOR_DELIVERY: "En cours de livraison",
  DELIVERED: "Livrée",
  AVAILABLE_ONLINE: "Disponible en ligne",
  CANCELLED: "Annulée",
};

/** Statuses offered by the workflow, per delivery type. */
export const DELIVERY_STATUS_FLOW: Record<DeliveryType, DeliveryStatus[]> = {
  HOME: [
    "PENDING",
    "PREPARING",
    "SHIPPED",
    "IN_TRANSIT",
    "OUT_FOR_DELIVERY",
    "DELIVERED",
    "CANCELLED",
  ],
  ONLINE: [
    "PENDING",
    "PREPARING",
    "AVAILABLE_ONLINE",
    "DELIVERED",
    "CANCELLED",
  ],
};
