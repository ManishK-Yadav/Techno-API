import { treeifyError, ZodError } from "zod";

const validate=(schema)=>(req,res,next)=>{
    try{
        schema.parse(req.body);
        next();
    }catch(error){
        if(error instanceof ZodError){
            const formattedError=treeifyError(error);
            console.log(error);
            res.status(400).json(formattedError);
        }
        next(error);
    }
}

export default validate;