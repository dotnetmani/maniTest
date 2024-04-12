
var $app = {
    //$rootUrl:"/localhost:2911/",
    //baseUrl: $rootUrl,
    MenuId: null,
    MenuName:null,
    secureformCommand: null,
    secureRoleformCommand: null,
    secureFormRights: null,
    fileName: '',
    PreTabName: '',
    AppId: '',
    WFAppId: '',
    WFPanel: '',
    Fromdt: '',
    Todt: '',
    WFApp_Name: '',
    WFTask_Name: '',
    ChinaWF: '',
    WFTitle: '',
    hisClr: '20240402',
    DynamicAppId: '',
    DynamicValue: '',
    WFSingle: 'No',
    CommonWF: 'No',
    Luser: '',
    Lrole: '',
    PType: '',

    //  formRoleId:$("#hdnId").val(),

    CallControler: function (context) {
               
        $(".overlay").show();
        var id = context.id;       
        var DivBodycontent = $("#renderViews");
        $.ajax({
            
            type: 'GET',
            url: window.location.origin + "/Home/Do" ,
            data: { "actionVal": id },
            //dataType: "text/html",
          
            success: function (data) {
                $app.CheckSessionExpired(data);
                DivBodycontent.html('');
                DivBodycontent.html(data);
                $app.MenuId = id;
                $app.MenuName = $('#' + id).text().trim();
                $app.AppId = $app.getAppID();
                $app.AppHistroySp = $app.getAppHistorySp();
                if (id.indexOf("Report_") >= 0)
                {
                    $('#dvTitle').html('<h4>Report</h4>');
                    $('#lblReportTitle').text($app.MenuName);
                }
                else
                {
                    if ($app.WFSingle != "Yes") {
                        $('#dvTitle').html('<h4>' + $('#' + id).html().replace('<p>', '').replace('</p>', '') + '</h4>');
                    } else {
                        $('#dvTitle').html('<h4>' + $app.WFApp_Name + '</h4>');
                        if ($app.MenuName == "") {
                            $app.MenuName = $app.WFApp_Name;
                        }
                    }
                }
               

            },
            error: function (xhr, ajaxOptions, thrownError) {
                $(".overlay").hide();
            },
            complete:function(){
                $(".overlay").hide();
                $('#home').show();            
            }
        });



    },
    showAlert: function (message, type) {

        var preMessage = '';
        switch (type) {
            case 1:
                type = 'info';
                preMessage = 'Info!';
                break;
            case 2:
                type = 'success';
                preMessage = '';
                break;
            case 3:
                type = 'warning';
                preMessage = 'Warning!';
                break;
            case 4:
                type = 'danger';
                preMessage = '';
                break;
            default:
                type = 'info';
                break;
        }
        if ($("#alerts-container").length == 0) {
            // alerts-container does not exist, add it
            $("body").append($('<div id="alerts-container" class="modal-dialog" style="position: fixed;width: 50%; left: 30%; top: 0%; z-index:18000;">'));
        }
        $("#alerts-container").html('');
        // default to alert-info; other options include success, warning, danger
        //  type = type || "info";

        // create the alert div
        var alert = $('<div class="alert alert-' + type + ' fade in" role="alertdialog">').append(
               // $('<button type="button" class="close" data-dismiss="alert">').append("&times;")
               ' <a href="#" class="close" data-dismiss="alert" aria-label="close">&times;</a>'
            )
            .append('<strong>' + preMessage + ' </strong>' + message);

        // add the alert div to top of alerts-container, use append() to add to bottom
        $("#alerts-container").prepend(alert);

        // if closeDelay was passed - set a timeout to close the alert
        // if (closeDelay)
        window.setTimeout(function () {
            // alert.alert("close")
            $(".alert").fadeTo(1000, 0).slideUp(1000, function () {
                $(this).remove();
            });
        }, 3000);
    },
    clearSession: function (context) {
        
        if (context.StatusCode == 0) {
            window.location.href = $app.baseUrl;
        }
    },
    requiredValidate: function (target, event) {
        
        var isvalidated = true;
        $("#" + target + " .form-control").each(function () {
            if ($(this).attr('required') == "required") {
                if ($(this).val().trim() == '') {
                    $(this).val('');
                    $(this).focus();
                    isvalidated = false;
                    event.preventDefault();
                    return false;
                }
            }

        });
        return isvalidated;
    },
    clearControlValues: function (target) {
        
        $("#" + target + " .form-control").each(function () {
            if ($(this).prop('type') == "text") {
                $(this).val('');
            }
        });

    },
    applyseletedrow: function () {
        //  
        var table = $('.userTablehand').DataTable();
        $('.userTablehand tbody').on('click', 'tr', function () {
            $(".selected").removeClass("selected");
            $(this).toggleClass('selected');
        });
    },

    getrights: function (formname, operation) {

        var ret = true;
        $.each($app.secureFormRights, function (key, item) {
            //   
            if (item.formName == formname) {
                if (item[operation] == false)
                    ret = false;
            }
        });
        return ret;
    },
    checkMenu: function () {
        
        $.each($('#ulPayMenu li>a'), function (cnt, elemnt) {
            //   
            var elId = elemnt.id;

            if (elId != '') {
                if (!$app.getrights(elId, 'canVisible')) {
                    $('#ulPayMenu #' + elId).hide();
                }
            }

        });
    },

    /* custom Process Animation */
    showProcess: function () {

        if ($("#alerts-container").length == 0) {
            // alerts-container does not exist, add it
            $("body").append($('<div id="alerts-container" class="modal-dialog" style="position: fixed;width: 50%; left: 30%; top: 0%; z-index:18000;">'));
        }
        $("#alerts-container").html('<html><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>.loader {border: 16px solid #f3f3f3;border-radius: 50%;'+
            'border-top: 16px solid #3498db;width: 120px;height: 120px;-webkit-animation: spin 2s linear infinite; /* Safari */animation: spin 2s linear infinite;}'+
        '/* Safari */@-webkit-keyframes spin { 0% { -webkit-transform: rotate(0deg); } 100% { -webkit-transform: rotate(360deg); }}@keyframes spin {0% { transform: rotate(0deg); }'+
        '100% { transform: rotate(360deg); }}</style></head><body><div class="loader"></div></body></html>');        
    },

    CheckSessionExpired:function(context)
    {
        
        if(typeof context.result != "undefined") 
        {
            if (context.result == "Signout") {
                $app.showAlert('Your Session expired',4);
                window.location = window.location.origin;
                return false;
            }
              
        }
    },


    /* Progress bar execute, while loading an event in project */
    showProgressModel: function () {
        ModalPopups.Indicator("progressModelId", "Please wait", "<div style=''>" +
                        "<div style='float:left;'><img src='assets/images/spinner.gif'></div>" +
                        "<div style='float:left; padding-left:10px;'>" +
                        "Loading Page" +
                        "<br/>" +
                        "This may take few seconds." +
                        "</div>",
                        {
                            width: 300,
                            height: 100

                        });

        if (/MSIE (\d+\.\d+);/.test(navigator.userAgent)) {
            var ieversion = new Number(RegExp.$1)
            if (ieversion >= 5) {//ieversion >= 9 || ieversion >= 8 || ieversion >= 7 || ieversion >= 6 ||
                setTimeout('ModalPopups.Close(\"progressModelId\");', 1200);
            }
        }
    },
    /* Close the progress model*/
    hideProgressModel: function () {

        ModalPopups.Close("progressModelId");
    },
    /* Progress bar execute, while loading an event in project */
    showDownloadProgressModel: function () {
        ModalPopups.Indicator("progressModelId", "Please wait", "<div style=''>" +
                            "<div style='float:left;'><img src='assets/images/spinner.gif'></div>" +
                            "<div style='float:left; padding-left:10px;'>" +
                            "Downloading" +
                            "<br/>" +
                            "The file is downloading, please wait..." +
                            "</div>",
                            {
                                width: 300,
                                height: 100

                            });
        if (/MSIE (\d+\.\d+);/.test(navigator.userAgent)) {
            var ieversion = new Number(RegExp.$1)
            if (ieversion >= 5) {//ieversion >= 9 || ieversion >= 8 || ieversion >= 7 || ieversion >= 6 ||
               setTimeout('ModalPopups.Close(\"progressModelId\");', 1200);
            }
        }
    },

    downloadSync: function (url, data) {
        
        console.log(data);
        $app.showDownloadProgressModel();
        url = $app.baseUrl + url;
        $.fileDownload(url, {
            //preparingMessageHtml: "We are preparing your report, please wait...",
            //failMessageHtml: "There was a problem generating your report, please try again.",
            httpMethod: "POST",
            data: data//$(this).serialize()
           , successCallback: function (url) {
               
               $app.hideProgressModel();
           },
            failCallback: function (responseHtml, url) {
                $app.hideProgressModel();
                $app.showAlert('File not found', 4);

            }
        });
        // e.preventDefault(); //otherwise a normal form submit would occur
        return false;
    },
    downloadAsync: function (url, data) {
        url = $app.baseUrl + url;
        $app.showAlert('The File download has been started.', 1);
        $.fileDownload(url)
               .done(function () {
                   $app.showAlert('The File has been download.', 2);
               })
               .fail(function () {
                   $app.showAlert('The File has not been download.', 4);
               });

        return false; //this is critical to stop the click event which will trigger a normal file download
    },
    //----
    formRights: function () {
        
        $.ajax({
            url: $rootUrl + "Home/GetUserFormrights",
            data: JSON.stringify({ roleId: $("#hdnId").val() }),
            dataType: "json",
            contentType: "application/json",
            type: "POST",
            success: function (jsonResult) {
                $app.CheckSessionExpired(jsonResult);
                switch (jsonResult.Status) {
                    case true:
                        var p = jsonResult.result;
                        //  $app.formRights = p;

                        console.log(p);
                     
                        $app.secureFormRights = p;
                        $app.checkMenu();
                        break;
                    case false:
                        $app.showAlert(jsonResult.Message, 4);
                        //alert(jsonResult.Message);
                        break;
                }
            },
            complete: function () {

            }
        });
    },//loadFormRights()
    //---
  
    formRoleCommand: function () {//need to work 

        
        $.ajax({
            url: $rootUrl + "Setting/GetRoleFormSetting",
            data: JSON.stringify({ roleId: $("#hdnId").val() }),
            dataType: "json",
            contentType: "application/json",
            type: "POST",
            success: function (jsonResult) {
                $app.CheckSessionExpired(jsonResult);
                //    var out = msg.result;
                ////    $RoleFormCommandSetting.roleFormCommandObject = out;
                //    console.log(out);
                //    for(var i = 0; i < out.length; i++)
                //    {
                //        if (p[i].isRead == true) {
                //            $app.secureRoleformCommand = out;
                //            $app.applyFormroleCommand();
                //        }
                //    }
                /* setTimeout(function () {
                     callback({
                         draw: data.draw,
                         data: out,
                         recordsTotal: out.length,
                         recordsFiltered: out.length
                     });
     
                 }, 50); */
                //       $app.clearSession(jsonResult);


                switch (jsonResult.Status) {
                    case true:
                        var p = jsonResult.result;
                        for (var i = 0; i < p.length; i++) { //------



                            //-- $app.secureFormCommand = p;
                            // --$app.applyFormCommand();
                            $app.secureRoleformCommand = p;
                            $app.applyFormroleCommand();
                            //  }
                        }
                        break;
                    case false:
                        $app.showAlert(jsonResult.Message, 4);
                        //alert(jsonResult.Message);
                        break;
                }
            },
            complete: function () {

            }
        });
    },//loadFormRights()
    //------------
    
    applyFormroleCommand: function () {

        $("*[data-rolecmd]").each(function (i, elmnt) {
            var cmdName = $(elmnt).attr("data-rolecmd");
            $.each($app.secureRoleformCommand, function (ind, obj) {
                if (obj.commandName.trim() == cmdName.trim()) {
                    if (!obj.isRequired) {
                        $(elmnt).prop('required', false);
                    }
                    if (obj.isRequired) {
                        $(elmnt).prop('required', true);
                    }
                    if (!obj.isWrite) {
                        $(elmnt).prop("disabled", true);
                        $(elmnt).prop("readonly", true);

                    } else {

                    }
                    //if (obj.isWrite) {      //--
                    //    $(elmnt).prop("disabled", false);
                    //    $(elmnt).prop("readonly", false);
                    //}
                    if (!obj.isRead) {
                        $(elmnt).addClass('hide');
                        $(elmnt).parent().parent().addClass('hide');
                    }
                }

            });

        });
    },

    getDynamicAppID: function () {
        

        $.ajax({

            url: window.location.origin + "/Master/GetAppID_Dynamic",
            data: JSON.stringify({ AppID: $app.DynamicAppId, strVal: $app.DynamicValue }),
            dataType: "json",
            contentType: "application/json",
            type: "POST",
            async: false,
            success: function (jsonResult) {
                
                $app.CheckSessionExpired(jsonResult);
                $("#htnAppID").val(jsonResult.result);
            }
            ,
            error: function (msg) {
                console.log(msg);
            }

        });
    },

    getAppID: function () {

        return $("#htnAppID").val();
    },
    getAppHistorySp: function () {

        return $("#htnAppHistroySp").val();
    },
    getIP: function () {
        
    $.getJSON("http://jsonip.com/?callback=?", function (data) {
        alert(data.ip);
    });
    }
};
