// QuoteGen Function
function QuoteGen() {
    const quotes = [
        {quote: "geeeeeeeet dunked on!",
        author: "Sans Undertale"
        },
        {quote: "Sandvich make me STROONG!",
        author: "Heavy TF2"
        },
        {quote: "Whatever Jumbo Josh told you is just one possible banger derived by BANBAN...",
        author: "Skibidi Face, MGSV"
        },
        {quote: "I think its time for the GOLEM to GO LEM!!",
        author: "John_Steeltoe"
        },
        {quote: "Wait, they should actually add that!",
        author: "The Brainrot Brothers"
        },
        {quote: "You either die a dog, or live long enough to see yourself become the dog",
        author: "Yorick008, Dog Time: The Movie"
        },
        {quote: "Stand by for Titanfall! I love saying that...",
        author: "Davis"
        },
        {quote: "Keep moving forward! They're trying to corner us!",
        author: "Titanfall Grunt #14324"
        },
        {quote: "Tubular!",
        author: "Jimmy Lightning"
        }
    ];

    let arrayIndex = Math.floor(Math.random() * 9)

    document.getElementById("quotation").innerHTML = quotes[arrayIndex].quote;
    document.getElementById("author").innerHTML = quotes[arrayIndex].author;


}

window.onload = function () {
    QuoteGen();
    document.getElementById("generate").addEventListener('click', QuoteGen)
}