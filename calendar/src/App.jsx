import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

const MONTH = [
  "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
  "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
];

const DAY = [
  "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"
];

const DAY_LETTER = DAY.map(val => val[0])

function Day({jour, className}) {
  return (
    <div className={className}>
      {jour}
    </div>
  ) 
}

function App() {
  const ROW = []
  for(let i = 1; i <= 31; i++){
    ROW.push({
      jour: i,
      className: "backgroundOrange"
    })
  }
console.log({ROW})
  return(
    <>
    <article className='card'>
      <h1>ok</h1>
      <Day jour={MONTH[9]} className="month" />
      <section className='grid-7'>
        {DAY_LETTER.map((lettre, index) => {
          return <Day key={index} jour={lettre}/>
        }
        )}
      </section>
      <section className='grid-7 day'>
        {ROW.map((item, index) => {
          return <Day key={index} jour={item.jour} className={item.className}/>
        }
        )}
      </section>
    </article>
    </>
    
  )
}

export default App
