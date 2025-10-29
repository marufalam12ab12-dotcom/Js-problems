function vowels (strings){
    let keep = 0;
    let str = 'aeiou';
    for(string of strings){
        for(stri of string)
        if(str.includes(stri)){
            keep++;
        }
    }
    return keep;
}
const strings = ['abul', 'babul','jabul','nihad'];
const result = vowels(strings);
console.log(result);
