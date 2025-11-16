import { prisma } from "@/lib/prismaClient" 

export async function getPosts() { 
  return await prisma.post.findMany({ 
    where: { published: true },
    include: { 
        author: { 
            select: { name: true 

            } 
        } 
    }, 
    orderBy: { createdAt: 'desc' }
  }) 
}

//DBから一記事分の情報を取得＜5-59
export async function getPost(id: string) { 
  return await prisma.post.findUnique({ 
    where: { id }, 
    include: { author:
      {
        select: { 
          name: true, 
        }, 
      },
    },
  })
}

//記事の検索クエリ＜5-62
export async function searchPosts(search: string){ 
  // 全角スペースを半角スペースに変換しつつスペースで分割 (空文字などを除外) 
  const decodedSearch = decodeURIComponent(search)
  // replaceで半角スペースに変換
  const normalizedSearch = decodedSearch.replace(/[\s　]+/g, ' ').trim() 
  const searchWords = normalizedSearch.split(' ').filter(Boolean) 
  const filters = searchWords.map( word =>({ 
    OR: [
      { title: { contains: word }},
      { content: { contains: word }},
    ] 
  })) 
  return await prisma.post.findMany({
    // titleとcontentの条件に値が入っているものを複数ANDで繋げてくれる
    where: { AND: filters },
    include: { 
        author: { 
            select: { name: true 

            } 
        } 
    }, 
    orderBy: {
      createdAt: 'desc'
    } 
  })}