import { useState } from "react";
import { useAuth } from "@context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import "../../components/login.css"; // Reutilizamos el CSS del login

export default function Register() {
    const { login } = useAuth(); // reutilizamos el login para auto-login después de registrar
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState(""); // opcional, si querés pedir nombre
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const form = new URLSearchParams();
            form.append("email", email);
            form.append("password", password);
            form.append("name", name);

            const res = await fetch("http://localhost/goalshop/register.php", {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                credentials: "include",
                body: form
            });

            const data = await res.json();

            if (data.success) {
                // Auto-login con los datos recién registrados
                await login(email, password);
                navigate("/"); // redirige automáticamente al home
            } else {
                alert(data.message);
            }

        } catch (err) {
            console.error(err);
            alert("Error al conectar con el servidor");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <h2>Registrarse</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Nombre"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Cargando..." : "Registrarse"}
                </button>
            </form>

            <div className="register-link">
                <p>¿Ya tienes cuenta? <Link to="/login">Inicia sesión aquí</Link></p>
            </div>
        </div>
    );
}
