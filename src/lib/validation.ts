import { z } from "zod";
import {
  DeliveryStatus,
  DeliveryType,
  OrderStatus,
  QuoteStatus,
} from "@prisma/client";
import { ValidationError } from "./api";

/** Password policy: at least 8 characters, including a letter and a digit. */
export const passwordSchema = z
  .string()
  .min(8, "Le mot de passe doit contenir au moins 8 caractères.")
  .regex(
    /(?=.*[A-Za-z])(?=.*\d)/,
    "Le mot de passe doit contenir au moins une lettre et un chiffre."
  );

const email = z
  .string({ required_error: "Email invalide." })
  .email("Email invalide.");
const optionalString = z.string().trim().min(1).optional();
const nullableString = z.string().trim().optional().nullable();

/** Required trimmed text with a French message for both missing and empty. */
function requiredText(label: string) {
  const message = `${label} est requis.`;
  return z.string({ required_error: message }).trim().min(1, message);
}

export const loginSchema = z.object({
  email: z
    .string({ required_error: "Email et mot de passe sont requis." })
    .min(1, "Email et mot de passe sont requis."),
  password: z
    .string({ required_error: "Email et mot de passe sont requis." })
    .min(1, "Email et mot de passe sont requis."),
});

export const registerSchema = z.object({
  name: requiredText("Le nom"),
  email,
  password: passwordSchema,
  phone: nullableString,
  company: nullableString,
});

export const contactSchema = z.object({
  name: requiredText("Le nom"),
  email,
  phone: nullableString,
  subject: requiredText("L'objet"),
  message: requiredText("Le message"),
});

export const quoteSchema = z.object({
  name: requiredText("Le nom"),
  email,
  phone: nullableString,
  service: requiredText("Le service"),
  details: requiredText("Le descriptif"),
  budget: nullableString,
});

export const messageSchema = z.object({
  subject: optionalString,
  body: z.string().trim().min(1, "Message vide."),
  userId: optionalString,
});

export const orderSchema = z.object({
  items: z
    .array(
      z.object({
        id: z.string().min(1),
        quantity: z.number().int().positive(),
      })
    )
    .min(1, "Le panier est vide."),
});

export const profileSchema = z.object({
  name: optionalString,
  phone: nullableString,
  company: nullableString,
  password: passwordSchema.optional(),
});

const priceField = z.coerce.number().nonnegative();
const stockField = z.coerce.number().int().nonnegative();

export const productCreateSchema = z.object({
  name: requiredText("Le nom"),
  categoryId: requiredText("La catégorie"),
  price: priceField,
  stock: stockField.optional(),
  description: z.string().optional(),
  brand: nullableString,
  image: nullableString,
  featured: z.boolean().optional(),
});

export const productUpdateSchema = z.object({
  name: z.string().trim().min(1).optional(),
  categoryId: z.string().trim().min(1).optional(),
  price: priceField.optional(),
  stock: stockField.optional(),
  description: z.string().optional(),
  brand: nullableString,
  image: nullableString,
  featured: z.boolean().optional(),
});

export const orderStatusSchema = z.object({
  status: z.nativeEnum(OrderStatus, {
    errorMap: () => ({ message: "Statut invalide." }),
  }),
});

export const quoteStatusSchema = z.object({
  status: z.nativeEnum(QuoteStatus, {
    errorMap: () => ({ message: "Statut invalide." }),
  }),
});

const deliveryStatusField = z.nativeEnum(DeliveryStatus, {
  errorMap: () => ({ message: "Statut de livraison invalide." }),
});

export const deliveryCreateSchema = z.object({
  orderId: requiredText("La commande"),
  type: z.nativeEnum(DeliveryType, {
    errorMap: () => ({ message: "Type de livraison invalide." }),
  }),
});

export const deliveryUpdateSchema = z.object({
  status: deliveryStatusField.optional(),
  type: z
    .nativeEnum(DeliveryType, {
      errorMap: () => ({ message: "Type de livraison invalide." }),
    })
    .optional(),
  recipientName: nullableString,
  address: nullableString,
  city: nullableString,
  phone: nullableString,
  carrier: nullableString,
  trackingNumber: nullableString,
  onlineUrl: nullableString,
  note: nullableString,
  eventNote: nullableString,
  location: nullableString,
});

/**
 * Parses and validates a JSON request body against a schema.
 * Throws {@link ValidationError} (mapped to HTTP 400) on failure.
 */
export async function parseBody<T extends z.ZodTypeAny>(
  req: Request,
  schema: T
): Promise<z.infer<T>> {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    throw new ValidationError("Corps de requête invalide.");
  }
  const result = schema.safeParse(json);
  if (!result.success) {
    const message = result.error.issues.map((issue) => issue.message).join(" ");
    throw new ValidationError(message);
  }
  return result.data;
}
