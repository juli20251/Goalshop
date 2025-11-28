const API_URL = "http://localhost/goalshop/backend/public/api/auth/login";

const login = async (email, password) => {
    try {
        const res = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ email, password }),
        });

        const data = await res.json();
        console.log("LOGIN RESPONSE:", data);

        // Si el backend responde 401, data estará vacío
        if (!res.ok) return { success: false };

        return {
            success: true,
            user: data.user, // debe venir del backend
        };

    } catch (error) {
        console.error("Error en login:", error);
        return { success: false };
    }
};

export default {
    login,
};
