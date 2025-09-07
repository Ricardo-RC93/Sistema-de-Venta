document.getElementById("btn_agregar").addEventListener("click", function () {
  let producto = document.getElementById("nombre_p").value;
  let precio = document.getElementById("precio").value;
  let cantida = document.getElementById("cantidad").value;
  let id = crypto.randomUUID();
  if (precio > 0 && cantida > 0) {
    let tbody = document.getElementById("tbody_producto");
    tbody.insertAdjacentHTML(
      "beforeend",
      `<tr>
       <td>${id}</td>            
      <td>${producto}</td>
                  <td>${precio}</td>
                  <td>${cantida}</td>
                  <td><button
                    type="button"
                    class="btn btn-danger"
                    onclick="eliminar('${id}')"
                  >
                     <i class="bi bi-trash"></i>
                     Eliminar
                  </button>
                  </td>
                </tr>`
    );
  } else {
    alert("El numero es negativo");
  }
});
function eliminar(id) {
  let tbody = document.getElementById("tbody_producto");
  Array.from(tbody.children).forEach(function (fila) {
    if (fila.firstElementChild.textContent == id) {
      fila.remove();
    }
  });
  console.log(tbody.children);
}
