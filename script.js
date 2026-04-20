const qoutes = [
{
qoute: "Be yourself; everyone else is already taken.",
author: "Oscar Wilde"
},
{
qoute: "I'm selfish, impatient and a little insecure. I make mistakes, I am out of cont",
author: "Marilyn Monroe"
},
{
qoute: "So many books, so little time.",
author: "Frank Zappa"
},

{

qoute: "Two things are infinite: the universe and human stupidity; and I'm not sure ab",
author: "Albert Einstein"
},
{
qoute: "A room without books is like a body without a soul.",
author: "Marcus Tullius Cicero"
},
{
qoute : "who you ane and",
author: "Bernard M. Baruch"
},
{
qoute: "hi",

author:"what you feel, because those who mind don't matter, and"
}

]
function generate(){
let radomIndex = Math.floor(Math.random() * qoutes.length);
document.getElementById("quote").innerText = qoutes[radomIndex].qoute;
document.getElementById("author").innerText = qoutes[radomIndex].author;
}
