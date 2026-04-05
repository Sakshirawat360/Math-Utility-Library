export function capitalizeFirst(str){
 if(!str) return ("");
 return str.charAt(0).toUpperCase() + str.slice(1)
}

export function reverseString(str){
return str.split("").reverse().join("")
}

export function countWords(str){
return str.split(" ").filter(word=> word!=="").length;
}

