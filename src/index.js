const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { PrismaClient } = require('@prisma/client');

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'API de Inventarios funcionando' });
});

app.get('/products', async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener productos' });
  }
});

app.post('/products', async (req, res) => {
  try {
    const { name, sku, category, stock, minStock } = req.body;
    const product = await prisma.product.create({
      data: {
        name,
        sku: sku.toUpperCase(),
        category,
        stock: Number(stock) || 0,
        minStock: Number(minStock) || 5,
      },
    });
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ error: 'Error al crear producto (verifica si el SKU ya existe)' });
  }
});

app.put('/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, sku, category, stock, minStock } = req.body;
    const product = await prisma.product.update({
      where: { id },
      data: {
        name,
        sku: sku ? sku.toUpperCase() : undefined,
        category,
        stock: stock !== undefined ? Number(stock) : undefined,
        minStock: minStock !== undefined ? Number(minStock) : undefined,
      },
    });
    res.json(product);
  } catch (error) {
    res.status(404).json({ error: 'Producto no encontrado o error al actualizar' });
  }
});

// Eliminar producto
app.delete('/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.product.delete({ where: { id } });
    res.json({ message: 'Producto eliminado' });
  } catch (error) {
    res.status(404).json({ error: 'Producto no encontrado' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});