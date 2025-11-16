export type Post = { 
    id: string 
    title: string 
    content: string 
    topImage: string | null 
    createdAt: Date 
    author: { 
      name: string 
   } 
} 

// props用に分かりやすくするため用意
export type PostCardProps = { post: Post }