import { getRecords, deleteRecord, updateRecordStatus } from "../../services/recordService";
import { getCurrentUser } from "../../services/authServices";
import RecordForm from "../../components/forms/RecordForm";
import { useState, useEffect } from "react";
import DashboardCard from "../../components/ui/DashboardCard";
import RecordsTable from "../../components/tables/RecordsTable";
import SearchBar from "../../components/filters/SearchBar";
import StatusFilter from "../../components/filters/StatusFilter";
import RecordDetails from "../../components/ui/RecordDetails";
import DeleteRecordModal from "../../components/ui/DeleteRecordModal";
import UpdateRecordModal from "../../components/ui/UpdateRecordModal";
import Header from "../../components/ui/Header";

export default function Dashboard() {
	const [ records, setRecords ] = useState([]);
	const [ isLoading, setIsLoading ] = useState(false);
	const [ isCreateModalOpen, setIsCreateModalOpen ] = useState(false);
	const [ error, setError ] = useState("");

	const [ search, setSearch ] = useState("");
	const [ status, setStatus ] = useState("all");

	const [ selectedRecord, setSelectedRecord ] = useState(null); //for DeleteRecord
	const [ selectedRecordId, setSelectedRecordId ] = useState(null); //for UpdateRecord
	const [ isDeleteModalOpen, setIsDeleteModalOpen ] = useState(false);
	const [ isStatusModalOpen, setIsStatusModalOpen ] = useState(false);
	const [ recordId, setRecordId ] = useState("")

	// GetCurrentUser y Fetch de Records
	const user = getCurrentUser();

	const fetchRecords = async () => {
		try {
			setIsLoading(true);
			setError("");

			const data = await getRecords();
			setRecords(data);
		} catch (error) {
			setError(error);
		} finally {
			setIsLoading(false);
		}
	}

	useEffect(() => {
		fetchRecords();
	}, []);

	// RecordFiltering
	const totalRecords = records.length;
	const activeRecords = records.filter((record) => record.status === "active").length;
	const pendingRecords = records.filter((record) => record.status === "pending").length;
	const inactiveRecords = records.filter((record) => record.status === "inactive").length;

	// Search Filter
	const filteredRecords = records.filter(
		(record) => {
			const matchesSearch =
				record.name
					.toLowerCase()
					.includes(
						search.toLowerCase()
					) ||
    			record.document.includes(search);

			const matchesStatus =
				status === "all"
					? true
					: record.status === status;

			return (
				matchesSearch &&
				matchesStatus
			);
		}
	);

	// Delete Record
	const handleDeleteRecord = async () => {
		try {
			await deleteRecord(recordId);
			fetchRecords();
			setIsDeleteModalOpen(false);
		} catch (error) {
			console.log(error);
		}
	};

	const handleDeleteClick = (id) => {
		setRecordId(id);
		setIsDeleteModalOpen(true);
	};

	// Update Record
	const handleUpdateClick = (id) => {
		setSelectedRecordId(id);
		setIsStatusModalOpen(true);
	};

	const handleUpdateStatus = async (status) => {
		await updateRecordStatus(selectedRecordId, status);
		await fetchRecords();

		setIsStatusModalOpen(false);
	}

	return (
		<div className="mx-2">
			{/* Header */}
			<Header/>

			{/* Create Record Form */}
			{isCreateModalOpen && (
				<section className="flex flex-col gap-8">

				{/* Loading State */}
				{isLoading && (
					<p>Loading records...</p>
				)}

				{/* Error State */}
				{error && (
					<p className="text-red-500">
						{error}
					</p>
				)}

				{/* Record Form */}
				<RecordForm
					onSuccess={fetchRecords}
					onClose={() => setIsCreateModalOpen(false)}
				/>
				</section>
			)}

			{/* Records */}
			<section>
				<div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mt-8 mx-4">
					<h2 className="text-3xl font-bold">Records</h2>
					<button
						onClick={() => setIsCreateModalOpen(true)}
						className="rounded-xl bg-[#78009d] px-5 py-3 font-medium text-white shadow-sm transition-all duration-200 hover:bg-purple-800 hover:shadow-md"
					>
						+ Create Record
					</button>
				</div>
				<div className="grid gap-4 md:grid-cols-4 my-4 mx-2">
					<DashboardCard
						title="Total"
						value={totalRecords}
					/>
					<DashboardCard
						title="Active"
						value={activeRecords}
					/>
					<DashboardCard
						title="Pending"
						value={pendingRecords}
					/>
					<DashboardCard
						title="Inactive"
						value={inactiveRecords}
					/>
				</div>
			</section>

			{/* Filtros */}
			<section>
				<SearchBar value={search} onChange={setSearch} />
				<StatusFilter value={status} onChange={setStatus} />
			</section>

			{/* Records Table */}
			<section>
				<RecordsTable 
					records={filteredRecords} 
					onView={setSelectedRecord}
					onDelete={handleDeleteClick}
					onUpdate={handleUpdateClick}
				/>
			</section>

			{/* Record Detail Modal xd */}
			<section>
				<RecordDetails record={selectedRecord} onClose={() => setSelectedRecord(null)} />
			</section>

			<section>
				<DeleteRecordModal 
					onDelete={handleDeleteRecord} 
					isOpen={isDeleteModalOpen} 
					onClose={() => setIsDeleteModalOpen(false)}
				/>
			</section>

			<section>
				<UpdateRecordModal 
					isOpen={isStatusModalOpen} 
					onClose={() => setIsStatusModalOpen((prev) => !prev)}
					onUpdate={handleUpdateStatus}	 
				/>
			</section>
		</div>
	);
}