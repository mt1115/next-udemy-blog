import Link from "next/link"
import { Button } from "@/components/ui/button"
import SearchBox from "@/components/post/SearchBox"
//以下はshadcnのドキュメントページからコピペ＜5-54
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"

export default function PublicHeader() {
  return (
    <div>
      <header className="border-b bg-blue-200">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <NavigationMenu>
                <NavigationMenuLink asChild>
                    <Link href="/dashboard" className="font-bold text-xl"> 管理ページ </Link>
                </NavigationMenuLink>
            </NavigationMenu>
            <div className="flex items-center gap-4">
                {/* SearchBox.tsxに切り出す前。Inputのインポート必要＜5-62
                <Input
                    placeholder="記事を検索…"
                    className="w-[200px] lg:w-[300px]"
                /> */}
                <SearchBox />
                <Button variant="outline" asChild>
                    <Link href="/login">
                        ログイン
                    </Link>
                </Button>
                <Button>
                    <Link href="/register">
                        登録
                    </Link>
                </Button>
            </div>
        </div>
      </header>
    </div>
  )
}
