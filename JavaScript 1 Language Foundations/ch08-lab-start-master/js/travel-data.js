/* Hàm xuất danh sách Continents (mảng chuỗi) */
function outputContinents() {
    var html = "<ul class='list-group'>";
    for (var i = 0; i < continents.length; i++) {
        html += "<li class='list-group-item'><a href='#'>" + continents[i] + "</a></li>";
    }
    html += "</ul>";
    document.write(html);
}

/* Hàm xuất danh sách Popular Countries (mảng chuỗi) */
function outputCountries() {
    var html = "<ul class='list-group'>";
    for (var i = 0; i < countries.length; i++) {
        html += "<li class='list-group-item'><a href='#'>" + countries[i] + "</a></li>";
    }
    html += "</ul>";
    document.write(html);
}

/* Hàm xuất 1 bài viết (post object) */
function outputPostRow(post) {
    var html = "<div class='row' style='margin-bottom: 20px; border-bottom: 1px solid #eee; padding-bottom: 15px;'>";
    html += "  <div class='col-md-4'>";
    html += "    <a href='post.php?id=" + post.id + "'>";
    html += "      <img src='images/travel/" + post.thumb + "' alt='" + post.title + "' class='img-responsive' style='max-width:100%;' />";
    html += "    </a>";
    html += "  </div>";
    html += "  <div class='col-md-8'>";
    html += "    <h2>" + post.title + "</h2>";
    html += "    <div class='details'>";
    html += "      Posted by <a href='#'>" + post.user + "</a>";
    html += "      <span class='pull-right' style='float:right;'>" + post.postdate + "</span>";
    html += "    </div>";
    html += "    <p class='excerpt' style='margin-top:10px;'>" + post.excerpt + "</p>";
    html += "    <p><a href='post.php?id=" + post.id + "' class='btn btn-primary btn-sm'>Read more</a></p>";
    html += "  </div>";
    html += "</div>";
    return html;
}

/* Hàm duyệt toàn bộ mảng posts */
function outputPosts() {
    for (var i = 0; i < posts.length; i++) {
        document.write(outputPostRow(posts[i]));
    }
}