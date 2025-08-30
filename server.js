import express from  'express'
import mongoose from 'mongoose';
import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';
import path from 'path'



const app = express();
// configuration -> ye maine cloudinary website se copy kiya hai


 cloudinary.config({ 
        cloud_name: 'dibmonzsw', 
        api_key: '362546541918887', 
        api_secret: 'A00LZXVVRWM4g05iaA1hb3jAYBI' // Click 'View API Keys' above to copy your API secret
    });
    



mongoose.connect("mongodb+srv://poojasinghrajput2429:DH2qiFCKdLAL3Jxf@cluster0.helnxlc.mongodb.net/",{
   dbName: "Nodejs_Mastery_Course",

}
)
.then(()=>console.log("MongDb Connected..!"))
.catch((err)=>console.log(err));

// Adding Css 
app.use(express.static("public"));

// rendering ejs file

app.get('/',(req,res)=>{
   res.render('index.ejs',{url:null})
}
)
// disk storage se copy kiya gya h multer websites se
const storage = multer.diskStorage({
   // destination:"./public/uploads",
   filename:function (req,file,cb){
      const uniqueSuffix = Date.now() + path.extname(file.originalname);
      cb(null,file.fieldname +"-"+ uniqueSuffix);
   },

});
const upload = multer({storage :storage});

const imageSchema = new mongoose.Schema({
   filename : String,
   public_id:String,
   imgUrl :String
});

const File =mongoose.model("cloudinary",imageSchema)




app.post('/upload', upload.single('file'), async (req, res )=>{
   const file = req.file.path

   const cloudinaryRes = await cloudinary.uploader.upload(file,{
      folder:"Nodejs_Mastery_Course"
   })

   // save to database

   const db = await File.create({
      filename:File.originalname,
      public_id:cloudinaryRes.public_id,
      imgUrl:cloudinaryRes.secure_url,
   })
   res.render("index.ejs",{url:cloudinaryRes.secure_url})

   
  // req.file is the `avatar` file
  // req.body will hold the text fields, if there were any
});






const port = 1000;

app.listen(port,()=>console.log(`server is running on port ${port}`))