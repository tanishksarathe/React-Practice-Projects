import { useState } from "react"

function Color() {
    const [color, setColor] = useState("#000000");

    const handleColorChange = (e) => {
        setColor(e.target.value);
    }


    return (
        <>
            <div className="flex justify-center items-center p-5">
                <div className="flex flex-col justify-center items-center gap-2 font-bold border rounded-2xl w-60 p-5">
                    <div className={`w-50 h-50 border`} style={{backgroundColor:color}}>
                    </div>
                    <label htmlFor="colorPick">Select</label>
                    <input type="color" value={color} onChange={handleColorChange} />
                    <p>
                        Picked Color : {color}
                    </p>
                </div>
            </div>

        </>
    )
}

export default Color
