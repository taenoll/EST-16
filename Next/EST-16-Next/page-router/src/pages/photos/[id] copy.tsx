// 연습 해본다고 해본 건데 음.....,,.
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { fetchPhotoById } from "@/utils/photos";
import type { Photo } from "@/types/photo";
import Head from "next/head";
import Image from "next/image";

function Detail() {
  const router = useRouter();

  const [photo, setPhoto] = useState<Photo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!router.isReady) return;

    const id = router.query.id;

    if (typeof id !== "string") return;

    setLoading(true);
    setPhoto(null);
    setError("");

    fetchPhotoById(id)
      .then(setPhoto)
      .catch(() => setError("사진을 불러오지 못했습니다."))
      .finally(() => setLoading(false));

  }, [router.isReady, router.query.id]);

  if (loading) {
    return <p className="p-4">사진 불러오는 중...</p>;
  }

  if (error) {
    return <p className="p-4">{error}</p>;
  }

  if (!photo) {
    return <p className="p-4">사진을 찾을 수 없습니다.</p>;
  }

  return (
    <>
      <Head>
        <title>VISTA | {photo.author}</title>
      </Head>

      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">
          작가 : {photo.author}
        </h1>

        <Image
          src={photo.download_url}
          alt={photo.author}
          width={photo.width}
          height={photo.height}
          className="w-full h-auto"
          sizes="100vw"
        />

        <p className="mt-4">
          사진 ID : {photo.id}
        </p>

        <p>
          원본 크기 : {photo.width} × {photo.height}
        </p>
      </div>
    </>
  );
}

export default Detail;
