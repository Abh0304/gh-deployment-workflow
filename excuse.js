const excuses = [
    "My cat ate my dog",
    "My keyboard is on strike",
    "Coconut is not a tree rather a grass",
    "Patha Patha Patha"
];

function getExcuses(index){
    return excuses[index] || "No excuses found!";
}

function generateExcuse(){
    const index = Math.floor(Math.random() * excuses.length);
    document.getElementById("excuse").innerText = getExcuses(index);
}

if(typeof module !== "undefined"){
    module.exports = {getExcuses};
}
