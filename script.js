let vocab = {};
let reverseVocab = {};
let nextId = 0;

// Special tokens
const specialTokens = ["<PAD>", "<UNK>", "<START>", "<END>"];

// Add special tokens first
specialTokens.forEach(token => {
    vocab[token] = nextId;
    reverseVocab[nextId] = token;
    nextId++;
});

function learnVocab() {
    let text = document.getElementById("inputText").value.trim();
    let words = text.split(/\s+/);

    words.forEach(word => {
        if (!(word in vocab)) {
            vocab[word] = nextId;
            reverseVocab[nextId] = word;
            nextId++;
        }
    });

    document.getElementById("vocabDisplay").textContent = JSON.stringify(vocab, null, 2);
}

function encodeText() {
    let text = document.getElementById("inputText").value.trim();
    let words = text.split(/\s+/);

    let encoded = ["<START>", ...words, "<END>"].map(word => {
        return vocab[word] !== undefined ? vocab[word] : vocab["<UNK>"];
    });

    document.getElementById("encodedOutput").textContent = encoded.join(" ");
}

function decodeText() {
    let encodedStr = document.getElementById("encodedOutput").textContent.trim();
    if (!encodedStr) return;

    let ids = encodedStr.split(" ").map(num => parseInt(num));

    let decoded = ids.map(id => reverseVocab[id] || "<UNK>");
    document.getElementById("decodedOutput").textContent = decoded.join(" ");
}
