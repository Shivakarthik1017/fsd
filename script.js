const database = [

{
name:"iphone",
title:"iPhone 14",
image:"https://m.media-amazon.com/images/I/61cwywLZR-L._SL1500_.jpg",
discount:20,

stores:[
{site:"Amazon",price:68999,link:"https://amazon.in"},
{site:"Flipkart",price:67999,link:"https://flipkart.com"},
{site:"Reliance Digital",price:69500,link:"https://reliancedigital.in"},
{site:"Croma",price:69000,link:"https://croma.com"}
]

},

{
name:"laptop",
title:"Gaming Laptop",
image:"https://rukminim2.flixcart.com/image/850/1000/xif0q/computer/s/g/8/-original-imaghzvkyz4ghycy.jpeg",
discount:25,

stores:[
{site:"Amazon",price:72000,link:"https://amazon.in"},
{site:"Flipkart",price:69999,link:"https://flipkart.com"},
{site:"Croma",price:71500,link:"https://croma.com"},
{site:"Reliance Digital",price:72500,link:"https://reliancedigital.in"}
]

}

]

let votes = 0

function dealScore(discount){

if(discount > 40) return "🔥 Excellent Deal"
if(discount > 25) return "⭐ Good Deal"
if(discount > 10) return "👍 Fair Price"
return "⚠️ Average Price"

}

function searchProduct(){

let input=document.getElementById("searchBox").value.toLowerCase()
let product=database.find(p=>p.name.includes(input))
let result=document.getElementById("result")

if(!product){
result.innerHTML="<h3 style='text-align:center'>Product not found</h3>"
return
}

let lowest=Math.min(...product.stores.map(s=>s.price))
let highest=Math.max(...product.stores.map(s=>s.price))
let savings=highest-lowest

let table=""

product.stores.forEach(store=>{

let highlight=store.price===lowest?"lowest":""

table+=`

<tr class="${highlight}">
<td>${store.site}</td>
<td>₹${store.price}</td>
<td><a class="buy" href="${store.link}" target="_blank">View Deal</a></td>
</tr>

`

})

result.innerHTML=`

<div class="product">

<h2>${product.title}</h2>

<img src="${product.image}">

<p id="timer">Flash deal ends in: 10:00</p>

<table>

<tr>
<th>Website</th>
<th>Price</th>
<th>Link</th>
</tr>

${table}

</table>

<p style="color:green;font-size:18px">
🏆 Best Price: ₹${lowest}
</p>

<p style="color:#ff3d00;font-weight:bold">
💰 You Save: ₹${savings}
</p>

<p>
Deal Score: ${dealScore(product.discount)}
</p>

<button class="vote-btn" onclick="voteDeal()">👍 Good Deal</button>
<span id="votes">${votes}</span>

<br><br>

<button class="save-btn" onclick="saveDeal('${product.title}')">❤️ Save Deal</button>

</div>

`

startTimer()

}

function voteDeal(){
votes++
document.getElementById("votes").innerText=votes
}

function startTimer(){

let time=600

let timer=setInterval(function(){

let minutes=Math.floor(time/60)
let seconds=time%60

document.getElementById("timer").innerText=
"Flash deal ends in: "+minutes+":"+seconds

time--

if(time<=0){
document.getElementById("timer").innerText="Deal expired"
clearInterval(timer)
}

},1000)

}

function saveDeal(name){

let saved=JSON.parse(localStorage.getItem("wishlist")) || []
saved.push(name)
localStorage.setItem("wishlist",JSON.stringify(saved))

alert("Saved to wishlist")

}

function showWishlist(){

let saved=JSON.parse(localStorage.getItem("wishlist")) || []
alert("Saved Deals: "+saved.join(", "))

}

function toggleDark(){
document.body.classList.toggle("dark")
}