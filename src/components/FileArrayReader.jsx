import React, { useState } from "react";

const FileArrayReader = ({ onDataReceived }) => {
  const [data, setData] = useState([
    { id: 1, value: "Hello" },
    { id: 2, value: "Hii" },
    // Add more dummy data as needed
    { id: 3, value: "How are you?" },
    { id: 4, value: "Good morning" },
    { id: 5, value: "Good evening" },
    { id: 6, value: "Welcome" },
    { id: 7, value: "Thank you" },
    { id: 8, value: "Please" },
    { id: 9, value: "Excuse me" },
    { id: 10, value: "Sorry" }
  ]);

  const handleFileInputChange = (event) => {
    const file = event.target.files[0];
    const reader = new FileReader();

    reader.onload = (e) => {
      const fileContent = e.target.result;
      const dataArray = fileContent.split(',');
      setData(dataArray);
      onDataReceived(dataArray);
    };

    reader.readAsText(file);
  };

  return (
    <input type="file" onChange={handleFileInputChange} />
  );
};

export default FileArrayReader;
