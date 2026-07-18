export default function SearchBar({ value, onChange }) {
    return (
        <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Buscar por nombre o documento..."
            className="w-52 md:w-full max-w-2xl  rounded-lg border p-3 mx-3"
        />
    );
}