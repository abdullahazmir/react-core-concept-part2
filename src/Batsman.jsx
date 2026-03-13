import { useState } from "react"


export default function Batsman(){

    const [runs, setRuns]= useState(0)
    const [six, setSixes]= useState(0)

    const singleHandler= ()=>{
        const updatedRuns = runs + 1;
        setRuns(updatedRuns)
    }

    const fourHandler= ()=>{
        const updatedRuns = runs + 4;
        setRuns(updatedRuns)
    }

    const sixHandler= ()=>{
        const updatedRuns = runs + 6;
        const sixes = six +1;
        setSixes(sixes)
        setRuns(updatedRuns)
    }

    return(
        <div>
            {
                runs > 50 && <p>You score: 50</p>
            }
            

            <h3>Player: Bangla Batsman</h3>
            {
                <p>sixes: {six}</p>
            }
            <h1>Runs: {runs} </h1>
            <button onClick={singleHandler}>singles</button>
            <button onClick={fourHandler}>fours</button>
            <button onClick={sixHandler}>sixes</button>
        </div>
    )
}