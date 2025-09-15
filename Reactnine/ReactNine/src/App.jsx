import React, {useState, useEffort} from "react";

function App(){

  const [name, setname] = useState("");
  const [age, setage] = useState("");

function handleChangename(e){
  setname(e.target.value);
}

function handleChangeage(e){
  setage(e.target.value);
}

  function handler(e){
  e.preventDefault();
  console.log(name, age);
}

return(
  <>
  <form onSubmit={handler}>
    <lable htmlFor="name">name</lable>
    <input type="text" id="name" name="name" value={name} onChange={handleChangename}/>
    <lable htmlFor="age">age</lable>
    <input type="number" id="age" name="age" value={age} onChange={handleChangeage}/>
    <button type="Submit">Submit</button>
  </form>
  </>
)
}
export default App;