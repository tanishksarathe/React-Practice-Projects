import { useState } from "react";

function CarExhibition() {

  const [cars, setCars] = useState([]);
  const [carYear, setCarYear] = useState(new Date().getFullYear());
  const [carModel, setCarModel] = useState("");
  const [carPrice, setCarPrice] = useState("");


  const handleAddCars = () => {
    const newCar = {
      year: carYear,
      model: carModel,
      price: carPrice,
    }

    if (carModel == "" || carPrice == "") {
      alert("Please Select the car price and car model");
      return;
    }

    setCars(c => [...c, newCar]);
    setCarModel("");
    setCarPrice("");
    setCarYear(new Date().getFullYear());

  }

  const handleYearChange = (e) => {
    setCarYear(e.target.value);
  }
  const handleModelChange = (e) => {
    setCarModel(e.target.value);
  }
  const handlePriceChange = (e) => {
    setCarPrice(e.target.value);
  }

  const handleRemoveCars = (i) => {

    setCars(c => c.filter((_, index) => i !== index));

    }

  return (
    <div className="flex flex-col justify-center items-center">

      <h1 className="text-6xl font-bold p-6">Cars Exhibition List</h1>

      <div className="flex justify-center items-center gap-5">
        <div className="flex flex-col gap-2 items-center justify-center">
          <div className="flex gap-2 justify-center items-center">
            <label htmlFor="year">
              Car Year :
            </label>
            <input type="number" className="p-2 border text-black rounded-2xl" value={carYear} onChange={handleYearChange} />
          </div>
          <div className="flex gap-2 justify-center items-center">
            <label htmlFor="model">
              Car Model :
            </label>
            <input type="text" className="p-2 border text-black rounded-2xl" value={carModel} onChange={handleModelChange} />
          </div>
          <div className="flex gap-2 justify-center items-center">
            <label htmlFor="Price">
              Car Price :
            </label>
            <input type="number" className="p-2 border text-black rounded-2xl" value={carPrice} onChange={handlePriceChange} />
          </div>

          <button className="border p-2 shadow-black shadow-2xs rounded-xl bg-blue-500 text-white px-4" onClick={handleAddCars}>Add Cars</button>
        </div>
        <div className="h-80 rounded-2xl w-80 border text-black">

          <ul>
            {cars.map((item, index) => <li key={index} onClick={() => handleRemoveCars(index)}>{item.year} {item.model} {item.price}</li>)}
          </ul>

        </div>
      </div>


    </div>
  )
}

export default CarExhibition
