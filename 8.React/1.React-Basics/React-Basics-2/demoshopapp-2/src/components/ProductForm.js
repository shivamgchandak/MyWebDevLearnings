import {useState} from 'react';
import './ProductForm.css'


function ProductForm(props){

    const [newTitle,setTitle] = useState ('');
    const [newDate,setDate] = useState ('');

    function titleChangeHandler(event){
        setTitle(event.target.value);
        // console.log(event.target.value);
    }

    function dateChangeHandler(event){
        setDate(event.target.value);
        // console.log(event.target.value);
    }

    function submitHandler(event){
        event.preventDefault();

        const productData={
            title:newTitle,
            date:newDate
        };
        //  console.log(productData);

        props.onSaveProduct(productData);

        //  emptying value after submit
         setTitle('');
         setDate('');
    }

    return(<form onSubmit={submitHandler}>
        <div className='new-product-title'>
            <lable>Title</lable>
            {/* value={newTitle} to update on ui the empty value */}
            <input type='text' value={newTitle} onChange={titleChangeHandler}></input>
        </div>
        <div className='new-product-date'>
            <label>Date</label>
            <input type='date' value={newDate} onChange={dateChangeHandler} min='1900-01-01' max='2100-01-01'></input>
        </div>
        <button type='submit' className='new-product-button'>Add Product</button>
    </form>)
}

export default ProductForm;