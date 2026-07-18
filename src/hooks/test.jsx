import { login, logout, isAuthenticated, getCurrentUser } from "../services/authServices";

export default async function test () {
    await login(
		"admin@gmail.com",
		"123456"
	);

    console.log("Auth:", isAuthenticated());
    console.log("User:", getCurrentUser());
    
    logout();
    console.log("After Logout:", isAuthenticated());
}