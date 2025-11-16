'use client' 
import { Input } from '@/components/ui/input' 
import { useState, useEffect } from 'react' //reacフック使用
import { useRouter } from 'next/navigation' 

export default function SearchBox() { 
    const [search, setSearch] = useState(''); 
    const [debouncedSearch, setDebouncedSearch] = useState('') 
    const router = useRouter(); //リダイレクト用

    // デバウンス (高頻度に呼び出されるのを防ぐため500ms後に実行 
    useEffect(() => { //useeffectは引数をコールバックで書く必要がある
      const timer = setTimeout(() => { 
        setDebouncedSearch(search); 
      }, 500); 
      return () => clearTimeout(timer); //設定されたらタイマーが切れる
    }, [search]);

    // debouncedSearch が更新されたときに検索を実行 
    useEffect(() => { 
        if (debouncedSearch.trim()) { 
        router.push(`/?search=${debouncedSearch.trim()}`); 
        } else { router.push('/'); } // スペースだけを入力した場合は/にリダイレクト
    }, [debouncedSearch, router]); 
    return ( 
        <> 
        <Input  
            placeholder="記事を検索..."  
            className="w-[200px] lg:w-[300px]" 
            value={search} //入力された情報を保持
            onChange={(e)=> setSearch(e.target.value)} 
        /></>)
}