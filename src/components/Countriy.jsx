import React, { useState } from 'react'

const Countriy = ({ country, heandleVisitDesh, heandleVisitFlags }) => {
    //console.log(heandleVisitDesh);
    // console.log(heandleVisitFlags);


    //console.log(Object.values(country.languages.languages)[0]);

    const [visted, setVisted] = useState(false);
    // console.log(visted);
    // console.log(country.area.area);

    const headleVisted = () => {
        // setVisted(true);

        // fast sistem 
        //    if (visted){
        //       setVisted(false)
        //    }
        //    else { setVisted (true)

        //    };
        // secend sistem 
        //  setVisted (visted? false: true)

        // treat sistem
        setVisted(!visted)
        heandleVisitDesh(country)
    }

    return (
        <div style={{
            backgroundColor: visted ? "lightblue" : ""
        }} className=' mx-auto border-2 border-gray-300 p-5 rounded shadow-xl gap-2'>
            <img className='h-auto w-auto rounded-lg' src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h3 className='text-2xl font-bold mt-3'>{country.name.common}</h3>
            <p className='py-1'>Population : {country.population.population}</p>
            <h4>Continent : {country.region.region}</h4>
            <p className='mt-1'>languages : {Object.values(country.languages.languages)[0]}</p>
            <p className='mt-1 '>Area : {country.area.area}{country.area.area > 300000 ? ' Big Country' : ' Small Country'}</p>

            <div className='flex gap-4 px-4'>
                <button className='mt-3 bg-green-400 hover:bg-green-500 py-1 px-2 rounded' style={{
                    backgroundColor: visted ? "lightgreen" : ""
                }}
                    //  className={` mt-3 ${visted ? "bg-amber-600" : ""}`}
                    onClick={headleVisted}>{visted ? 'Visited' : 'Not Visited'}
                </button>
                <button className='bg-blue-300 hover:bg-blue-500 hover:text-white py-1 mt-3 px-2 rounded ' onClick={() => { heandleVisitFlags(country.flags.flags.png) }}>Add Visited Flag</button>

            </div>

        </div>
    )
}

export default Countriy;