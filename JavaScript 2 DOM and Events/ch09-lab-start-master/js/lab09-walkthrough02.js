var stories = document.getElementById("stories");

for (var i = 0; i < stories.childNodes.length; i++) {
    console.log(
        "child " + i + " = " + stories.childNodes[i] +
        " nodeType=" + stories.childNodes[i].nodeType
    );

    // Đổi màu nền xanh cho các node không phải Text node (nodeType != 3)
    if (stories.childNodes[i].nodeType != 3) {
        stories.childNodes[i].style.backgroundColor = "green";
    }
}
