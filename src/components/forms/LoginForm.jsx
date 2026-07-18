import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { login } from "../../services/authServices";

// Construyendo el esquema de z validador
const loginSchema = z.object({
    email: z.email("Please enter a valid email"),
    password: z.string().min(6, "The password must have at least 6 characters"),
});

export default function LoginForm({ onSuccess }) {
    const [ isLoading, setIsLoading ] = useState(false);
    const [ serverError, setServerError ] = useState("");

    const { register, handleSubmit, formState: {errors}, } = useForm({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
            document: "",
            phone: "",
        },
    });

    const onSubmit = async (data) => {
        try {
            setServerError("");
            setIsLoading(true);

            await login(
                data.email,
                data.password
            );

            onSuccess();
        } catch (error) {
            setServerError(error.message);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-5 w-full max-w-md"
        >

            {/* Email */}
            <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">Email</label>
                <input
                    type="email"
                    placeholder="example@gmail.com"
                    {...register("email")}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm outline-none transition-all duration-200 placeholder:text-gray-400 focus:border-purple-500 focus:ring-4 focus:ring-purple-200"
                />

                {errors.email && (
                    <p className="text-sm text-red-500">
                        {errors.email.message}
                    </p>
                )}
            </div>


            {/* Password */}
            <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">Password</label>

                <input
                    type="password"
                    placeholder="********"
                    {...register("password")}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm outline-none transition-all duration-200 placeholder:text-gray-400 focus:border-purple-500 focus:ring-4 focus:ring-purple-200"
                />

                {errors.password && (
                    <p className="mt-1 text-sm font-medium text-red-500">
                        {errors.password.message}
                    </p>
                )}
            </div>


            {/* Server Error */}
            {serverError && (
                <p className="text-sm text-red-500">
                    {serverError}
                </p>
            )}


            {/* Submit Button */}
            <button
                type="submit"
                disabled={isLoading}
                className="rounded-xl bg-purple-900 px-5 py-3 font-semibold text-white shadow-sm transition-all duration-200 hover:bg-purple-800 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
            >
                <span className="font-bold">
                    {isLoading
                        ? "Signing in..."
                        : "Sign In"}
                </span>
            </button>

        </form>
    );
}