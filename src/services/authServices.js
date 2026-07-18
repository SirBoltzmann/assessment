import api from "./api.js"; // Importando la instancia de axios configurado

const TOKEN_KEY = "auth_token";
const USER_KEY = "current_user";

export const login = async (email, password) => {
    // Simular petición HTTP
    try {
        const response = await api.get("/users");
        const users = response.data;

        // Buscar usuario y Validar credenciales
        const user = users.find((user) => {
            user.email === email &&
            user.password === password

            return (
                user.email === email &&
                user.password === password
            );
        });

        if (!user) {
            throw new Error("Invalid credentials.");
        }

        if (user.status !== "active") {
            throw new Error("User account is inactive.");
        }

        const token = crypto.randomUUID();

        const safeUser = { // User seguro sin password
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            status: user.status,
        };

        localStorage.setItem(
            TOKEN_KEY,
            token,
        );

        localStorage.setItem(
            USER_KEY,
            JSON.stringify(safeUser),
        );

        console.log("DONE")

        // Retornar token y response
        return {
            success: true,
            token,
            user: safeUser,
        };
    } catch (err) {
        throw err;
    };
};

export const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
};

export const isAuthenticated = () => {
    const token = localStorage.getItem(TOKEN_KEY);
    return Boolean(token);
};

export const getCurrentUser = () => {
    const user = localStorage.getItem(USER_KEY);

    if(!user) return null;
    return JSON.parse(user);
}