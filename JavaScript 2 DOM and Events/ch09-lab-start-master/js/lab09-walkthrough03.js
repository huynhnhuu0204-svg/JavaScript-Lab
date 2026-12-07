// Tạo phần tử <p> mới và thêm vào cuối #first
var first = document.getElementById("first");
var text = document.createTextNode("this is programmatically created");
var p = document.createElement("p");
p.appendChild(text);
first.appendChild(p);

// Xóa phần tử có id="deleteThisOne" khỏi #iconList
var icons = document.getElementById("iconList");
var itemToRemove = document.getElementById("deleteThisOne");
if (itemToRemove) {
    icons.removeChild(itemToRemove);
}
