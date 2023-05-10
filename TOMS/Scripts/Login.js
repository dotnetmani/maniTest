var $login = {    
    doLogin: function () {
        $('.lod').show();
        
        if ($("#txt_emp_id_login").val() == "" || $("#txt_emp_password_login").val() == "") {
            $('#dvError').removeClass('nodisp');
            $('#lblError').text('Username and Password should not empty!!.');
 	   $('.lod').hide();
            return false;
        }
        else {
            var usr = { employeeid: $("#txt_emp_id_login").val(), employee_pwd: $("#txt_emp_password_login").val() };          

            $.ajax({
                type: 'POST',
                url: 'Authentication/Login_check',
                contentType: 'application/json; charset=utf-8',
                data: JSON.stringify({ employeeid: $("#txt_emp_id_login").val(), employee_pwd: $("#txt_emp_password_login").val() }),
                // dataType: 'json',
                success: function (data) {
                    
                    if (data.success) {                       
                        window.location.href = data.result;                        
                    }
                    else {
                        $('#dvError').removeClass('nodisp');
                        $('#lblError').text(data.result);
                        $('.lod').hide();
                    }
                },
                error: function (data) {
                    $('#dvError').removeClass('nodisp');
                    $('#lblError').text('There is some error.Please try again later.');
                    window.location = window.location.origin;
                    $('.lod').hide();
                }, Complete: function () {
                    
                }
            });
        }
    }

}