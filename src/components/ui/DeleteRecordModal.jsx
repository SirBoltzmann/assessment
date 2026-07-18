export default function DeleteRecordModal({ onDelete, isOpen, onClose }) {
    if (!isOpen) return null;

    return (
        <section className=" fixed inset-0 flex items-center justify-center bg-black/50">
            <div
                className="flex w-full max-w-lg flex-col gap-4 rounded-xl bg-white p-8 shadow-xl">
                <h3 className="text-3xl font-bold">
                    ¿Estás seguro de eliminar permanentemente este Registro?
                </h3>
                <p>Esta acción no se puede revertir..</p>
                <button
                    onClick={() => onDelete()}
                    className="rounded-lg bg-[#c90000] p-3 text-white cursor-pointer"
                >
                    Eliminar
                </button>
                <button
                    onClick={() => onClose()}
                    className="rounded-lg bg-[#46016e] p-3 text-white cursor-pointer"
                >
                    Cancelar
                </button> 
            </div>
        </section>
    );
}