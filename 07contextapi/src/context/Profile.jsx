import React from "react";
import UserContext from "./userContext";        

function Profile(){
    const user=React.useContext(UserContext).user;
    console.log("User in Profile:",user);

    if(!user)return <div>Please Login</div>
    return <div>Welcome {user.username}</div>
}

export default Profile;