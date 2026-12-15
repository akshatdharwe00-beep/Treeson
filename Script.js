
const facts = [
    "Forests provide habitats for countless species.",
    "Oceans help regulate Earth's climate.",
    "Trees absorb carbon dioxide as they grow.",
    "Coral reefs support a huge diversity of marine life.",
    "Wetlands help filter water and reduce flooding.",
    "Biodiversity makes ecosystems more resilient."
];

function newFact() {
    const randomIndex = Math.floor(Math.random() * facts.length);

    document.getElementById("fact").textContent =
        facts[randomIndex];
}
