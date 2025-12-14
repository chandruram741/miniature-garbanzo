function readFile() {
    const fileInput =document.getElementById('fileInput');
    const file=fileInput.files[0];// Get the first selected file

    if(file) {
  const reader = new FileReader();

  reader.onload= function(e) {
    const content = e.target.result;
    document.getElementById('fileContent').textContent=content;

  };
  reader.readAsText(file); // Read the file as text
}else{
    document.getElementById('fileContent').textContent='No file selected.';
}
    }
