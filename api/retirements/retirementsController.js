const Retirement = require("./retirementsModel");
const mongoose = require("mongoose");

exports.createRetirement = async (req, res) => {
  try {
    const { project, paymentId, selectedVintage, order, walletAddress } =
      req.body;

    if (!order) {
      return res.status(400).json({ message: "No se recibió la orden." });
    }

    if (!project || !paymentId) {
      return res.status(400).json({ message: "Faltan datos requeridos." });
    }

    const existingRetirement = await Retirement.findOne({ payment: paymentId });
    if (existingRetirement) {
      return res.status(200).json({
        message: "Ya existe un registro de retirement para este pago.",
        retirement: existingRetirement,
      });
    }

    const retirement = await Retirement.create({
      project: { ...project, selectedVintage: selectedVintage },
      payment: paymentId,
      order: order.order,
      quote: order.quote,
      walletAddress: walletAddress,
    });

    res.status(201).json({
      message: "Registro de retirement creado correctamente.",
      retirement,
    });
  } catch (error) {
    console.error("Error al crear el registro de retirement:", error);
    res.status(500).json({ message: "Error interno del servidor." });
  }
};

exports.getRetirementsList = async (req, res) => {
  try {
    const { walletAddress } = req.query;

    const localRetirements = await Retirement.find({
      walletAddress: walletAddress,
    });

    res.status(200).json({
      local: localRetirements,
    });
  } catch (error) {
    console.error("Error fetching retirements:", error);
    res.status(500).json({ message: "Error fetching retirements" });
  }
};

exports.getRetirementDetail = async (req, res) => {
  try {
    const { id, walletAddress } = req.params;

    const localRetirement = await Retirement.find({
      walletAddress: walletAddress,
      _id: id,
    });

    res.status(200).json({
      retirement: localRetirement[0],
      retirementId: localRetirement[0]._id,
    });
  } catch (error) {
    console.error("Error fetching retirement detail:", error);
    res.status(500).json({ message: "Error fetching retirement detail" });
  }
};

exports.getRetirementByPaymentId = async (req, res) => {
  try {
    const { paymentId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(paymentId)) {
      return res
        .status(400)
        .json({ message: "paymentId no es un ObjectId válido" });
    }

    const objectId = new mongoose.Types.ObjectId(paymentId);
    const retirement = await Retirement.findOne({ payment: objectId });

    res.status(200).json({ retirement });
  } catch (error) {
    console.error("Error fetching retirement by payment ID:", error);
    res
      .status(500)
      .json({ message: "Error fetching retirement by payment ID" });
  }
};
