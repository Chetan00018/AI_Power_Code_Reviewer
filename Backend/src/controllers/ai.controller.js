const aiservices=require('../services/ai.service')

module.exports.getReview=async(req,res)=>{
  console.log(req.body)
  const code=req.body.code

  if(!code){
    return res.status(400).send("prompt is required")
  }

  const responce=await aiservices(code)

  res.send(responce)

}