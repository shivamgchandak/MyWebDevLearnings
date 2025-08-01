import React from 'react'
import {Navigate } from 'react-router-dom';

const PrivateRoute = ({isLoggedIn, chlidren}) => {
    if(isLoggedIn){
        return chlidren;
    }
    else{
        return <Navigate to="/login"/>
    }
  
}

export default PrivateRoute
