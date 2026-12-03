
import Link from "next/link";
import { usePathname } from "next/navigation";


function Header() {

  
  // const { pathname } = useRouter();
  const pathname = usePathname();

  return (
    <header className="bg-white text-slate-600 flex justify-between px-4 py-2 items-center">
      <h1>
        <Link href="/">🤡</Link>
      </h1>
      <nav>
        <h2 className="sr-only">메인 메뉴</h2>
        
      </nav >
    </header>
  )
}
export default Header