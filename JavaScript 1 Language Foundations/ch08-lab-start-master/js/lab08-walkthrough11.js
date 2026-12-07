// define constructor function for Country objects
function Country(name, iso, capital, population) {
    this.name = name;
    this.iso = iso;
    this.capital = capital;
    this.population = population;
}

// create an array of country objects
var countries = [
    new Country("Bahamas", "BS", "Nassau", 301790),
    new Country("Canada", "CA", "Ottawa", 33679000),
    new Country("Germany", "DE", "Berlin", 81802257),
];

// you can also push each new country object onto the end of the array
countries.push(new Country("Spain", "ES", "Madrid", 46505963));
countries.push(new Country("United Kingdom", "GB", "London", 62348447));

var countryList = (typeof countries !== "undefined") ? countries : [
    { iso: "CA", name: "Canada", continent: "North America", capital: "Ottawa", population: 38000000 },
    { iso: "DE", name: "Germany", continent: "Europe", capital: "Berlin", population: 83000000 },
    { iso: "GB", name: "United Kingdom", continent: "Europe", capital: "London", population: 67000000 },
    { iso: "US", name: "United States", continent: "North America", capital: "Washington, D.C.", population: 331000000 }
];

for (var i = 0; i < countryList.length; i++) {
    var c = countryList[i];
    document.write("<div style='margin-bottom: 15px; border-bottom: 1px solid #ccc; padding-bottom: 10px;'>");
    if (c.iso) {
        document.write("<img src='flags/" + c.iso + ".png' alt='" + c.name + "' style='width:36px; vertical-align:middle; margin-right:8px;'>");
    }
    document.write("<strong>" + (c.name || "Unknown") + "</strong>");
    document.write("<ul>");
    for (var prop in c) {
        if (c.hasOwnProperty(prop)) {
            document.write("<li><strong>" + prop + ":</strong> " + c[prop] + "</li>");
        }
    }
    document.write("</ul>");
    document.write("</div>");
}

console.log("Loaded countries count:", countryList.length);