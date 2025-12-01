// server.js (fragmento)
const express = require("express");
const cors = require("cors");
const { connectDB } = require("./config/db");
const api = require("./api");

const app = express();
app.use(cors());
app.use(express.json());

// rutas
app.use("/api", api);

const PORT = process.env.PORT || 4100;

connectDB()
  .catch((err) => {
    console.error("Error conectando a MongoDB:", err);
    console.warn("➡️ Sigo sin DB (solo endpoints que no dependan de Mongo).");
  })
  .finally(() => {
    app.listen(PORT, () =>
      console.log(`Servidor corriendo en el puerto ${PORT}`)
    );
  });

// require("dotenv").config();
// const path = require("path");
// const express = require("express");
// const bodyParser = require("body-parser");
// const cors = require("cors");
// const helmet = require("helmet");
// const rateLimit = require("express-rate-limit");
// const connectDB = require("./config/db");
// const apiRoutes = require("./api/index");

// const app = express();

// app.set("trust proxy", process.env.NODE_ENV === "production");

// connectDB();

// app.use(cors());
// app.use(helmet());
// app.use(bodyParser.json());

// app.use("/images", express.static("public/images"));
// app.use(express.static(path.join(__dirname, "public")));
// app.use("/fonts", express.static(path.join(__dirname, "public/fonts")));

// const limiter = rateLimit({
//   windowMs: 15 * 60 * 1000, // 15 minutos
//   max: 100, // Máximo 100 solicitudes por IP
//   message: "Demasiadas solicitudes desde esta IP, intenta de nuevo más tarde.",
// });
// app.use(limiter);

// // Rutas API
// app.use("/api", apiRoutes);

// // Iniciar servidor
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Servidor corriendo en el puerto ${PORT}`));
