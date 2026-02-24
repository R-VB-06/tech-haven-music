// import React, { Children, useContext } from 'react'
// import { AuthContextAPI } from '../Context/AuthContext'
// import { Navigate } from 'react-router-dom'
// import { UserContextAPI } from '../Context/UserContext'

// const AdminRoutes = ({children}) => {
//     let {userDataFromDB}= useContext(UserContextAPI)


//     if(userDataFromDB?.role =="admin"){
//         return <>{children}</>
//     }
//     else{
//         return <><Navigate to={"/user-profile"}/> </>
//     }
// }

// export default AdminRoutes


import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { UserContextAPI } from '../Context/UserContext';
import Spinner from '../Utilities/Spinner';

const AdminRoutes = ({ children }) => {
  let { userDataFromDB } = useContext(UserContextAPI);

  if (userDataFromDB === null) 
  {
    return <Spinner/>;
  }

  if (userDataFromDB?.role === 'admin') 
  {
    return <>{children}</>;
  } 
  else 
  {
    return <Navigate to="/user-profile" />;
  }
};

export default AdminRoutes;