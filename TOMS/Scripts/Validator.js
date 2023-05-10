var $validator = {

    alphanumericonly: function (e) {
        
        var regex = new RegExp("^[a-zA-Z0-9 ]+$");
        var str = String.fromCharCode(!e.charCode ? e.which : e.charCode);
        if (regex.test(str)) {
            return true;
        }

        e.preventDefault();
        return false;
    },
    alphanumWOSpecial: function (e) {
        
        var regex = new RegExp("^[a-zA-Z0-9]+$");
        var str = String.fromCharCode(!e.charCode ? e.which : e.charCode);
        if (regex.test(str)) {
            return true;
        }

        e.preventDefault();
        return false;
    },

    numbersonly: function (e) {
        
        var regex = new RegExp("^[0-9]+$");
        var str = String.fromCharCode(!e.charCode ? e.which : e.charCode);
        if (regex.test(str)) {
            return true;
        }

        e.preventDefault();
        return false;
    },



    alphanumWSpecial: function (e) {
        
        var regex = new RegExp("^[a-zA-Z0-9 +-]+$");
        var str = String.fromCharCode(!e.charCode ? e.which : e.charCode);
        if (regex.test(str)) {
            return true;
        }

        e.preventDefault();
        return false;
    },

    BloodGroupalphanumericonly: function (e) {
        
        var regex = new RegExp("^[a-zA-Z1-2+- ]+$");
        var str = String.fromCharCode(!e.charCode ? e.which : e.charCode);
        if (regex.test(str)) {
            return true;
        }

        e.preventDefault();
        return false;
    },
    alphaonly: function (e) {
        
        var regex = new RegExp("^[a-zA-Z ]+$");
        var str = String.fromCharCode(!e.charCode ? e.which : e.charCode);
        if (regex.test(str)) {
            return true;
        }

        e.preventDefault();
        return false;
    },


    fnValidatePAN: function (Obj) {
        if (Obj == null) Obj = window.event.srcElement;
        if (Obj.value != "") {
            ObjVal = Obj.value.toUpperCase();
            var panPat = /^([a-zA-Z]){5}([0-9]){4}([a-zA-Z]){1}?$/;
            var code = /([P])/;
            var code_chk = ObjVal.substring(3, 4);
            if (ObjVal.search(panPat) == -1) {
                $app.showAlert("First 5 digits shall be alphabets,\n Next 4 digits shall be number,\n Last 1 digit shall be alphabet,Length should be 10 Digits", 4);
                Obj.focus();
                return false;
            }
            if (code.test(code_chk) == false) {
                $app.showAlert("Invaild PAN Card No.Fourth Letter in PAN card number must be 'P'", 4);
                Obj.focus();
                return false;
            }
        }
    },



    IsNumeric: function (e, ID) {

        var keyCode = e.which ? e.which : e.keyCode
        value = document.getElementById(ID).value + String.fromCharCode(keyCode);
        if (keyCode >= 48 && keyCode <= 57) {

        }
        else
            return false;
    },


    checkEmail: function (id) {

        var email = document.getElementById(id);
        var filter = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;

        if (!filter.test(email.value)) {
            $app.showAlert('Please provide a valid email address', 3);
            //alert('Please provide a valid email address');
            $('#' + id).val('');
            email.focus;
            return false;
        }
    },
    moneyvalidation: function (target) {

        var regex = /^\d{0,10}(\.\d{0,2})?$/;
        if (!regex.test($('#' + target).val())) {
            $('#' + target).val('');
            $app.showAlert('Please provide valid amount and provide two digit after a decimal point', 3);
            //alert("please provide valid amount and provide two digit after a decimal point");

        }

    },
    Age: function (id) {
        var age = document.getElementById(id).value;
        if (age === "") {
            return true;
        }

        // convert age to a number
        age = parseInt(age, 10);
        if (isNaN(age)) {
            document.getElementById(id).value = '';
            return false;

            //}
            //check if age is a number or less than 1 or greater than 100
            if (isNaN(age) || age < 1 || age > 100) {
                document.getElementById(id).value = '';
                $app.showAlert('The age must be a number between 1 and 100', 3);
                return false;
            }
        }
    },

    checkDecimal: function (evt, Digcount) {
        var e = window.event || evt;
        var charCode = e.which || e.keyCode;

        if (charCode > 31 && (charCode < 48 || charCode > 57)) {
            var parts = evt.target.value.split('.');
            if (parts.length == 1 && charCode == 46) {
                return true;
            } else if (charCode >= 37 && charCode <= 40) {
                return true;
            }
            else {
                if (charCode == 45) {

                    if (evt.target.value == "") {
                        return true;
                    } else {
                        return false;
                    }
                } else {

                    return false;
                }
            }
        }
        var period = evt.target.value.indexOf('.');
        if (period != -1) {
            var parts = evt.target.value.split('.');
            var Count = parts[1].length;
            var CharPos = evt.target.selectionStart;
            var dotPos = evt.target.value.indexOf(".");
            if (CharPos > dotPos && dotPos > -1 && (parts[1].length >= Digcount)) {
                if (charCode == 8 || charCode == 46) {
                    return true;
                } else {
                    return false;
                }
            }
        }
        return true;
    },
    CheckMobilNo: function (id) {
  
       
       var phone = $('#' + id).val();

        phone = phone.replace(/[^0-9]/g,'');
        if (phone.length != 10)
        {                
            $('#' + id).val('');
            $app.showAlert('The Mobile no must be a number 10 number', 4);
            $('#' + id).focus();
            return false;
        }else
        {
            return true;
        }
      
    },
};

