const router = require('express').Router()
const { PrismaClient } = require('@prisma/client')
const auth = require('../middleware/auth')

const prisma = new PrismaClient()

router.get('/', auth, async (req, res) => {
  try {
    const orders = await prisma.order.findMany({ orderBy: { createdAt: 'asc' } })

    const byMonth = {}
    orders.forEach(o => {
      const key = new Date(o.createdAt).toLocaleDateString('fr-FR', { month: 'short', year: '2-digit' })
      if (!byMonth[key]) byMonth[key] = { month: key, commandes: 0, revenus: 0 }
      byMonth[key].commandes++
      if (o.status !== 'CANCELLED') byMonth[key].revenus += o.total
    })

    const byStatus = {}
    orders.forEach(o => {
      byStatus[o.status] = (byStatus[o.status] || 0) + 1
    })

    res.json({
      monthlyData: Object.values(byMonth).slice(-12),
      statusData: Object.entries(byStatus).map(([name, value]) => ({ name, value })),
      totalRevenue: orders.filter(o => o.status !== 'CANCELLED').reduce((s, o) => s + o.total, 0),
      totalOrders: orders.length,
    })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router
