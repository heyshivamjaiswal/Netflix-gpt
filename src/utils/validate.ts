export type ValidationResult = {
    isValid: boolean;
    error?: string;
}

export function ValidationFn(
    email: string, 
    password: string
): ValidationResult{

 const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
//email check
if(!regex.test(email)){
    return {isValid: false, error: "Invalid email"}
}

//password check
if(password.length < 6){
    return {isValid: false, error: "Password too short"}
}

return {isValid: true};
}