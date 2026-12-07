
// this variable has global scope
var boxClass = 'movingDiv';

function outputBox(num) {
   var box = "<div class='" + boxClass + "' id='div" + num + "'>";
   box += "This is div " + num;
   box += "</div>";
   return box;
}

var boxClass = "movingDiv";

function outputBox(num) {
    var box = "<div class='" + boxClass + "' id='div" + num + "'>";
    box += "This is div " + num;
    box += "</div>";
    return box;
}

window.addEventListener("load", function () {
    // Exercise 9.5: Truy xuất #div1 sau khi trang đã load xong
    var divToGet = document.getElementById("div1");
    alert(divToGet.innerHTML);

    // Exercise 9.6: Gắn sự kiện mouseover cho các phần tử .movingDiv
    var divs = document.querySelectorAll(".movingDiv");
    for (var i = 0; i < divs.length; i++) {
        divs[i].addEventListener("mouseover", function (e) {
            alert("triggered by " + e.target.id);
        });
    }
});
