import Image from "next/image"

export default function Card({props}) {
  return (
    <div>
      <Image src={props.img} width={200} height={200}/>
    </div>
  )
}