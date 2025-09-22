import React, { use, useState } from 'react'
import Countriy from './Countriy';


const Countris = ({ countritsPromise }) => {

    const [visitDesh, setVisitDesh] = useState([]);
    const [visitFlags, setVisitFlage] = useState([]);

    const heandleVisitDesh = (country) => {
        //  console.log('headle cilck', country);
        const newVisitedDesh = [...visitDesh, country];
        setVisitDesh(newVisitedDesh);
    };

    const heandleVisitFlags = (flag) => {
   // console.log('flags need to be added', flag);
   const newVisitedFlags = [...visitFlags, flag];
   setVisitFlage(newVisitedFlags);
    
    }

    const countriysData = use(countritsPromise)
    const countriys = countriysData.countries

    // console.log(countriys);

    return (
        <div className='container mx-auto '>

            <div className='container mx-auto w-3/4 border-2 border-gray-300 rounded-lg'>
                <h3 className=' text-center text-xl sm:text-2xl font-bold'>Number of Countries Around The World. {countriys.length}</h3>

                <div className='flex gap-2'>
                    <h4 className='p-2 font-bold'>Total Country Visited : {visitDesh.length}</h4>
                       
                    <ol className='p-3'>
                        {
                            visitDesh.map(country => <li key={country.cca3.cca3}> {country.name.common}</li>)
                        }
                    </ol>
                    <h3 className='p-2 font-bold'>Total Visited Flags : {visitFlags.length} </h3>
                    <div className='flex gap-2 p-3'>
                        {
                            visitFlags.map((flag, index) => <img key={index} src={flag} className='h-8 rounded-sm' ></img>)
                        }
                    </div>
                </div>

            </div>

            <div className='mt-4 p-3 mx-auto grid grid-cols-1 md:grid-cols-3 space-y-3'>
                {
                    countriys.map(country =>

                        <Countriy key={country.cca3.cca3}
                            country={country}
                            heandleVisitDesh={heandleVisitDesh}
                            heandleVisitFlags={heandleVisitFlags}
                        ></Countriy>)
                }
            </div>
        </div>
    )
}

export default Countris