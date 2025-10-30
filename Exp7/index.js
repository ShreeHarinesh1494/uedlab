function checkyear()
{
    const year = document.getElementById("year").value;
    const result = document.getElementById("res");
    if(year==="")
    {
        result.innerText = "Enter the Year";
        result.style.color="red";
    }
    else if((year%4===0 && year%100!=0) || year%400===0)
    {
        result.innerText = year+" is a Leap Year";
        result.style.color="green";
    }
    else 
    {
        result.innerText = year+" is a not Leap Year";
        result.style.color="red";
    }
}