const mongoose = require('mongoose');

const PlagaSchema = new mongoose.Schema({
  tipo: {
    type: String,
    required: true,
    enum: ['Pulgón', 'Araña roja', 'Mosca blanca', 'Orugas', 'Hongo']
  },
  intensidad: {
    type: String,
    required: true,
    enum: ['Baja', 'Media', 'Alta']
  },
  cultivo: {
    type: String,
    required: true
  },
  fecha: {
    type: Date,
    default: Date.now
  },
  notas: String,
  usuario: String
}, { timestamps: true });

module.exports = mongoose.model('Plaga', PlagaSchema);
