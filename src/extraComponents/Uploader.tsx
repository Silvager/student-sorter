import { FormEvent } from "react";

interface CsvUploaderProps {
    labelMsg: string,
    onUploadedData: (data:string, fileName:string)=>void
}
//This is a React component
function CsvUploader({labelMsg, onUploadedData}:CsvUploaderProps) {
    function newFile(event:FormEvent) {
      const input = event.target as HTMLInputElement;
      const file = input.files![0];
      if (!file) {return;}
      const fileReader = new FileReader();
      fileReader.onload = () => {onFileRead(fileReader)};
      fileReader.readAsText(file);
    
    function onFileRead(fileReader:FileReader) {
      const fileContent = fileReader.result as string;
      onUploadedData(fileContent, file.name);
      
    }
  
    }
    return (
      <>
      <label htmlFor="csvUploader">{labelMsg}</label>
      <input style={{marginLeft:"0.5rem"}} name="csvUploader" type="file" accept=".csv" onInput={newFile}></input>
      </>
    )
}
export {CsvUploader};