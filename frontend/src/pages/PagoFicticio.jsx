import { useParams, Link } from "react-router-dom";

export default function PagoFicticio() {
  const { pedidoId } = useParams(); // Tomamos el ID del pedido de la URL

  return (
    <div style={{
      backgroundColor: "#ffffff",
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: 20
    }}>
      <div style={{
        backgroundColor: "#e8f9ef",
        border: "1px solid #b6e7c4",
        borderRadius: 12,
        padding: "40px 30px",
        maxWidth: 400,
        textAlign: "center",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
      }}>
        
        <h2 style={{ color: "#2ecc71", marginBottom: 10 }}>
          ✔ Pago En Proceso
        </h2>

        <p style={{ fontSize: 15, marginBottom: 20 }}>
          Tu pedido <b>#{pedidoId}</b> fue registrado correctamente.
        </p>

        <p style={{ fontSize: 14, color: "#444", marginBottom: 10 }}>
         Para poder verificar el pago, deberas enviar el dinero correspondiente a la siguiente cuenta<br />
        </p>

        <div style={{
          backgroundColor: "#ffffff",
          border: "1px solid #d9f2e0",
          padding: 15,
          borderRadius: 8,
          marginTop: 20
        }}>
          <p style={{ margin: 0, fontSize: 14, color: "#2c3e50" }}>
            Alias: <b>Julii.cai</b><br />
            CBU: <b>0000003100022300123456</b>
          </p>
        </div>

        <Link
          to="/"
          style={{
            display: "block",
            marginTop: 25,
            background: "#2ecc71",
            color: "white",
            padding: "10px 0",
            borderRadius: 8,
            textDecoration: "none",
            fontWeight: "bold"
          }}
        >
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}
