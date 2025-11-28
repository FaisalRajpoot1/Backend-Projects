import fs from 'fs';
import path from 'path';
const filePath = path.dirname

const dataFolder = path.join(__dirname , 'data')
if (!fs.existsSync(dataFolder)){
    fs.mkdirSync(dataFolder)
    console.log('Data folder created')
}