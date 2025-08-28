import Image from "next/image";
import Link from "next/link";



export default function Hero() {
  return <><div className="relative">
      
       <div className="">
        <a href="https://wa.me/5562991873755" target="_blank" >
            <div className="md:block hidden absolute left-[14%] top-[75%] hover:scale-110 duration-100 cursor-pointer ">
            <Image width={300} height={50} src="/agendar.png" alt=""/>
            </div>
            <div className="md:hidden block absolute left-[14%] top-[75%] hover:scale-110 duration-100 cursor-pointer ">
            <Image width={100} height={100} src="/agendar.png" alt=""/>
            </div>

        </a>
      <div className="">
      
          <Image width={1920} height={1080} src="/hero.jpg" alt="" className=""/>
      </div>
      </div>
      </div>
      <div className="">
          
          <Image width={1920} height={10} src="/faixa.jpg" alt=""/>
      </div>
     
      </>
      
  
}
