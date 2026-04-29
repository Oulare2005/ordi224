const router = require('express').Router()
const { PrismaClient } = require('@prisma/client')
const auth = require('../middleware/auth')

const prisma = new PrismaClient()

router.post('/', async (req, res) => {
  try {
    const { customerName, phone, email, note, items } = req.body
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

    const order = await prisma.order.create({
      data: {
        customerName, phone, email, note, total,
        items: {
          create: items.map(item => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price
          }))
        }
      },
      include: { items: { include: { product: true } } }
    })

    for (const item of items) {
      await prisma.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: item.quantity } }
      })
    }

    res.status(201).json(order)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

router.get('/track/:id', async (req, res) => {
  try {
    const order = await prisma.order.findUnique({
      where: { id: Number(req.params.id) },
      select: {
        id: true, customerName: true, status: true, total: true, createdAt: true,
        items: { select: { id: true, quantity: true, price: true, product: { select: { name: true } } } }
      }
    })
    if (!order) return res.status(404).json({ message: 'Commande introuvable' })
    res.json(order)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.get('/', auth, async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      include: { items: { include: { product: true } } },
      orderBy: { createdAt: 'desc' }
    })
    res.json(orders)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.put('/:id/status', auth, async (req, res) => {
  try {
    const order = await prisma.order.update({
      where: { id: Number(req.params.id) },
      data: { status: req.body.status }
    })
    res.json(order)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

module.exports = router
