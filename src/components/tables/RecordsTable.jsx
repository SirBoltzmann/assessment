import { Eye, Trash, Edit } from "lucide-react";

export default function RecordsTable({ records, onView, onDelete, onUpdate }) {
    if (!records.length) {
        return (
            <div className=" rounded-lg border p-10 text-center">
                <h3>No records found.</h3>
                <p>
                    Try adjusting your filters.
                </p>
            </div>
        );
    }

    const statusStyles = {
        active: "bg-green-100 text-green-700",
        pending: "bg-yellow-100 text-yellow-700",
        inactive: "bg-red-100 text-red-700",
    };

    return (
        <div className=" w-full overflow-x-auto rounded-2xl border border-gray-300 bg-white shadow-md mt-5  mb-10">
            <table className="w-full text-sm min-w-225">
                <thead className="bg-gray-100 text-gray-700">
                    <tr>
                        <th className="px-3 py-3 md:px-6 md:py-4 text-left font-semibold">Name</th>
                        <th className="px-3 py-3 md:px-6 md:py-4 text-left font-semibold">Document</th>
                        <th className="px-3 py-3 md:px-6 md:py-4 text-left font-semibold">Email</th>
                        <th className="px-3 py-3 md:px-6 md:py-4 text-left font-semibold">Status</th>
                        <th className="px-3 py-3 md:px-6 md:py-4 text-left font-semibold">Created At</th>
                        <th className="px-3 py-3 md:px-6 md:py-4 text-left font-semibold">Actions</th>
                    </tr>
                </thead>

                <tbody className="divide-y divide-gray-300">
                    {records.map((record) => {
                        const status = record.status;
                        
                        return (
                            <tr 
                                className="transition-colors hover:bg-gray-5 0"
                                key={record.id}
                            >
                                <td className="px-3 py-3 md:px-6 md:py-4">{record.name}</td>
                                <td className="px-3 py-3 md:px-6 md:py-4">{record.document}</td>
                                <td className="px-3 py-3 md:px-6 md:py-4">{record.email}</td>
                                <td className="px-3 py-3 md:px-6 md:py-4">
                                    <span
                                        className={`rounded-full bg-green-100 px-3 py-1 text-xs font-semibold ${statusStyles[status]}`}>
                                        {record.status}
                                    </span>
                                </td>
                                <td>{record.createdAt}</td>
                                <td>
                                    <button
                                        className="rounded-lg p-2 text-gray-500 transition-all duration-200 hover:bg-sky-100 hover:text-sky-600"
                                        onClick={() => onView(record)}
                                    >
                                        <Eye size={20} />
                                    </button>
                                    <button
                                        className="rounded-lg p-2 text-gray-500 transition-all duration-200 hover:bg-purple-100 hover:text-purple-600"
                                        onClick={() => onUpdate(record.id)} 
                                    >
                                        <Edit size={20} />
                                    </button>
                                    <button
                                        className="rounded-lg p-2 text-gray-500 transition-all duration-200 hover:bg-red-100 hover:text-red-600"
                                        onClick={() => onDelete(record.id)}
                                    >
                                        <Trash size={20} />
                                    </button>
                                </td>
                            </tr>
                        )
                    })}
                </tbody>
                
            </table>
        </div>
    );
}