import { Suspense } from 'react'
import Countris from './components/Countris'

const countritsPromise = fetch('https://openapi.programming-hero.com/api/all')
  .then(res => res.json());

function App() {
  

  return (
    <>
       <Suspense fallback={<h4 className='text-center text-2xl p-4 '>pleas weaiting for your inpormetion.....</h4>}>
          <Countris countritsPromise={countritsPromise}></Countris>
      </Suspense>
    </>
  )
}

export default App
