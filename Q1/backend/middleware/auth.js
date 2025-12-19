import jsonwebToken from 'jsonwebtoken'
export const validateUser=(req,res,next)=>{
    try {
        const authHeader=req.headers.authorization
        if(!authHeader || !authHeader.startsWith("Bearer ")){
            res.status(404).json({msg:"Token Missing!!"});
        }
        const jwt=authHeader?.split(" ")[1];
        console.log(req.headers.authorization)
        const decoded=jsonwebToken.verify(jwt,"secretKey");
        req.user=decoded;
        next();
        
    } catch (error) {
        if(error.name=="TokenExpiredError"){

            res.status(500).json({msg:"Token Expired!!!",error});
        }
        if(error.name=="JsonWebTokenError"){
            res.status(500).json({msg:"Invalid token!!!",error});

        }
            res.status(500).json({msg:"Someting went wrong!!!",error});

    }
}