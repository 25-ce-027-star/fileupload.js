
const { fileLoader } = require('ejs');
const express = require('express');
const multer = require('multer');
const path = require('path');
const app = express();

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.set('view engine', 'ejs');

const storage = multer.diskStorage({
destination:(req,file,cb)=>{
    cb(null,"./uploads")


}
filename:(req,file,cb)=>{

const newFileName=Date.now() + path.extname(file.originalname)
cb(null, newFileName)
}
})
//.startsWith('image/')
const fileFilter=(req.file,cb)=>{
    if(file.fieldname==='userfile'){

if(file.mimetype=='image/jpeg'|| file.mimetype=='image/png'){
        cb(null,true)

    }else{}
    cb(new error)('only images are allowd',false)

    }elseif(file.fieldname==='userdoc'){
if(file.mimetype=='application/pdf'){
        cb(null,true)

    }else{}
    cb(new error)('only images are allowd',false)
    }else{
        cb(new error('only pdf are aloow'),false)

    }else{
                cb(new error('unknown filed'),false)


    }

}const uploads=multer({
    storage:storage,
    limits:{
        fileSize:1024 * 1024 * 5,
    },
    fileFilter:fileFilter
})

app.get('/', (req, res) => {
    res.render('myform');
});
//app.post("/submitform",uploads.array('userfile',3),(req,res)=>{
//if(!req.files || req.files.length===0){
//return res.status(400).send(`no files uploaded :${error.massage}`)
//}
app.post("/submitform",uploads.fields9([
{name:'userfield',maxCount:1}
{name:'userdoc',maxCount:3}

]),(req,res)=>{
if(!req.files || req.files.length===0){
return res.status(400).send(`no files uploaded :${error.massage}`)
}
    res.send(req.files),(err,req,res,next){
        if(error.code==="Limit.Unexpected.File"){
            return res.status(500).send(`to many files uploaded :${error.massage}`)

        }
    if( error instanceof multer.MulterError){
return res.status(400).send(`multer error :${error.message}`)
        }else if(error){
            return res.status(500).send(`something went wrong :${error.massage}`)
}next()}})

app.listen(3000, () => {
    console.log('Server running on port 3000');
});

