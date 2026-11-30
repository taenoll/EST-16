
import { useRouter } from "next/router";

function Detail (){

  const router = useRouter();

  return (
    <div>디테일 페이지: {router.query.id}</div>
  )
}

export default Detail;
