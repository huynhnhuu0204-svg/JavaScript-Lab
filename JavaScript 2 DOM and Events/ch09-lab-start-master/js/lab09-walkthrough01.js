var msg = document.getElementById("msgArea");
msg.value = "here is some text";

// Đổi tiêu đề trang
document.getElementById("pageTitle").innerHTML = "Even newer title";

// So sánh innerHTML và innerText
msg.value = document.getElementById("first").innerHTML;
msg.value = document.getElementById("first").innerText;

// Đọc thuộc tính class
msg.value = "My class is " + msg.getAttribute("class");

// Truy xuất theo TagName
var elem = document.getElementsByTagName("textarea");
elem[0].value = "selected by tag name";

var spans = document.getElementsByTagName("span");
for (var i = 0; i < spans.length; i++) {
    document.getElementById("msgArea").value += "\n" + spans[i].innerText;
}

// Truy xuất theo ClassName
document.getElementById("msgArea").value = "";
var counts = document.getElementsByClassName("count-number");
for (var i = 0; i < counts.length; i++) {
    document.getElementById("msgArea").value += "\n" + counts[i].innerText;
}

// Truy xuất bằng CSS Selector
var ps = document.querySelector("#first p");
document.getElementById("msgArea").value = ps.innerHTML;

var allPs = document.querySelectorAll("#first p");
for (var i = 0; i < allPs.length; i++) {
    document.getElementById("msgArea").value += allPs[i].innerHTML + "\n";
}

// Đổi thuộc tính và style (lưu ý nếu bật dòng setAttribute("class", "hidden") thì msgArea sẽ bị ẩn)
document.getElementById("msgArea").setAttribute("class", "hidden");
document.getElementById("features").style.backgroundColor = "green";
