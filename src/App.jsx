function App (){
    function sum(a,b){
        return a+b
    }
    let name = "Oreo"
    let message = "He is my Dog"
    return(
       <> 
         <h1> Hello World </h1>
        <h2>The Sum is {sum(5, 3)}</h2>
        <img src="_88687fce-53d3-4030-b47e-34b32227ed5e.jpg" height= "500px" alt="Oreo" />
        <h1>{name}</h1>
        <p>{message}</p>
        <button onClick={ ()=> alert (message)}>Click Me</button>
       </>
    )
}

export default App
