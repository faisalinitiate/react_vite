import React from 'react'
import './App.css'
import slidertwo from './assets/slidertwo.jpg'
import sliderthree from './assets/sliderthree.jpg'
import Slider from "react-slick";

const Heroslider = [
  {
    id: 1,
  Image: slidertwo,
  Text1:  "Lorem ipsum dolor sit amet", 
  Text2: "Lorem ipsum dolor sit amet consectetur adipisicing elit."
  },
  {
    id: 2,
  Image: sliderthree,
  Text1:  "Lorem ipsum dolor sit amet",
   Text2: "Lorem ipsum dolor sit amet consectetur adipisicing elit."
  },
  {
    id: 3,
  Image: slidertwo,
  Text1:  "Lorem ipsum dolor sit amet",
   Text2: "Lorem ipsum dolor sit amet consectetur adipisicing elit."
  }
]
function App() {
   const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 5000,
    cssEase: "linear"
  };
  return (
    <div className="slider-container">
      <div className="max-w-[1240px] h-[450px] mx-auto border-2 border-solid border-yellow-900 mt-10">
                <Slider {...settings}>
      {Heroslider.map((data, index) => (
        <div key={index}>
           <div className="max-w-[1180px] h-[440px] mx-auto grid md:grid-cols-[35%_auto] relative">

          
              <div className="absolute">
              <img src={data.Image} className="w-[auto] h-[auto]" alt="" />
             </div>
                <h1 className="border-2 border-solid border-amber-900 absolute left-20 top-20">{data.Text1}</h1>
                <h1 className="border-2 border-solid border-amber-900 absolute left-20 top-34">{data.Text2}</h1>
           </div>
        </div>
      ))}
        
      </Slider>
      </div>

    </div>
  )
}

export default App
// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App
