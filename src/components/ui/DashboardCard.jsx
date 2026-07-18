export default function DashboardCard({ title, value, }) {
    return (
        <article className="rounded-lg border p-6 shadow-sm bg-[#3e028d]">
            <h3 className="text-lg font-medium text-white">{title}</h3>
            <p className="text-3xl font-bold text-white">{value}</p>
        </article>
    );
}