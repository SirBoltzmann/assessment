import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import recordSchema from "../../schemas/recordSchema";
import { createRecord } from "../../services/recordService";

export default function RecordForm({ onSuccess, onClose }) {
    const [isLoading, setIsLoading] = useState(false);
    const [serverError, setServerError] = useState("");

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(recordSchema),
        defaultValues: {
            name: "",
            document: "",
            email: "",
            phone: "",
            status: "",
        },
    });

    const onSubmit = async (data) => {
        try {
            setServerError("");
            setIsLoading(true);

            await createRecord(data);

            reset();

            onSuccess?.();
        } catch (error) {
            setServerError(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50">
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="
                    bg-white px-5 py-3 
                    flex flex-col gap-4 w-2xl min-w-1xl mx-4 rounded-2xl
                "
            >
                <h2 className="text-3xl font-bold">Create Record</h2>

                {/* Name */}
                <div>
                    <label>Name</label>
                    <input
                        type="text"
                        placeholder="John Doe"
                        {...register("name")}
                        className="w-full rounded-md border p-3"
                    />

                    {errors.name && (
                        <p className="text-sm text-red-500">
                            {errors.name.message}
                        </p>
                    )}
                </div>

                {/* Document */}
                <div>
                    <label>Document</label>
                    <input
                        type="text"
                        placeholder="12345678"
                        {...register("document")}
                        className="w-full rounded-md border p-3"
                    />

                    {errors.document && (
                        <p className="text-sm text-red-500">
                            {errors.document.message}
                        </p>
                    )}
                </div>

                {/* Email */}
                <div>
                    <label>Email</label>
                    <input
                        type="email"
                        placeholder="example@gmail.com"
                        {...register("email")}
                        className="w-full rounded-md border p-3"
                    />

                    {errors.email && (
                        <p className="text-sm text-red-500">
                            {errors.email.message}
                        </p>
                    )}
                </div>

                {/* Phone */}
                <div>
                    <label>Phone</label>
                    <input
                        type="text"
                        placeholder="Ejemplo: 987654321"
                        {...register("phone")}
                        className="w-full rounded-md border p-3"
                    />

                    {errors.phone && (
                        <p className="text-sm text-red-500">
                            {errors.phone.message}
                        </p>
                    )}
                </div>

                {/* Status */}
                <div>
                    <label>Status</label>
                    <select
                        {...register("status")}
                        className="w-full rounded-md border p-3"
                    >
                        <option value="">
                            Select a status
                        </option>

                        <option value="active">
                            Active
                        </option>

                        <option value="pending">
                            Pending
                        </option>

                        <option value="inactive">
                            Inactive
                        </option>
                    </select>

                    {errors.status && (
                        <p className="text-sm text-red-500">
                            {errors.status.message}
                        </p>
                    )}
                </div>

                {/* Server Error */}
                {serverError && (
                    <p className="text-sm text-red-500">
                        {serverError}
                    </p>
                )}

                {/* Button */}
                <div className="flex w-full justify-end gap-3">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={isLoading}
                        className="rounded-md bg-[#b30000] p-3 text-white disabled:opacity-50 cursor-pointer"
                    >
                        <span className="font-bold">
                            Cancel
                        </span>
                    </button>
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="rounded-md bg-[#2e023e] p-3 text-white disabled:opacity-50 cursor-pointer"
                    >
                        <span className="font-bold">
                            {isLoading
                                ? "Creating record..."
                                : "Create Record"}
                        </span>
                    </button>
                </div>
            </form>
        </div>
    );
}