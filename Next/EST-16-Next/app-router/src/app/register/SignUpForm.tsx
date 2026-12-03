import { createUser } from "@/actions/createUser"
import { useActionState } from "react"


function SignUpForm() {

  const [ state, formAction, isPending ] = useActionState(createUser, null);
  
  return (
    <form action={formAction}>
      <div>
        <label>
          이메일 : 
          <input type="email" className="border-b m-2"/>
        </label>
      </div>
      <div>
        <label>
          비밀번호 : 
          <input type="password" className="border-b m-2"/>
        </label>
      </div>
      { state?.message && <p className="text-red-400 mt-4">{state.message}</p>}
      <button type="submit" className="w-full bg-emerald-700 px-3 py-1 rounded mt-10 text-white font-bold">
        {isPending ? '가입 중....' : '회원가입'}
      </button>
    </form>
  )
}
export default SignUpForm