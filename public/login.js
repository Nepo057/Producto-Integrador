const password = document.getElementById("password");
const username = document.getElementById("username");
const titulo = document.getElementById("tituloo");
const boton = document.querySelector(".botonTitulo");

boton.addEventListener('click', ()=>{
    body.style.backgroundcolor = "black";
    fetch("/validar", {
        method: 'POST',
        headers: {'Content-Type' : 'application/json'},
        body: JSON.stringify({titulo: titulo.textContent})
    })
    .then(res => res.json())
    .then(data => {console.log("datos almacenados correctamente")
        if(data.respuesta == "que grande que sos"){
        window.location.href = "index.html"
    }
    else{
        titulo.textContent = "sos boludo o que";
    }
    })
    .catch(err => console.error(err));
})

app.post("/titulo", (req, res) => {
    const contenidoTitulo = req.body.titulo;
    console.log("Título recibido:", contenidoTitulo);
    res.json({ respuesta: "Título recibido correctamente" });
});