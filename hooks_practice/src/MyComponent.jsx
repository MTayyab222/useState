import React, { useState } from "react";
function MyComponent() {
  const [name, setName] = useState("Guest");
  const [age, SetAge] = useState(0);
  const [isEmployeed, setIsEmployed] = useState(false);

  const updateName = () => {
    setName("Tayyab");
  };

  const IncrementAge = () => {
    SetAge(age + 1);
  };

  const toggleEmployedStatus = () => {
    setIsEmployed(!isEmployeed);
  };

  return (
    <div>
      <p>Name :{name}</p>
      <button onClick={updateName}>Set Name</button>

      <p>Age :{age}</p>
      <button onClick={IncrementAge}>Set Age</button>

      <p>Is Employed :{isEmployeed ? "yes" : "no"}</p>
      <button onClick={toggleEmployedStatus}>Toggle Status</button>
    </div>
  );
}
export default MyComponent;
