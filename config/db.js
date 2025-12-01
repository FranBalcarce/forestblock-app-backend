// config/db.js
const mongoose = require("mongoose");

async function connectDB() {
  const uri = process.env.MONGO_URI || process.env.MONGODB_URI;

  if (!uri) {
    console.warn(
      "⚠️ No hay MONGO_URI. Continuo sin base de datos (modo local)."
    );
    return; // No tiramos error: arrancamos sin DB
  }

  await mongoose.connect(uri, {
    // opcional: dbName: process.env.MONGO_DB || 'forestblock',
  });

  console.log("✅ MongoDB conectado");
}

module.exports = { connectDB, mongoose };

// const mongoose = require("mongoose");

// const connectDB = async () => {
//   try {
//     await mongoose.connect(process.env.MONGO_URI);
//     console.log("Conexión exitosa a MongoDB");
//   } catch (err) {
//     console.error("Error conectando a MongoDB:", err);
//     process.exit(1);
//   }
// };

// module.exports = connectDB;
