const express = require('express');
const mysql = require('mysql');
const path = require('path');

process.on("uncaughtException", err => {
    console.error("ERROR NO CAPTURADO:", err);
});

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

let conexion = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "crud"
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public/login.html"));
});

    app.post("/validar", function(req, res){
        const usuario = req.body.username;
        const contrasena = req.body.contra;
        console.log("contraseña" + contrasena);

        let validarCredenciales = `select *from cuenta where user = "${usuario}" AND password = "${contrasena}"`;
        console.log(validarCredenciales);
        conexion.query(validarCredenciales, (err, resultado) => {
            if(err){
                console.error(err);
                return res.json({respuesta: "ERROR"});

            }
            else{
                console.log("Resultado de la consulta:", resultado);
            }
            if(resultado.length > 0){
                console.log("bienvenido capo");
                res.json({
  respuesta: "OK",
  user: resultado[0].user,
  idCuenta: resultado[0].id   // 👈 importante
});


            }
            else{
                console.log("credenciales incorrectas");
                res.json({respuesta: "sos boludo o que"});
            }
        });
    });

    app.post("/titulo", (req, res) => {
    const contenidoTitulo = req.body.titulo;
    console.log("Título recibido:", contenidoTitulo);
    res.json({ respuesta: "Título recibido correctamente" });
});

app.post("/registro", function(req, res){
        const usuario = req.body.usern;
        const password = req.body.contras;

        let validarCredenciales = `select *from cuenta where user = "${usuario}"`;
        console.log(validarCredenciales);
        conexion.query(validarCredenciales, (err, resultado) => {
            if(err){
                throw err;
            }else{
            if(resultado.length > 0){
                console.log("USUARIO REPETIDO");
                res.json({respuesta: "MAL"});
            }
            else{
                let insertarUsuario = `INSERT INTO CUENTA (user, password) VALUES ("${usuario}", "${password}");`;
                conexion.query(insertarUsuario, (err, resu) => {
                    if(err){
                        throw err;
                    }
                    else{
                        console.log("ERROR AL INSERTAR UN NUEVO USER");
                        res.json({res: "BIEN"});
                    }
                })
            }
        }
        });
    });

console.log("si funciona");
app.post("/enviarD", function (req, res) {
  const { con, nom, aco, aco2, usuario, idCuenta } = req.body;
    console.log("este es el usuario:");
  console.log(req.body.usuario);

const query = `
INSERT INTO ASISTENCIA (asistencia, nombre, acompanantes, acompanantes2, usuario, idCuenta)
VALUES (?, ?, ?, ?, ?, ?)
ON DUPLICATE KEY UPDATE
  asistencia = ?,
  nombre = ?,
  acompanantes = ?,
  acompanantes2 = ?,
  usuario = ?;
`;

console.log("VALORES QUE SE MANDAN A MYSQL:", con, nom, aco, aco2, idCuenta, usuario);

  conexion.query(query, [
    con, nom, aco, aco2, usuario, idCuenta,
    con, nom, aco, aco2, usuario
  ], (err) => {
    if (err) {
      console.error(err);
      return res.json({ respuesta: "ERROR" });
    }

    res.json({ respuesta: "DATOS BIEN" });
  });
});



app.post("/verificarConfirmacion", (req, res) => {
  const id = req.body.idCuenta;

  const query = "SELECT * FROM ASISTENCIA WHERE idCuenta = ?";
  conexion.query(query, [id], (err, result) => {
    if (err) return res.status(500).json({ respuesta: "ERROR" });

    if (result.length > 0) {
      res.json({ respuesta: "EXISTE", datos: result[0] });
    } else {
      res.json({ respuesta: "NO_EXISTE" });
    }
  });
});



app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});