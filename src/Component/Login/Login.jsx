import React, { useState } from 'react';
import { auth} from '../../firebase/firebase.init'; 
import { signInWithPopup, GoogleAuthProvider} from "firebase/auth";
import { getAuth, signOut } from "firebase/auth";

const Login = () => {
    const [user,setUser]=useState(null);
    const provider = new GoogleAuthProvider
    
    //event hangler
    const handleSignInGoogle=()=>{
        console.log("Click Google")
        signInWithPopup(auth, provider)
        .then((result)=>{
            console.log(result.user);
            setUser(result.user)
        })
        .catch((error)=>{
           console.log(error);
        })
    }

        const handleSignOut=()=>{
            signOut(auth).then(() => {
          // Sign-out successful.
          setUser(null)
         }).catch((error) => {
          // An error happened.
           console.log(error);

       });
        }
    
    return (
        <div>
            <h1>Login</h1>
            {
                user ? <button onClick={handleSignOut}>SignOut</button>:<button onClick={handleSignInGoogle}>SignInGoogle</button> 
            }
            {
                user && <div>
                    <h3>{user.displayName}</h3>
                    <p>{user.email}</p>
                    <img src={user.photoURL} />
                </div>
            }
        </div>
    );
};

export default Login;