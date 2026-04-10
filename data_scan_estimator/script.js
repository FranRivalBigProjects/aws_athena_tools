function calc(){
let data=parseFloat(document.getElementById('a').value)||0;
let queries=parseFloat(document.getElementById('b').value)||0;
let compression=parseFloat(document.getElementById('c').value)||0;

let effectiveData = data * (1 - compression/100);
let cost = (effectiveData * queries) * 0.005;

let level = cost < 20 ? "Low query cost ✅" :
            cost < 100 ? "Moderate cost ⚖️" :
            "High query cost ⚠️";

let insights = "";
if(data > 1000) insights += "Large data scans. Optimize partitions.<br>";
if(compression < 50) insights += "Low compression. Use columnar formats.<br>";
if(queries > 100) insights += "High query volume. Optimize queries.<br>";

document.getElementById('result').innerHTML =
"Total Cost: $" + cost.toFixed(2) + "<br><br>" +
"Effective Data Scanned: " + effectiveData.toFixed(2) + " GB<br><br>" +
level + "<br><br>" + insights;
}
