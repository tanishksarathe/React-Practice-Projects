import { useContext, useEffect, useState } from "react"
// import { UserContext } from "./ContextFile";


const DigitalClock = () => {

    // const value = useContext(UserContext);

    const [time, setTime] = useState(new Date());

    useEffect(()=>{

        const interval = setInterval(()=>{

            setTime(new Date());

        }, 1000);

        return () => {
            clearInterval(interval);
        }

    },[]);

    const timeParts = () => {

        let seconds = time.getSeconds();
        const minutes = time.getMinutes();
        const hours = (time.getHours()) % 12;
        
        const meredium = hours >= 12 ? "PM" : "AM";


        return `${baseZero(hours)}:${baseZero(minutes)}:${baseZero(seconds)} ${meredium}`

    }

    const baseZero = (n) => {
        return `${(n >= 10) ? "" : "0"}${n}`
    }

  return (
    <div>
        
        <div className='z-2'>
            <span className='absolute top-1/2 left-2/7 font-bold text-white text-8xl'>{timeParts()}</span>
        </div>

        {/* <div className="text-2xl font-black">{value.user}</div> */}
        
        <img src="image.png" alt="background" className='h-screen w-screen'/>
        
        

    </div>
  )
}

export default DigitalClock
