import { GithubAuthProvider, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import React, { useState } from 'react';
import { auth } from '../Firebase-code/Firebase.init';

const googleProvider = new GoogleAuthProvider();
const gitHubProvider = new GithubAuthProvider();

const LogInc = () => {

    const [user, setUser] = useState(null);
    const [usergit, setUsergit] = useState(null);

    const handleGSignIn =()=>{
        signInWithPopup(auth, googleProvider)
            .then(result=>{
            console.log(result.user);
            setUser(result.user);
        })
        .catch(error=> console.log(error));
    };

    const signUt =()=>{

        signOut(auth)
        .then(()=>{
            console.log('Sign-out Done');
            setUser(null);

        })
        .catch(error=>{
            console.log(error);
        })
    };

    const HandleGithubSign = ()=>{
       signInWithPopup(auth, gitHubProvider)
  .then((result) => {
    console.log(result);
    
  }).catch((error) => {
   console.log(error);
  });

        
    }



    return (
        <div>

            <div className='flex flex-col gap-3'>

                {/* {
                    user? <button onClick={signUt} className='bg-blue-950 px-2 font-bold text-white rounded-md'>Sign Out</button>: <button onClick={handleGSignIn} className='bg-blue-950 px-2 font-bold text-white rounded-md mb-3'>Sign In with google</button> 
                } */}
                 {
                    user? <button onClick={signUt} className='bg-blue-950 px-2 font-bold text-white rounded-md'>Sign Out</button>: 
                    <div className='flex flex-col'>
                        <button onClick={handleGSignIn} className='bg-blue-950 px-2 font-bold text-white rounded-md mb-3'>Sign In with google</button>
                        <button onClick={HandleGithubSign} className='bg-blue-950 px-2 font-bold text-white rounded-md mb-3'>Sign In with GitHub</button>
                    </div> 
                }
               
                

                
            </div>

            { user &&  
              <div>
                <h1 className='mt-5 font-bold text-white'>{user.displayName}</h1>
                <h1 className='mt-5 font-bold text-white'>{user.email}</h1>
                <img src={user.photoURL} alt="" />
              </div>
            }
           
        </div>
    );
};

export default LogInc;