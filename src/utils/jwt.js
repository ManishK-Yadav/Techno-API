import jwt from 'jsonwebtoken'
import config from '../config/config.js'

const createJWT = (data) =>{
    const token=jwt.sign(data,config.jwtSecret,
    {expiresIn:"30d"}
);
    return token;
}

const verifyJWT= async (token) =>{
    return await new Promise((resolve,reject)=>{                // Creates and returns a new promise
        jwt.verify(token,config.jwtSecret, (error,data)=>{      // token:received from user and config.jwtSecret:secret key used to sign the token
            if(error) return reject(error);  // if error(invalid/expired token) than promise is reject and execution stops using return.
            resolve(data); // if verification is successful than promise is resolved and data is returned.
        });
    });
}

export {createJWT,verifyJWT};