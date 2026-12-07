function outputBox(num) {
    var boxClass = (num % 2 == 0) ? "movingDiv" : "movingDiv";
    var boxId = "div" + num;
    var content = "<div class='" + boxClass + "' id='" + boxId + "'>This is div " + num + "</div>";
    return content;
}

for (var i = 1; i <= 5; i++) {
    document.write(outputBox(i));
}

console.log("Walkthrough 08 loaded");