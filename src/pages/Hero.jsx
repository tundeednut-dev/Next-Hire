import nextHireLogo from "../assets/nexthire.png"
import { Link } from "react-router-dom"

function Hero(){

    return(
        <div className="h-screen flex flex-col">
            <div className="px-4 bg-amber-900">
                <img src={nextHireLogo} className="w-full max-w-sm min-w-[150px] h-auto" />
            </div>
        <div className="flex flex-col box-border bg-gray-500  p-4 h-1/2 ">
  <div className="flex flex-col px-8 py-6 justify-center items-center h-full">
    <p className="text-6xl mb-8 font-semibold">Break Into Web3-No Coding Required</p>
    <p className="text-2xl mb-10 w-1/2 font-semibold">Explore the various job opportunities in the non-technical sector of web3</p>
        <Link to='/homepage' className="text-xl font-semibold text-white px-8 py-3 rounded-2xl bg-blue-800">Get Started</Link>
  </div>
</div>
</div>
    ) 
}

export default Hero