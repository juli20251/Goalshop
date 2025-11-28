// src/services/authService.js

const API_URL = 'http://localhost/goalshop/backend/public/api/auth/login';

const login = async (email, password) => {
  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include', // esto permite enviar cookies
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();
    console.log("LOGIN RESPONSE:", data);

    if (!data.success) return { success: false };

    return {
      success: true,
      user: {
        id: data.data.id, // depende de tu response
        email: data.data.email,
        role: data.data.rol
      }
    };
  } catch (err) {
    console.error(err);
    return { success: false };
  }
};


const authService = { login };

export default authService;
