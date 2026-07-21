import card from "../../public/card.png"

export default function Card() {
    const cardItem=[
        {
            id:1,
            title:"Web Development",
            content:"lorem",
            price:"2000",
            image:card,
            duration:"1.5 months"
        },
    ]


  return (
    <div className="w-60 bg-amber-200 ">
        {
            cardItem.map((item,idx)=>{
                return(
                    <div key={idx}>
                        <div>
                            <img src={item.image} alt="" className="h-60 w-60" />
                        </div>
                        <div>
                            <p>{item.title}</p>
                            <p>{item.content}</p>
                        </div>
                        <div className=" flex  gap-3.5 p-6">
                            <p>{item.duration}</p>
                            <p>{item.price}</p>
                        </div>
                        <div className="flex gap-5 p-6 border-b-4">
                            <button  className="border rounded-2xl p-3 hover:bg-amber-950 hover:text-gray-50">Details</button>
                            <button>Enroll Now</button>
                        </div>
                    </div>
                )
            })
        }
      
    </div>
  )
}
