import mongoose from 'mongoose'
import dotenv from 'dotenv'
import User from './models/User.js'
import Manga from './models/Manga.js'

dotenv.config()

const samplePages = [
    "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=800&h=1200&fit=crop",
    "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=800&h=1200&fit=crop",
    "https://images.unsplash.com/photo-1560807707-8cc77767d783?w=800&h=1200&fit=crop",
    "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&h=1200&fit=crop",
    "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&h=1200&fit=crop"
]

function generatePages(count) {
    const pages = []
    for (let i = 0; i < count; i++) {
        pages.push(samplePages[i % samplePages.length])
    }
    return pages
}

const sampleManga = [
    {
        title: "Dragon's Awakening",
        author: "Takeshi Yamamoto",
        description: "In a world where dragons once ruled, a young warrior discovers he has the power to awaken the ancient beasts. As dark forces threaten to destroy everything he loves, he must master his newfound abilities and unite the kingdoms against an enemy that has waited millennia for revenge.",
        cover: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&h=600&fit=crop",
        genres: ["Action", "Fantasy", "Adventure"],
        status: "Ongoing",
        featured: true,
        chapters: [
            { number: 1, title: "The Awakening", pages: generatePages(8), date: new Date("2024-01-15") },
            { number: 2, title: "First Flight", pages: generatePages(10), date: new Date("2024-01-22") },
            { number: 3, title: "The Ancient Temple", pages: generatePages(12), date: new Date("2024-01-29") }
        ]
    },
    {
        title: "Cyber Samurai",
        author: "Yuki Tanaka",
        description: "Neo Tokyo, 2089. In a world where humans and machines have merged, one ronin fights to protect the last remnants of humanity. Armed with a plasma katana and ancient code of honor, he must face corporate armies and rogue AIs.",
        cover: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=600&fit=crop",
        genres: ["Sci-Fi", "Action", "Thriller"],
        status: "Ongoing",
        featured: true,
        chapters: [
            { number: 1, title: "Neon Nights", pages: generatePages(15), date: new Date("2024-02-01") },
            { number: 2, title: "Digital Ronin", pages: generatePages(14), date: new Date("2024-02-08") }
        ]
    },
    {
        title: "Moonlit Academy",
        author: "Sakura Mori",
        description: "When ordinary student Hana transfers to a prestigious academy, she discovers it's actually a school for supernatural beings. Navigating romance, friendship, and magical mishaps, she uncovers a conspiracy that threatens both the human and spirit worlds.",
        cover: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&h=600&fit=crop",
        genres: ["Romance", "Supernatural", "Comedy"],
        status: "Ongoing",
        featured: false,
        chapters: [
            { number: 1, title: "New Student", pages: generatePages(10), date: new Date("2024-01-10") },
            { number: 2, title: "Secret Revealed", pages: generatePages(11), date: new Date("2024-01-17") },
            { number: 3, title: "The Festival", pages: generatePages(13), date: new Date("2024-01-24") },
            { number: 4, title: "Moonlit Confession", pages: generatePages(12), date: new Date("2024-01-31") }
        ]
    },
    {
        title: "Blade of the Wind",
        author: "Kenji Hayashi",
        description: "A wandering swordsman travels through feudal Japan, seeking redemption for his past sins. Each encounter teaches him about honor, sacrifice, and the true meaning of strength.",
        cover: "https://images.unsplash.com/photo-1528164344705-47542687000d?w=400&h=600&fit=crop",
        genres: ["Action", "Drama", "Adventure"],
        status: "Completed",
        featured: true,
        chapters: [
            { number: 1, title: "The Ronin's Path", pages: generatePages(12), date: new Date("2023-06-01") },
            { number: 2, title: "Village Under Siege", pages: generatePages(14), date: new Date("2023-06-08") }
        ]
    },
    {
        title: "Starbound Chef",
        author: "Mika Yoshida",
        description: "On a spaceship traveling to distant galaxies, a young chef dreams of creating dishes that bring together alien species. Cooking competitions, intergalactic ingredients, and unexpected friendships await!",
        cover: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400&h=600&fit=crop",
        genres: ["Comedy", "Sci-Fi", "Slice of Life"],
        status: "Ongoing",
        featured: false,
        chapters: [
            { number: 1, title: "First Course", pages: generatePages(9), date: new Date("2024-02-10") }
        ]
    },
    {
        title: "Phantom Thief Luna",
        author: "Rei Nakamura",
        description: "By day, she's an ordinary high school student. By night, she's the legendary Phantom Thief Luna, stealing from corrupt corporations to give to the poor. But when a detective gets too close to the truth, her double life becomes increasingly dangerous.",
        cover: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&h=600&fit=crop",
        genres: ["Thriller", "Action", "Drama"],
        status: "Hiatus",
        featured: false,
        chapters: [
            { number: 1, title: "Moonrise", pages: generatePages(11), date: new Date("2023-11-01") },
            { number: 2, title: "The Heist", pages: generatePages(13), date: new Date("2023-11-08") }
        ]
    }
]

async function seed() {
    try {
        console.log('🌱 Connecting to MongoDB...')
        await mongoose.connect(process.env.MONGODB_URI)
        console.log('✅ Connected to MongoDB')

        // Clear existing data
        console.log('🗑️  Clearing existing data...')
        await User.deleteMany({})
        await Manga.deleteMany({})

        // Create admin user
        console.log('👤 Creating admin user...')
        const admin = new User({
            username: 'admin',
            password: 'admin',
            role: 'admin'
        })
        await admin.save()
        console.log('   Admin created (username: admin, password: admin)')

        // Create sample manga
        console.log('📚 Creating sample manga...')
        for (const manga of sampleManga) {
            await Manga.create(manga)
            console.log(`   Created: ${manga.title}`)
        }

        console.log('')
        console.log('✅ Database seeded successfully!')
        console.log('')
        console.log('📊 Summary:')
        console.log(`   - 1 admin user created`)
        console.log(`   - ${sampleManga.length} manga created`)
        console.log('')
        console.log('🚀 You can now run the server with: npm run dev')

        process.exit(0)
    } catch (error) {
        console.error('❌ Seeding error:', error.message)
        process.exit(1)
    }
}

seed()
