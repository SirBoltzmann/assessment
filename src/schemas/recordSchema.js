import { z } from "zod";

const recordSchema = z.object({
    name: z
        .string()
        .min(3, "Nombre requerido."),
    document: z
        .string()
        .length(8, "El documento debe tener exactamente 8 dígitos.")
        .regex(/^\d+$/, "El documento solo puede tener caracteres numéricos."),
    email: z.email("Por favor, introduzca un correo válido."),
    phone: z.string()
        .length(9, "El número debe tener exactamente 9 dígitos.")
        .regex(/^\d+$/, "El número solo puede tener caracteres numéricos."),
    status: z.enum(
        ["active", "pending" , "inactive"],
        {
            message: "Por favor, seleccione un estatus válido.",
        }
    ),
});

export default recordSchema;