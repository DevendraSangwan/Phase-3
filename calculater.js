let string = "";
let buttons = document.querySelectorAll('.button');
Array.from(buttons).forEach((button)=>{
  button.addEventListener('click', (e)=>{
    // if(e.target.innerHTML == '='){
    //   string = eval(string);
    //   document.querySelector('input').value = string;
    // }
    if(e.target.innerHTML=='='){
      try{
        let result=eval(string);
    
    if (isNaN(result) || result === Infinity || result === undefined) {
      alert("⚠️ Enter a valid calculation!");
      string = ""; 
      document.querySelector('input').value = string;
    } else {
      string = result;
      document.querySelector('input').value = string;
    }
  } catch (err) {
    
    alert("⚠️ Enter a valid calculation!");
    string = "";
    document.querySelector('input').value = string;
  }
}
    else if(e.target.innerHTML == 'AC'){
      string = ""
      document.querySelector('input').value = string;
    }
    else if(e.target.innerHTML=='C'){
        string=string.slice(0,-1);
        document.querySelector('input').value=string;
    }
    else if(e.target.innerHTML=='(' || e.target.innerHTML==')'){
        string= string +e.target.innerHTML;
        document.querySelector('input').value=string;
    }
    // else if(e.target.innerHTML=='%'){
    //     string= string+`(${string})/100`;
    //     document.querySelector('input').value=string;
    // }
    else if (e.target.innerHTML == '%') {
  try {
    let match = string.match(/(-?\d+\.?\d*)([+\-*/])(\d+\.?\d*)$/);
    if (match) {
      let num1 = parseFloat(match[1]);
      let operator = match[2];
      let num2 = parseFloat(match[3]);
      let percentValue = (num1 * num2) / 100; 

      string = string.replace(/(\d+\.?\d*)$/, percentValue);
      document.querySelector('input').value = string;
    } else {
      let lastNumMatch = string.match(/(\d+\.?\d*)$/);
      if (lastNumMatch) {
        let lastNum = parseFloat(lastNumMatch[0]);
        let percentValue = lastNum / 100;
        string = string.replace(/(\d+\.?\d*)$/, percentValue);
        document.querySelector('input').value = string;
      }
    }
  } catch (err) {
    console.log("Error in % logic:", err);
  }
}

    else{ 
    console.log(e.target)
    string = string + e.target.innerHTML;
    document.querySelector('input').value = string;
      }
  })
})