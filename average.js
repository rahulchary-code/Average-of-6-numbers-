function average(){
    num1 = document.getElementById('num1').value
        num2 = document.getElementById('num2').value
    num3 = document.getElementById('num3').value
    num4 = document.getElementById('num4').value
    num5 = document.getElementById('num5').value
    num6 = document.getElementById('num6').value
result = eval(num1) +eval(num2) +eval(num3) +eval(num4) +eval(num5) +eval(num6) ;
result = result /6;
alert(result)

}
function cleard(){
    flag = confirm("do you really wanto clear")
    if (flag) {
        
    
    document.getElementById('num1').value = ""
    document.getElementById('num2').value = ""
    document.getElementById('num3').value = ""
    document.getElementById('num4').value = ""
    document.getElementById('num5').value = ""
    document.getElementById('num6').value = ""
    }
}