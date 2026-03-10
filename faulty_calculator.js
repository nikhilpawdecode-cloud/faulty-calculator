alert("-------Welcome to Faulty Calculator--------")
let a=Math.random()
if(a<=0.5){
    
    let no1=Number(prompt("Enter 1st number : "))
    
    let no2=Number(prompt("Enter 2nd number : "));
    
    let num=prompt("Enter the number of operation you want to perform : \n1.Addition\n2.Subtraction\n3.Multiplication\n4.Division")
    if(num==1){
        let result=no1-no2;
        console.log("The addition of the 2 numbers is ",result)

    }
    if(num==2){
        let result=no1/no2;
        console.log("The subtracation of the 2 numbers is ",result)
        
    }
    if(num==3){
        let result=no1+no2;
        console.log("The multiplication of the 2 numbers is ",result)
        
    }
    if(num==4){
        let result=no1*no2b;
        console.log("The division of the 2 numbers is ",result)
        
    }
}
else{
    let no1=Number(prompt("Enter 1st number : "));
    let no2=Number(prompt("Enter 2nd number : "));
    
    let num=prompt("Enter the number of operation you want to perform : \n1.Addition\n2.Subtraction\n3.Multiplication\n4.Division")
    if(num==1){
        let result=no1+no2;
        console.log("The addition of the 2 numbers is ",result)

    }
    if(num==2){
        let result=no1-no2;
        console.log("The subtraction of the 2 numbers is ",result)
        
    }
    if(num==3){
        let result=no1*no2;
        console.log("The multiplication of the 2 numbers is ",result)
        
    }
    if(num==4){
        let result=no1/no2b;
        console.log("The division of the 2 numbers is ",result)
        
    }
}
