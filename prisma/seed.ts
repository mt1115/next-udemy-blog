// prisma.対象テーブル名.メソッド のように記述 
// import { PrismaClient } from '../src/generated/prisma' 
// import { PrismaClient } from '../src/lib/prisma' 
import { PrismaClient } from '@prisma/client' 
import * as bcrypt from 'bcryptjs' // 暗号化用ライブラリ

const prisma = new PrismaClient() // インスタンスを読み込む

async function main() { 
    // テーブルをクリーンアップ
    await prisma.post.deleteMany() 
    await prisma.user.deleteMany() 
    const hashedPassword = await bcrypt.hash('password123', 12) // bcrypt暗号化 
    const dummyImages = [ 
        'https://picsum.photos/seed/post1/600/400', // ダミー画像 
        'https://picsum.photos/seed/post2/600/400' 
    ]

    // ユーザー作成 
    const user = await prisma.user.create({ 
        data: { 
            email: 'test@example.com', 
            name: 'Test User', 
            password: hashedPassword, 
            posts: { 
                create: [ 
                    { 
                        title: 'はじめてのブログ投稿', 
                        content: 'これは最初のブログ投稿です。Next.jsとPrismaでブログを作成しています。', 
                        topImage: dummyImages[0], 
                        published: true, 
                    }, 
                    { 
                        title: '2番目の投稿', 
                        content: 'ブログの機能を少しずつ追加していきます。認証機能やダッシュボードなども実装予定です。', 
                        topImage: dummyImages[1], 
                        published: true, 
                    }  
                ] 
            } 
        } 
    }) 
  console.log({ user }) 
} 


    
main()
    .catch((e) => { 
        console.error(e)
        process.exit(1) // プロセスを止める
    })
    .finally(async () => {
        await prisma.$disconnect() // DB接続を切る
    }) 
