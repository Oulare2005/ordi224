const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function main() {
  const adminCount = await prisma.admin.count()
  if (adminCount === 0) {
    const hashed = await bcrypt.hash('ordi224admin', 10)
    await prisma.admin.create({ data: { username: 'admin', password: hashed } })
    console.log('Admin créé — user: admin / pass: ordi224admin')
  }

  const productCount = await prisma.product.count()
  if (productCount === 0) {
    await prisma.product.createMany({
      data: [
        {
          name: 'PC Gaming RGB Noir',
          description: 'Tour gaming haute performance avec éclairage RGB bleu. Ventilation optimisée, panneau vitré latéral. Idéal pour les joueurs exigeants.',
          price: 15000000,
          image: '/uploads/1.jpeg',
          category: 'PC Gaming',
          stock: 5,
          featured: true
        },
        {
          name: 'Laptop Pro Néon',
          description: 'Ordinateur portable au design moderne avec éclairage LED. Écran haute résolution, parfait pour les créatifs et professionnels.',
          price: 8000000,
          image: '/uploads/2.jpeg',
          category: 'Laptop',
          stock: 8,
          featured: false
        },
        {
          name: 'ALTYK Slim 15"',
          description: 'Laptop ultraléger ALTYK, écran 15 pouces Full HD, design épuré et élégant. Idéal pour les déplacements professionnels.',
          price: 12000000,
          image: '/uploads/3.jpeg',
          category: 'Laptop',
          stock: 6,
          featured: true
        },
        {
          name: 'PC Gaming RGB Blanc',
          description: 'Tour gaming premium boîtier blanc avec éclairage RGB multicolore. GPU GeForce RTX inclus, refroidissement liquide intégré.',
          price: 18000000,
          image: '/uploads/4.jpeg',
          category: 'PC Gaming',
          stock: 3,
          featured: true
        },
        {
          name: 'PC Bureau Classique',
          description: 'Ordinateur de bureau complet avec moniteur 24", clavier et souris. Fiable et performant pour usage quotidien.',
          price: 6000000,
          image: '/uploads/5.jpeg',
          category: 'PC Bureau',
          stock: 10,
          featured: false
        },
        {
          name: 'Pack Gaming Complet',
          description: 'Pack gaming all-in-one : tour RGB, moniteur 24", clavier mécanique RGB, casque audio et tapis de souris XXL.',
          price: 22000000,
          image: '/uploads/6.jpeg',
          category: 'PC Gaming',
          stock: 2,
          featured: true
        },
        {
          name: 'ASUS VivoBook 15',
          description: 'Laptop ASUS VivoBook 15 pouces finition argent premium. Léger, élégant, parfait pour étudiants et professionnels.',
          price: 10000000,
          image: '/uploads/7.jpeg',
          category: 'Laptop',
          stock: 7,
          featured: false
        },
        {
          name: 'ALTYK Pro 16"',
          description: 'Laptop ALTYK Pro 16 pouces, grand écran immersif, clavier rétroéclairé. Performance et style au rendez-vous.',
          price: 14000000,
          image: '/uploads/8.jpeg',
          category: 'Laptop',
          stock: 4,
          featured: false
        }
      ]
    })
    console.log('8 produits créés')
  }

  console.log('Seed terminé !')
}

main().catch(console.error).finally(() => prisma.$disconnect())
