

function guess(){
     
    let computer =  Math.floor(Math.random()*100)
    let user = document.getElementById('text').value;
    
    if (computer==user){

           document.getElementById('result').innerHTML='Your Guessing is Correct'
    }

    else{

        document.getElementById('result').innerHTML='Your Guessing is not Correct'
    }
        
}