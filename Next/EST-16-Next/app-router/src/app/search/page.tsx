import type { Metadata } from "next"
import SearchForm from "./SearchForm"
import { fetchPhotoById, fetchPhotos } from "@/utils/photos";
import Link from "next/link";
import Image from "next/image";




export const metadata:Metadata = {
  title: 'VISTA | Search'
}


async function SearchResult ({searchParams}: Pick<PageProps<'/search'>,'searchParams'>) {
  const { q:raw } = await searchParams; // Promise 
  const q = typeof raw === 'string' ? raw.trim() : '';

  const list = await fetchPhotos();
  const result = q ? list.filter((p)=> p.author.toLowerCase().includes(q.toLowerCase())) : []

  return (
    <div className="px-4">
      {
        q && (
          <p>
            <b>{q}</b> 검색 결과 : {result.length}건
          </p>
        )
      }
      <ul className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
        <li>
          <Link href={''}>
            <Image 

            />
          </Link>
          <span>Photo by {p.author}</span>
        </li>
      </ul>
    </div>

  )

}






function page() {
  return (
    <>
      <SearchForm />
      <SearchResult />
    </>
  )
}
export default page