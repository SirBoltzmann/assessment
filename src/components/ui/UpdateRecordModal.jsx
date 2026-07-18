import { useState } from "react";

export default function UpdateRecordModal({ isOpen, onClose, onUpdate }) {
    const [status, setStatus] = useState("active");
    if (!isOpen) return null;

    const handleSubmit = () => {
        onUpdate(status);
    };

    return (
        <section className="fixed inset-0 flex items-center justify-center bg-black/50">
            <div className="flex w-full max-w-lg flex-col gap-6 rounded-xl bg-white p-8 shadow-xl">

                <h2 className="text-3xl font-bold">
                    Update Record Status
                </h2>

                <p className="text-gray-600">
                    Select a new status for this record
                </p>

                <div className="flex flex-col gap-2">
                    <label className="font-semibold">
                        Status
                    </label>

                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="rounded-lg border p-3"
                    >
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
                </div>

                <div className="flex justify-end gap-4">

                    <button
                        onClick={onClose}
                        className="rounded-lg border px-4 py-2 font-semibold cursor-pointer"
                    >
                        Cancelar
                    </button>

                    <button
                        onClick={handleSubmit}
                        className="rounded-lg bg-black px-4 py-2 font-semibold text-white cursor-pointer"
                    >
                        Guardar
                    </button>

                </div>

            </div>
        </section>
    );
}