import Image from "next/image"
//import d from "./ad.jpg"
import Link from "next/link"
export default  function page()
{
    let name="advaith"
    return (
      <>
        <div style={{color:"red",backgroundColor:"yellow"}}>{`hel ${name}`}
        
        {/* <Image src={d} width={500} height={500}/> */}
        </div>
        <div>
<Link href="/about">about page</Link>
<Link href="/contact">contact page</Link>
        </div>
        </>
    )
}
