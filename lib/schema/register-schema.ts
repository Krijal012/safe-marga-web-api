import z from "zod";

export const registerSchema = z.object({
    fullName: z
    .string()
    .trim()
    .min(1, "Full Name is required")
    .min(2, "Full Name must be at least 2 characters")
    .max(50, "Name cannot exceed 50 characters")
    .regex(
        /^[\p{L}\p{M}\s'.-]+$/u,
        "Name can only contain letters and spaces"
    ),

    email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),

    phoneNumber: z
    .string()
    .trim()
    .min(1, "Phone Number is required")
    .regex(
        /^(?:\+977)?9[678]\d{8}$/,
        "Please enter a valid Nepal mobile number"
    ),

    gender: z
    .enum(
        ['male', 'female', 'other', 'prefer_not_to_say'],
        {
            error: "Please select your gender",
        }
    ),

    location: z
    .string()
    .trim()
    .min(1, "Location is required")
    .min(2, "Location must be at least 2 characters")
    .max(100, "Location cannot exceed more 100 characters"),

    password: z
    .string()
    .min(1, "Password is required")
    .min(8, "Password must be at least 8 characters")
    .max(32, "Password cannot exceed 32 characters")
    .regex(/[A-Z]/, "Password must have at least one uppercase letter")
    .regex(/[a-z]/, "Password must have at least one lowercase letter")
    .regex(/[0-9]/, "Password must have at least one number")
    .regex(
        /[^A-Za-z0-9]/,
        "At least one special character is required"
      ),

    confirmPassword: z
    .string()
    .min(1, "Please confirm your password"),
    })
    .refine(
        (data) => data.password === data.confirmPassword,
        {
            message: "Password do not match",
            path: ["confirmPassword"],
        }
    );

export type RegisterFormValues = z.infer<typeof registerSchema>;