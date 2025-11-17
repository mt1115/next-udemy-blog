//src/app直下のpage.tsxを消し、これを作成することで、トップページがこの画面になるようにする
import { getPosts, searchPosts } from "@/lib/post"
import PostCard from "@/components/post/PostCard"
// import { Post } from "@/types/post"

type SearchParams = {
  search? : string
}

export default async function PostPage(
    {searchParams}: {searchParams: Promise<SearchParams>}) { //DBからPostsを取得する＜4-58
    const resolvedSearchParams = await searchParams 
    const query = resolvedSearchParams.search || '' //そのままsearchParams.search とは書けない＜5-63

    // const posts = await getPosts() as Post[] //全ての記事一覧を取得すればいい場合
    const posts = query //検索キーワードがあったら検索して取得する場合
    ? await searchPosts(query) 
    : await getPosts()

    return (
    <>
    <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => ( 
                <PostCard key={post.id} post={post} /> 
            ))}
        </div>
    </div>
    </>
  )
}
