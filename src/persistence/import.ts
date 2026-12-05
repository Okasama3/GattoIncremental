import {decodeSave,maxSaveBytes} from './portable';
export async function readSave(file:File){if(file.size>maxSaveBytes)throw new Error('Save file is too large.');return decodeSave(await file.text());}
