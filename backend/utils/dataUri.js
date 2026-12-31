import DataUriParser from 'datauri/parser.js'
import path from 'path'

const parser = new DataUriParser()

const getDataUri = (file)=>{
    const extName = path.extname(file.originalname).toString(); //file.png change to string
    return parser.format(extName, file.buffer).content;
// change pic to base64 format so that image upload in cloudinary easily
};
export default getDataUri;