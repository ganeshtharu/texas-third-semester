import { GoHome } from "react-icons/go";
import { FcAbout } from "react-icons/fc";
import { IoMdContact } from "react-icons/io";


export default function NavBar() {
    const menuItem=[
        {
            id:1,
            name:"Category",
            link:"/",
            icon:<GoHome />
        },
        {
            id:2,
            name:"Deals",
            link:"deals",
            icon:<FcAbout />
        },
        {
            id:3,
            name:"What’s New",
            link:"whats-new",
            icon:<IoMdContact />
        }
        ,{
            id:4,
            name:"Delivery",
            link:"delivery"
        }
    ]
  return (
    <>
    <div className="flex gap-2.5 justify-evenly bg-blue-950 p-6">

        <div className="text-white">
            <p>+00123456789</p>
        </div>

        <div className=" flex gap-2 text-white">
            <p>Get 50% Off on Selected Items </p>
            <p>|</p>
            <p>Shop Now</p>
           
        </div>

        <div className=" flex gap-3.5 text-white">
            <p>eng</p>
            <p>Location</p>
        </div>
    </div>

<div className="flex justify-evenly items-center gap-20 text-2xl ">


        <div>

            <p className="text-4xl text-indigo-400">TexasCart</p>
        </div>
        <div className="flex justify-center items-center gap-4 text-2xl">
            {
            menuItem.map((item,idx)=>{
                return(
                    <div key={idx} className="flex gap-2 hover:text-red-700">
                        <p>{item.icon}</p>
                        <a href={item.link}>
                            <p>{item.name}</p>
                        </a>
                    </div>


                )
            })
         }


        </div>
        <div>
            <input type="text" placeholder="Search Products" className="border rounded-lg" />
        </div>
        <div className="flex gap-3">
            <p>Account</p>
            <p>Cart</p>
        </div>
         
      
    </div>
    </>
   
  )
}
