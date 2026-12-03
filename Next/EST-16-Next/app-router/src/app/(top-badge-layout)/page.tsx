import { getRandomPhotos } from "@/utils/photos"
import type { Metadata } from "next"
import PhotoList from "./PhotoList"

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
      <PhotoList urls={data} />
    </div>
  )
}
export default Page
