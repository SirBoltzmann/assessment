export default function StatusFilter({ value, onChange }) {
    return (
        <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="rounded-lg border p-3 font-bold"
        >
            <option className="font-semibold" value="all">
                All
            </option>

            <option className="font-semibold" value="active">
                Active
            </option>

            <option className="font-semibold" value="pending">
                Pending
            </option>

            <option className="font-semibold" value="inactive">
                Inactive
            </option>
        </select>
    );
}