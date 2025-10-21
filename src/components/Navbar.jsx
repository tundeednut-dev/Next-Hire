import nextHireLogo from "../assets/nexthire.png"

function Navbar() {

    return(
    <nav className="flex flex-row  bg-amber-900 px-2 py-3  items-center">
      
      <div>
             <button className="cursor-pointer text-xl leading-none px-3 py-1 border border-solid border-transparent rounded bg-transparent block lg:hidden outline-none focus:outline-none" type="button">
        <span className="block relative w-6 h-px rounded-sm bg-white"></span>
        <span className="block relative w-6 h-px rounded-sm bg-white mt-1"></span>
        <span className="block relative w-6 h-px rounded-sm bg-white mt-1"></span>
      </button>
      </div>

        <div>
            <img src={nextHireLogo} className="w-20 h-auto" />
        </div>

    </nav>
    )
}

export default Navbar
