import { useNavigate } from "react-router-dom";
import LoginForm from "../../components/forms/LoginForm";

export default function Login() {
	const navigate = useNavigate();

	const handleLoginSuccess = () => {
		navigate("/dashboard");
	};

	return (
		<div className="flex h-screen w-full items-center justify-center bg-linear-to-br from-violet-500 via-purple-700 to-indigo-900">
			<div className="flex flex-col items-center gap-4 rounded-3xl bg-white px-20 py-12 shadow-2xl">
				<h1 className="text-5xl font-extrabold text-[#23002f]">Welcome Back</h1>
				<p className="text-gray-500 text-lg mb-3">
					Sign in to access your dashboard.
				</p>
				<LoginForm onSuccess={handleLoginSuccess}/>
			</div>
		</div>
	);
}