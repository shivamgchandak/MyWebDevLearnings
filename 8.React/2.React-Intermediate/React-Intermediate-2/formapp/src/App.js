import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import StateDropdown from './StateDropdown';

function App() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    contact: '',
    streetAddress: '',
    state: '',
    city: '',
    zipcode: '',
    comments: false,
    candidates: false,
    offers: false,
    pushNotifications: '',
  });

  console.log(formData);

  function changeHandler(event) {
    const { name, value, checked, type } = event.target;
    setFormData(prevFormData => ({
      ...prevFormData,
      [name]: type === "checkbox" ? checked : value,
      state: name === 'state' ? value : prevFormData.state,
      pushNotifications: name === 'pushNotifications' ? value : prevFormData.pushNotifications,
    }));
  }

  function submitHandler(event) {
    event.preventDefault();
    console.log("Printing Data");
    console.log(formData);
  }

  return (
    <div className="App">
      <form className='form' onSubmit={submitHandler}>
        <div className='main'>
          <label className='head first'>First name</label>
          <input type='text' placeholder='Pranay' onChange={changeHandler} name='firstName' value={formData.firstName} className='input para'/>
        </div>

        <div className='main'>
          <label className='head'>Last name</label>
          <input type='text' placeholder='Gupta' onChange={changeHandler} name='lastName' value={formData.lastName} className='input para'/>
        </div>

        <div className='main'>
          <label className='head'>Email address</label>
          <input type='email' placeholder='pranaygupta123@gmail.com' onChange={changeHandler} name='email' value={formData.email} className='input para'/>
        </div>

        <div className='main'>
          <label className='head'>Contact number</label>
          <input type='numbers' placeholder='9876543210' onChange={changeHandler} name='contact' value={formData.contact} className='input para'/>
        </div>

        <div className='main'>
          <label className='head'>Street address</label>
          <input type='text' placeholder='707, Appolo Building, JP Road' onChange={changeHandler} name='streetAddress' value={formData.streetAddress} className='input para'/>
        </div>

        <div className='main'>
          <label htmlFor='state' className='head'>State or Union Territory:</label>
          <StateDropdown onChange={changeHandler} value={formData.state}/>
        </div>

        <div className='main'>
          <label className='head'>City</label>
          <input type='text' placeholder='Mumbai' onChange={changeHandler} name='city' value={formData.city} className='input para'/>
        </div>

        <div className='main'>
          <label className='head'>ZIP / Postal Code</label>
          <input type='numbers' placeholder='400077' onChange={changeHandler} name='zipcode' value={formData.zipcode} className='input para'/>
        </div>

        <h1 className='head'>By Email</h1>
        <br></br>

        <div className='check'>
          <input type='checkbox' onChange={changeHandler} name='comments' id='comments' checked={formData.comments}/>
          <label htmlFor='comments' className='head'> Comments</label>
          <p className='para'>Get notified when someone posts a comment on a posting.</p>
        </div>

        <div className='check'>
          <input type='checkbox' onChange={changeHandler} name='candidates' id='candidates' checked={formData.candidates}/>
          <label htmlFor='candidates' className='head'> Candidates</label>
          <p className='para'>Get notified when a candidate applies for a job.</p>
        </div>

        <div className='check'>
          <input type='checkbox' onChange={changeHandler} name='offers' id='offers' checked={formData.offers}/>
          <label htmlFor='offers' className='head'> Offers</label>
          <p className='para pad'>Get notified when a candidate accepts or rejects an offer.</p>
        </div>

        <h1 className='head'>Push Notifications</h1>
        <p className='pad'>These are delivered via SMS to your mobile phone.</p>
        

        <div className='radio'>
          <input type='radio' onChange={changeHandler} name='pushNotifications' id='everything' value='everything' checked={formData.pushNotifications === "everything"} />
          <label htmlFor='everything' className='head'> Everything</label>
        </div>

        <div className='radio'>
          <input type='radio' onChange={changeHandler} name='pushNotifications' id='same-as-email' value='same-as-email' checked={formData.pushNotifications === "same-as-email"} />
          <label htmlFor='same-as-email' className='head'>  Same as email</label>
        </div>

        <div className='radio'>
          <input type='radio' onChange={changeHandler} name='pushNotifications' id='no-push-notifications' value='no-push-notifications' checked={formData.pushNotifications === "no-push-notifications"} />
          <label htmlFor='no-push-notifications' className='head'>  No push notifications</label>
        </div>

        <button className='save'>Save</button>
      </form>
    </div>
  );
}

export default App;
