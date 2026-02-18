App.js;
import React from "react";
import Button from "./button";
import FunctionalComponent from "./FunctionalComponent";
import ClassComponent from "./classcomponent";
const App = () => {
  return (
    <div>
      <h1>My React App</h1>
      <Button onClick={() => console.log("Button clicked")} text="Click Me" />
      <FunctionalComponent name="John" />
      <ClassComponent />
    </div>
  );
};
export default App;
