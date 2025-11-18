import { prisma } from '@/lib/prismaClient';

export async function getOwnPosts(userId: string) { 
    return await prisma.post.findMany({ 
        where: { 
            authorId: userId 
        }, 
        select: { 
            id: true, 
            title: true, 
            published: true, 
            updatedAt: true, 
        }, 
        orderBy: { updatedAt: "desc" }, 
    })
}

export async function getOwnPost(userId: string, postId: string) { 
    return await prisma.post.findFirst({ 
        where: { 
            AND: [ 
                { authorId: userId }, //テーブルの列: 引数の値
                { id: postId } 
            ] 
        }, 
        select: { 
            id: true, 
            title: true, 
            content: true, 
            topImage: true,
            author: true,
            published: true, 
            createdAt: true,
            updatedAt: true, 
        }
    })
}