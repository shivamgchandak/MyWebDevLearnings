const File = require("../models/File");
const cloudinary = require("cloudinary").v2;

exports.localFileUpload = async(req,res) => {
    try{
        // last mai jo .file hai who key hai kuch bhi likh sakte hai
        const file = req.files.file;
        console.log(file);

        // create path whrere file need to be store in server
        let path = __dirname + "/files/" + Date.now() + `.${file.name.split('.')[1]}`;
        console.log(path);

        // add path to move function
        file.mv(path , (err) => {
            console.log(err);
        });

        // create a successful response
        res.json({
            success:true,
            message:'Local File Uploaded Successfully',
        });
    }
    catch(error){
        console.log(error);
    }
}

function isFileTypeSupported(type, supportedTypes){
    return supportedTypes.includes(type);
}

// why async
async function uploadFileToCloudinary(file,folder,quality){
    const options = {folder};
    if(quality){
        options.quality = quality;
    }
    options.resource_type = "auto";
    return await cloudinary.uploader.upload(file.tempFilePath,options);
}

// image upload ka handler
exports.imageUpload = async (req,res) => {
    try{
        // data fetch
        const {name, tags, email} = req.body;
        console.log(name,tags,email);

        const file = req.files.imageFile;
        console.log(file);

        // validation
        const supportedTypes = ["jpg", "jpeg", "png"];
        const fileType = file.name.split('.')[1].toLowerCase();

        if(!isFileTypeSupported(fileType, supportedTypes)){
            return res.status(400).json({
                success:false,
                message:'File format not supported',
            })
        }

        // if file format supported hai tho upload to cloudinary
        const response = await uploadFileToCloudinary(file, "BackendPractice");

        // db mai entry save krni hai
        const fileData = await File.create({
            name,
            tags,
            email,
            imageUrl:response.secure_url,
        })

        res.json({
            success:true,
            imageUrl:response.secure_url,
            message:'Image Successfully Uploaded',
        })


    }
    catch(error){
        console.error(error);
        res.status(400).json({
            success:false,
            message:'Something went wrong',
        })
    }
}

// video upload handler
exports.videoUpload = async (req,res) => {
    try{
        // data fetch
        const {name, tags, email} = req.body;
        console.log(name,tags,email);

        const file = req.files.videoFile;

        // validation
        const supportedTypes = ["mp4", "mov"];
        const fileType = file.name.split('.')[1].toLowerCase();

        // add constraint that no video longer than 5mb
        if(!isFileTypeSupported(fileType, supportedTypes)){
            return res.status(400).json({
                success:false,
                message:'File format not supported',
            })
        }

        // upload to cloudinary
        const response = await uploadFileToCloudinary(file, "BackendPractice");

        // db mai entry save krni hai
        const fileData = await File.create({
            name,
            tags,
            email,
            videoUrl:response.secure_url,
        })

        res.json({
            success:true,
            videoUrl:response.secure_url,
            message:'Video Successfully Uploaded',
        })

    }
    catch(error){
        console.error(error);
        res.status(400).json({
            success:false,
            message:'Something went wrong',
        })
    }
}

// image reducer handler
exports.imageSizeReducer = async (req,res) =>{
    try{
        // data fetch
        const {name, tags, email} = req.body;
        console.log(name,tags,email);

        const file = req.files.imageFile;
        console.log(file);

        // validation
        const supportedTypes = ["jpg", "jpeg", "png"];
        const fileType = file.name.split('.')[1].toLowerCase();

        if(!isFileTypeSupported(fileType, supportedTypes)){
            return res.status(400).json({
                success:false,
                message:'File format not supported',
            })
        }

        // if file format supported hai tho upload to cloudinary
        const response = await uploadFileToCloudinary(file, "BackendPractice", 30);

        // db mai entry save krni hai
        const fileData = await File.create({
            name,
            tags,
            email,
            imageUrl:response.secure_url,
        })

        res.json({
            success:true,
            imageUrl:response.secure_url,
            message:'Image Successfully Uploaded',
        })


    }
    catch(error){
        console.error(error);
        res.status(400).json({
            success:false,
            message:'Something went wrong',
        })
    }
}