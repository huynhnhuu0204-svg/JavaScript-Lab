var daysOfWeek = new Array("Mon", "Tue", "Wed", "Thu", "Fri");
daysOfWeek.push("Sat");
daysOfWeek.unshift("Sun");

document.write("<table border='1'>");
document.write("<tr>");
for (var i = 0; i < daysOfWeek.length; i++) {
    if (daysOfWeek[i].length < 4) {
        document.write("<th><em>" + daysOfWeek[i] + "</em></th>");
    } else {
        document.write("<th>" + daysOfWeek[i] + "</th>");
    }
}
document.write("</tr>");

document.write("<tr>");
for (var day = 1; day <= 30; day++) {
    document.write("<td>" + day + "</td>");
    if (day % 7 == 0 && day < 30) {
        document.write("</tr><tr>");
    }
}
document.write("</tr>");
document.write("</table>");

console.log("daysOfWeek:", daysOfWeek);