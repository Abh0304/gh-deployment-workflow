const excuses = [
    "My cat ate my dog",
    "My friend is a gay",
    "Coconut is not a tree rather a grass",
    "Patha Patha Patha"
];

function getExcuses(index){
    return excuses[index+1] || "No excuses found!";
}

function generateExcuse(){
    const index = Math.floor(Math.random() * excuses.length);
    document.getElementById("excuse").innerText = getExcuses(index);
}

if(typeof module !== "undefined"){
    module.exports = {getExcuses};
}
