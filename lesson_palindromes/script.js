function checkPalindrome() {
    var myString = document.getElementById("word").value;
    var input = myString.replace(/[^A-Z0-9]/ig, "").toLowerCase();
    var reversedInput = input.split('').reverse().join('');
    if (input === reversedInput && input !== "") {
        document.getElementById("result").innerHTML = myString + " is a palindrome!";
    } else {
        document.getElementById("result").innerHTML = myString + " is not a palindrome...";
    }
}