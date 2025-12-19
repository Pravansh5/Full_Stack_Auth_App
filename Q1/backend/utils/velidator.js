export const isValidEmail=(email) =>{
    if(typeof email!="string") return false;
    email=email.trim();
    if(email.includes(" ")) return false;
    const part =email.split("@");
    if(part.length!=2) return false;
    const [local,domain]=part;
    if(!local ||!domain) return false;
    if(!domain.includes("."))return false;
    const domainParts=domain.split(".");
    if(domainParts.some(part=>part.length==0))return false;
    return true;
}

export const isValidPass=(password)=>{
    if(typeof password !="string")return false;
    if(password.length<8) return false;
    let hasCapitalLetter=false;
    let hasNumber=false;
    let hasSmallLetter=false;
    let hasSpecialCharacter=false;
    for(let i=0;i<password.length;i++){
        let char=password[i];
        if(char>="A" && char<="Z"){
            hasCapitalLetter=true;
        }
        else if(char>="a" && char<="z"){
            hasSmallLetter=true;
        }
        else if(char>="0" && char<="9"){
            hasNumber=true;
        }
        else{
            hasSpecialCharacter=true;
        }
    }
    return hasCapitalLetter&& hasNumber && hasSmallLetter && hasSpecialCharacter;
}