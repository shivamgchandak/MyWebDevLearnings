import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {

  // const[firstName,setFirstName] = useState("");
  // const[lastName,setLastName] = useState("");

  // console.log(firstName);
  // console.log(lastName);

  // function changeFirstNameHandler(event){
  //   // console.log("Printing first name");
  //   // console.log(event.target.value);
  //   setFirstName(event.target.value);
  // }

  // function changeLastNameHandler(event){
  //   // console.log("Printing last name");
  //   // console.log(event.target.value);
  //   setLastName(event.target.value);
  // }

  const [formData,setFormData] = useState(
    { firstName: "", lastName:"", email:"", comments:"", isHuman:true, mode:"", course:"" }
  );

  console.log(formData);

  function changeHandler(event) {
    const { name, value, checked, type } = event.target;
    setFormData(prevFormData => ({
      ...prevFormData,
      [name]: type === "checkbox" ? checked : value
    }));
  }

  function submitHandler(event){
    event.preventDefault();
    // print
    console.log("Printing Data");
    console.log(formData);
  }
  
  return (
    <div className="App">

      <form className='form' onSubmit={submitHandler}>

        <input type='text' placeholder='first name' onChange={changeHandler} name='firstName' value={formData.firstName}/>

        <input type='text' placeholder='last name' onChange={changeHandler} name='lastName' value={formData.lastName}/>

        <input type='email' placeholder='email id' onChange={changeHandler} name='email' value={formData.email}/>

        <textarea className='textarea' placeholder='enter your comments here...' onChange={changeHandler} name='comments' value={formData.comments}/>

        <div>
          <label htmlFor='isHuman'>Are you human ?</label>
          <input type='checkbox' onChange={changeHandler} name='isHuman' id='isHuman' checked={formData.isHuman}/>
        </div>

        <fieldset>

          <legend>Mode:</legend>

          <div>
          <label htmlFor='Online-mode'>Online-mode</label>
          <input type='radio' onChange={changeHandler} name='mode' id='Online-mode' value='Online-mode' checked={formData.mode === "Online-mode"} />
        </div>

        <div>
          <label htmlFor='Offline-mode'>Offline-mode</label>
          <input type='radio' onChange={changeHandler} name='mode' id='Offline-mode' value='Offline-mode' checked={formData.mode === "Offline-mode"} />
        </div>

        </fieldset>

        <div>
          <lable htmlFor='course'>Fav field </lable>
          <select name='course' id='course' value={formData.course} onChange={changeHandler}>
          <option value="NONE">NONE</option>
            <option value="AI">AI</option>
            <option value="DSA">DSA</option>
            <option value="Web-Dev">Web-Dev</option>
            <option value="App-Dev">App-Dev</option>
          </select>
        </div>

        <button className='submit'>Submit</button>

      </form>

    </div>
  );
}

export default App;
