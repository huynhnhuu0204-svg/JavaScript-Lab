/* jshint -W069 */
var s1 = new String("Test");
var s2 = "Test";

document.write("<br>s1 = " + s1 + " (type: " + typeof s1 + ")");
document.write("<br>s2 = " + s2 + " (type: " + typeof s2 + ")");

if (s1 == s2) {
    document.write("<br>s1 == s2 is true (same value)");
} else {
    document.write("<br>s1 == s2 is false");
}

if (s1 === s2) {
    document.write("<br>s1 === s2 is true (same value and type)");
} else {
    document.write("<br>s1 === s2 is false (different types)");
}

var s3 = s1.toString();
document.write("<br>s3 = " + s3 + " (type: " + typeof s3 + ")");
if (s3 === s2) {
    document.write("<br>s3 === s2 is true");
}

var now = new Date();
document.write("<br><br>Current Date: " + now);
document.write("<br>Year: " + now.getFullYear());
document.write("<br>Month (0-11): " + now.getMonth());
document.write("<br>Day of Month: " + now.getDate());

document.write("<br><br>Math.PI = " + Math.PI);
document.write("<br>Math.sqrt(16) = " + Math.sqrt(16));
document.write("<br>Math.round(4.6) = " + Math.round(4.6));
document.write("<br>Math.floor(4.6) = " + Math.floor(4.6));
document.write("<br>Math.ceil(4.2) = " + Math.ceil(4.2));
document.write("<br>Math.random() = " + Math.random());

console.log("Lab 08 Walkthrough 06 - s1:", s1, "| s2:", s2);
console.log("Lab 08 Walkthrough 06 - Date:", now);
console.log("Lab 08 Walkthrough 06 - Random:", Math.random());
/* add code below this */

