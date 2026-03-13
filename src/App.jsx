import Counter from './counter'
import Batsman from './Batsman'
import './App.css'

function App() {
 
function handleClick (){
  alert('i am from js')
}

const handleClick3 =()=>{
  alert('click me 3')
}

function add5(num){
  alert(num+5)
}
  return (
    <>
    <Batsman></Batsman>
    <Counter></Counter>
     <h1>react practice</h1>
     <button onClick={function handleClick (){
  alert('i am from js He')
} }>Click He</button> <br />
     <button onClick={handleClick}>Click Me</button>
     <button onClick={handleClick3}>click 3</button>
     <br />
     <button onClick={()=> alert('click 4')}>click 4</button>

     <button onClick={()=>add5(10)}>click 5</button>
    </>
  )
}

export default App
