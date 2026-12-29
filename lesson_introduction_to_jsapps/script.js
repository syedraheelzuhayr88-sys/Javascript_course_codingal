var choice = prompt("Welcome to Area Calculator. \n please enter your choice. \n 1. area of rectangle \n 2. area of triangle \n 3. area of circle \n 4. area of parallelogram.");
if (choice == '1') {
    var l = prompt('Enter the Length of rectangle');
    var b = prompt('Enter the breadth of rectangle');
    var result = Number(l) * Number(b);
    alert('Area of rectangle is ' + result);
}
if (choice == '2') {
    var h = prompt('Enter the height of the triangle');
    var b = prompt('Enter the base of the triangle');
    var result = Number(h) * Number(b) / 2;
    alert('Area of triangle is ' + result);
}
if (choice == '3') {
    var r = prompt ('enter the radius of the circle');
    var result = 3.14 * Number(r) * Number(r);
    alert('Area of circle is ' + result);
}
if (choice == '4') {
    var h = prompt('enter the height of your parallelogram');
    var cb = prompt('enter the base of your parallelogram');
    var result = Number(h) * Number(cb);
    alert('The area is ' + result);
}

