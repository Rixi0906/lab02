import "@hotwired/turbo-rails"
import "controllers"  

document.addEventListener("turbo:load", () => {
  console.log("JS cargado");

  const boton = document.getElementById("boton");
  if (!boton) return;

  boton.addEventListener("click", () => {
    const texto = document.getElementById("respuesta")?.value || "";
    const mensaje = document.getElementById("mensaje");

    if (mensaje) {
      mensaje.innerText = texto || "No me dejes en blanco, escribe algo";
    }
  });
});