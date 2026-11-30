const reciboService = require('../services/reciboService');

const create = async (req, res) => {
  console.log('=== RECIBO REQUEST BODY ===');
  console.log(JSON.stringify(req.body, null, 2));
  console.log('=== FIN RECIBO REQUEST BODY ===');

  try {
    const codigo = await reciboService.create(req.body, req.idPersonal);
    res.status(201).json({ mensaje: 'Recibo creado exitosamente', codigo });
  } catch (err) {
    if (err.message.includes('Faltan datos obligatorios')) {
      return res.status(400).json({ error: err.message });
    }
    console.error('Error al crear recibo:', err);
    res.status(500).json({ error: 'Error al procesar recibo', detalles: err.message });
  }
};

const getAll = async (req, res) => {
  try {
    const recibos = await reciboService.getAll();
    res.status(200).json({ recibos });
  } catch (error) {
    console.error('Error al obtener recibos:', error);
    res.status(500).json({ error: 'Error al obtener recibos', detalles: error.message });
  }
};

const getImpuestosPorRazon = async (req, res) => {
  try {
    const results = await reciboService.getImpuestosPorRazon(
      req.query.idRazonSocial,
      req.query.desde,
      req.query.hasta
    );
    res.json(results);
  } catch (error) {
    if (error.message.includes('Faltan datos: idRazonSocial, desde o hasta')) {
      return res.status(400).json({ error: error.message });
    }
    console.error('Error al obtener los impuestos por razón social y fechas:', error);
    res.status(500).json({ error: 'Error al obtener datos' });
  }
};

const getImpuestosPorFecha = async (req, res) => {
  try {
    const results = await reciboService.getImpuestosPorFecha(req.query.desde, req.query.hasta);
    res.json(results);
  } catch (error) {
    if (error.message.includes('Faltan datos: desde o hasta')) {
      return res.status(400).json({ error: error.message });
    }
    console.error('Error al obtener los impuestos por fechas:', error);
    res.status(500).json({ error: 'Error al obtener datos' });
  }
};

const filtrar = async (req, res) => {
  try {
    const result = await reciboService.filtrar(req.query.desde, req.query.hasta);
    res.status(200).json(result);
  } catch (error) {
    if (error.message.includes('Faltan las fechas desde y hasta')) {
      return res.status(400).json({ error: error.message });
    }
    console.error('Error al filtrar recibos:', error);
    res.status(500).json({
      error: 'Error al filtrar recibos',
      detalles: error.message,
    });
  }
};

const getById = async (req, res) => {
  try {
    const recibo = await reciboService.getById(req.params.codigo);
    res.json(recibo);
  } catch (error) {
    if (error.message.includes('Recibo no encontrado')) {
      return res.status(404).json({ error: error.message });
    }
    console.error('Error al obtener recibo:', error);
    res.status(500).json({ error: 'Error al obtener recibo', detalles: error.message });
  }
};

const update = async (req, res) => {
  try {
    const resultado = await reciboService.update(req.params.codigo, req.body, req.idPersonal);
    res.json({
      mensaje: 'Recibo actualizado exitosamente',
      codigo: resultado.codigo,
    });
  } catch (error) {
    if (error.message.includes('Faltan datos obligatorios')) {
      return res.status(400).json({ error: error.message });
    }
    if (error.message.includes('Recibo no encontrado')) {
      return res.status(404).json({ error: error.message });
    }
    console.error('Error al actualizar recibo:', error);
    res.status(500).json({ error: 'Error al actualizar recibo', detalles: error.message });
  }
};

module.exports = {
  create,
  getAll,
  getImpuestosPorRazon,
  getImpuestosPorFecha,
  filtrar,
  getById,
  update,
};
