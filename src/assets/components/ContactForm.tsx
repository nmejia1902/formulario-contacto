import { useState } from "react";

export default function ContactForm() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [success, setSuccess] = useState("");
  const [errorAlert, setErrorAlert] = useState("");
  const [successAlert, setSuccessAlert] = useState("");

  const validarEmail = (email: string) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const manejarEnvio = (e: React.FormEvent) => {
    e.preventDefault();


    if (!nombre.trim()) {
      return setErrorAlert("El nombre no puede estar vacío.");
    }
    if (!validarEmail(email)) {
      return setErrorAlert("El email no es válido.");
    }
    if (!mensaje.trim()) {
      return setErrorAlert("El mensaje no puede estar vacío.");
    }

    setErrorAlert("");
    setSuccessAlert("¡Gracias por tu mensaje!");


    setNombre("");
    setEmail("");
    setMensaje("");


    setSuccess("¡Gracias por tu mensaje!");
  };

  const formularioValido =
    nombre.trim() !== "" &&
    validarEmail(email) &&
    mensaje.trim() !== "";

  return (
    <div className="max-w-lg mx-auto p-6">
      <h2 className="text-3xl font-bold mb-4 text-center">Contáctame</h2>


      {errorAlert && (
        <div className="bg-red-500 text-white p-3 rounded mb-4 text-center">
          {errorAlert}
        </div>
      )}


      {successAlert && (
        <div className="bg-green-600 text-white p-3 rounded mb-4 text-center">
          {successAlert}
        </div>
      )}

      <form
        onSubmit={manejarEnvio}
        className="bg-white shadow-lg rounded-lg p-6 space-y-4"
      >

        <div>
          <label className="block font-semibold mb-1">Nombre:</label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Ingresa tu nombre"
          />
        </div>


        <div>
          <label className="block font-semibold mb-1">Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="correo@ejemplo.com"
          />
        </div>


        <div>
          <label className="block font-semibold mb-1">Mensaje:</label>
          <textarea
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
            className="w-full p-2 border rounded h-32 focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Escribe tu mensaje..."
          />
        </div>

    
        <button
          type="submit"
          disabled={!formularioValido}
          className={`w-full p-3 rounded text-white font-semibold transition ${
            formularioValido
              ? "bg-blue-600 hover:bg-blue-700 cursor-pointer"
              : "bg-gray-400 cursor-not-allowed"
          }`}
        >
          Enviar
        </button>
      </form>


      {success && (
        <p className="text-green-700 font-bold text-center mt-6 text-lg">
          {success}
        </p>
      )}
    </div>
  );
}
