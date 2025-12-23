function calculature(number1,number2,amalgar){
    this.amalgar=amalgar;
    this.number1=number1;
    this.number2=number2;
    this.answer=function(){
       if(this.amalgar=="+"){return this.number1+this.number2}
       else if(this.amalgar=="-"){return this.number1-this.number2}
       else if(this.amalgar=="*"){return this.number1*this.number2}
       else if(this.amalgar=="/"){
            if(this.number2==0){return "Division by zero!"}
            else{return this.number1/this.number2}}
        else{return"the amalgar is not valid!"}

    }
}
function calculate(){
    let i=parseFloat(document.getElementById("i").value);
    let j=parseFloat(document.getElementById("j").value);
    let k=document.getElementById("k").value;
    let calc_1=new calculature(i,j,k);
    let result=calc_1.answer()
    document.getElementById("result").innerHTML="answer: "+result;

}
//https://search.eitaa.com/?url=https://bucolic-belekoy-5ecb02.netlify.app/ آدرس سایت
//My-Drop-Site رمز سایت