import hero from "../assets/hero.png"

export default function Hero({name,sub,btn}) {
  return (
    <div className=" flex justify-around bg-[#F9EFE6]">
        <div className="font-bold font-serif">
            <p className=" text-4xl mt-10">{name}</p>
            <p className="text-4xl mt-4">{sub}</p>
            <button className="border rounded-4xl p-3 mt-14 bg-black text-amber-50 font-bold hover:bg-blue-400 hover:text-black">{btn}</button>
        </div>
        <div className="p-7 mt-7">
            <img src={hero} alt="hero" className="h-auto mt-3" />
        </div>

      
    </div>
  )
}
