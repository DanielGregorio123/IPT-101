import { useState } from "react";
function App() {
  const a = 5;
  let message;

  const [count, setCount] = useState(0);
  const isLoggedIn = true;

  const students = ["Anne","Bob","Charlie"];
  const [task, setTask] = useState([]);
  const [input, setInput] = useState("");
  const addTask = () => {
    if(input.trim() == "") return;
    setTask([...task, input]);
    setInput("");
  }
   if(isLoggedIn)
       {
        message = "Welcome!"
       }
       else
       {
        message = "Please Log in."
       }
  return (
    <div className="App">
      <h1>Hello, React</h1>
       <p>a is equal to {a}</p>
       <h2>{1 > 5 ? "Welcome" : "Please Login."}</h2>

       <p>count: {count}</p>
       <button onClick={() => setCount(count + 1)}>
        Increase
       </button>

       <button onClick={() => setCount(count - 1)}>
       decrease
       </button>

       <button onClick={() => setCount(0)}>
       reset
       </button>

       <ul>
        {
          students.map((students, index) => (
            <li key={index} > {students}</li> 
          ))
        }
       </ul>
    </div>
  );
}

export default App;
