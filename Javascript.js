emailjs.init("LeJRfu9_PG4mkhiC3");

function enviar(producto, nombreId, idId) {

  let nombre = document.getElementById(nombreId).value;
  let id = document.getElementById(idId).value;

  if (!nombre || !id) {
    alert("Completá todos los datos");
    return;
  }

  emailjs.send("service_4yfy67q", "template_4a4hrys", {
    nombre: nombre,
    id: id,
    producto: producto
  })
  .then(function() {
    alert("Pedido enviado 🔥 Ahora hacé el pago");
  })
  .catch(function(error) {
    alert("Error ❌");
    console.error(error);
  });
}