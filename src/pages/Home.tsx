import YellowButton from "../components/YellowButton"
import { useCounter } from "../hooks/useCounter"

function HomePage(){
    const saludo="Bienvenido a mi página maravillosa"

  const{ counter,decrement,increment}=useCounter()

  const myCounter=counter
    function suma1(){
      increment()
    }
    function resta1(){
      decrement()
    }



    return (

           <>
             <h1>Home</h1>
            <p>{saludo}</p>
            <h2>Contador {myCounter}</h2>
            <YellowButton  onClick={suma1}> 
              suma 1
            </YellowButton>
           
            <YellowButton onClick={resta1}>
              resta 1
            </YellowButton>
           </>
    )
        }

        export default HomePage