export default function RecordDetails({ record, onClose, }) {
    if (!record) return null;

    return (
        <section className=" fixed inset-0 flex items-center justify-center bg-black/50">
            <div
                className="flex w-full max-w-lg flex-col gap-3 rounded-xl bg-white p-8 shadow-xl">
                <h2 className="text-3xl font-bold">
                    Record Details
                </h2>
                <p className="text-[17px]">
                    <strong>Name:</strong> {record.name}
                </p>
                <p className="text-[17px]">
                    <strong>Document:</strong> {record.document}
                </p>
                <p className="text-[17px]">
                    <strong>Email:</strong> {record.email}
                </p>
                <p className="text-[17px]">
                    <strong>Phone:</strong> {record.phone}
                </p>
                <p className="text-[17px]">
                    <strong>Status:</strong> {record.status}
                </p>
                <p className="text-[17px]">
                    <strong>Created At:</strong> {record.createdAt}
                </p>
                <button
                    onClick={onClose}
                    className="rounded-lg bg-[#360954] p-3 text-white cursor-pointer"
                >
                    Close
                </button>
            </div>
        </section>
    );
}