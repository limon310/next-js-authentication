import { RiNextjsLine } from "react-icons/ri";
import { FaReact } from "react-icons/fa";
import { IoShieldCheckmarkSharp } from "react-icons/io5";
import { SiMongodb } from "react-icons/si";
import Link from "next/link";
import LoginButton from "@/components/button/LoginButton";
import UserCard from "@/components/card/UserCard";
import { getServerSession } from "next-auth";
// import { authOptions } from "./api/auth/[...nextauth]/route";
import AuthButton from "@/components/AuthButton";
import { authOptions } from "@/lib/authOptions";
export default async function Home () {
  const session = await getServerSession(authOptions);
  return (
    <div className="min-h-screen relative flex flex-col justify-center items-center gap-5 ">
      <UserCard></UserCard>
      <div className=" flex gap-5 space-x-4 items-center">
        <FaReact
          size={40}
          className="animate-spin duration-1000 text-sky-400"
        ></FaReact>
        <IoShieldCheckmarkSharp size={50} className="text-yellow-500" />
        <RiNextjsLine size={50}></RiNextjsLine>
        <SiMongodb size={50} className="text-green-600"></SiMongodb>
      </div>
      <div className="relative">
        <h2 className="text-5xl">NEXT AUTH</h2>
      </div>
      <AuthButton></AuthButton>
      <h2 className='text-3xl font-bold'>User -- server</h2>
      <div className='p-4 border-2 rounded-2xl'>
        {JSON.stringify(session)}
      </div>
    </div>
  );
}
