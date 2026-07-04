const express=require('express')
let connection=require('./config/db')
const app=express();
const port=3000
let products=require('./models/productmodel')

//api1
app.get('/products',async (req,res)=>{
try {
let allproducts=await  products.find()
res.status(200).json(allproducts)
} catch (error) {
    res.json({msg:error.message})
}
})

//ap2
app.get('/product/:id',async (req,res)=>{
try {
 let productid=req.params.id
let singleproduct=await products.findById(productid)
res.status(200).json(singleproduct)
} catch (error) {
    res.json({msg:error.message})
}
})

//api

app.post('/products',async (req,res)=>{
try {
await products.create(req.body)
res.status(201).json()({msg:"product saved"})
} catch (error) {
    res.json({msg:error.message})
}
})

app.post('/bulkproducts',async (req,res)=>{
try {
await products.insertMany(req.body)
res.status(201).json()({msg:"product saved"})
} catch (error) {
    res.json({msg:error.message})
}
})

app.put('/products/:id',async (req,res)=>{
try {
 await  products.findByIdAndUpdate(req.params.id,req.body)
 res.status(201).json()({msg:"product updated"})
} catch (error) {
    res.json({msg:error.message})
}
})

app.delete('/products/:id',async (req,res)=>{
try {
 await  products.findByIdAndDelete(req.params.id)
 res.status(201).json()({msg:"product deleted"})
} catch (error) {
    res.json({msg:error.message})
}
})



app.listen(port,()=>{
    console.log(`server is running on ${port}`)
    connection();
})