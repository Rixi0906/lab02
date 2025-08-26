document.addEventListener("DOMContentLoaded", () => {
  const boton = document.getElementById("boton");
  if (boton) {
    boton.addEventListener("click", () => {
      let texto = document.getElementById("respuesta").value;
      document.getElementById("mensaje").innerText =
        texto || "No me dejes en blanco, escribe algo";
    });
  }
});