let formValidate=(formerror)=>
{
    let errors={}
    let mobileRegex=/^[6-9][0-9]/

    if(formerror.password===""){
        errors.password="Password is Mandatory"
    }
    else if(formerror.password.length < 8){
        errors.password="Password must contain 8 characters"
    } 

    if (formerror.mobile === "") {
        errors.mobile = "Mobile Is Mandatory"
    }
    else if (!mobileRegex.test(formValues.fullname)) {
        errors.mobile = "Invalid mobile number"
    }
    return errors
}

export {formValidate}