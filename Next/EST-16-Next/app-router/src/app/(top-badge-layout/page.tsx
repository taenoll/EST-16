import { getRandomPhotos } from "@/utils/photos"
import type { Metadata } from "next"
import Image from "next/image"

export const metadata:Metadata = {
  title: 'VISTA | Main'
}

async function Page() {

  const data = await getRandomPhotos()
  
  return (
    <div className="pb-10">
      <h1 className="text-center p-10">
        <strong className="text-3xl">VISTA에서</strong>
        <span className="block">다양한 작가들의</span>
        <span>사진들을 만나보세요.</span>
      </h1>
      <ul className="flex flex-col gap-20 p-3 items-center">
        {
          data.map((url, i)=>(
            <li key={url + i} className="photo-item">
              <Image 
                src={url}
                alt="여러분들은 꼭 쓰세요"
                width={400}
                height={300}
                loading={ i < 3 ? 'eager' : 'lazy'}
              />
            </li>
          ))
        }
      </ul>
    </div>
  )
}
export default Page