

$importscreen = {
    fileData: null,
    fileResponseData: null,
    load: function () {
        //$('#lblselectedmenuTitle').text($app.MenuName);
        $('#MPtitle').html('<h2>' + $($app.MenuId).html() + '</h2>');
        $($app.fileName + ' .btnExSubmit').hide();

        $($app.fileName + ' .btnCheckData').on('click', function (event) {

            $importscreen.importProcess();
            return false;
        });

        $($app.fileName + ' .btnExSubmit').on('click', function (event) {
            $importscreen.importData();
            return false;
        });

        $($app.fileName + ' .btnFIHCheckData').on('click', function (event) {

            $importscreen.importFIHProcess();
            return false;
        });


        $($app.fileName + ' .btnInfoCheckData').on('click', function (event) {

            $importscreen.importInfoProcess();
            return false;
        });

        $($app.fileName + ' .btnExpenseCheckData').on('click', function (event) {

            $importscreen.importExpenseProcess();
            return false;
        });

        $($app.fileName + ' .btnP2PCheckData').on('click', function (event) {

            $importscreen.importP2PProcess();
            return false;
        });

        $($app.fileName + ' .btnMMPriceCheckData').on('click', function (event) {

            $importscreen.importMMInfoProcess();
            return false;
        });

    },
    importExcel: function () {

        $.ajax({
            type: 'GET',
            url: window.location.origin + '/Master/GetExceltemplate',
            data: { "ExcelFile": $app.fileName },
            success: function (data) {
                $app.CheckSessionExpired(data);
                window.location = window.location.origin + '/Master/GetExceltemplate'
            },
            complete: function () {

            }
        });
    },
    importPInfoExcel: function () {

        $.ajax({
            type: 'GET',
            url: window.location.origin + '/Master/GetPInfoExceltemplate',
            data: { "ExcelFile": $app.fileName, "PType": $app.PType },
            success: function (data) {
                $app.CheckSessionExpired(data);
                window.location = window.location.origin + '/Master/GetPInfoExceltemplate'
            },
            complete: function () {

            }
        });
    },
    importProcess: function () {
        $(".overlay").show();
        var data = [];
        $($app.fileName + " .DivApporver *").filter('select').each(function () {


            if ($(this).parent().css('display') != 'none') {
                if (this.id != '') {

                    //if (this.name.indexOf("_Appsel") >= 0) {
                    //    data.push(this.name.replace("_Appsel", "") + ':' + $(this).val())
                    //}
                    if ($(this).val() == 0) {

                        if (this.id.indexOf("GS") >= 0 || this.id.indexOf("Security") >= 0) {

                            if ($APPmasterGrid.BusLateCount != 0 || $APPmasterGrid.ForgotCardCount != 0) {

                                $app.showAlert("Please Select atleast one " + $('#' + this.id).parent().find('label').text().replace('**', '').trim().replace($('#' + this.id).parent().find('.step').text(), '').trim(), 4);
                                $(this).focus();
                                err = 1;
                                $(".overlay").hide();
                                return false;
                            }
                        }
                        else {

                            $app.showAlert("Please Select atleast one " + $('#' + this.id).parent().find('label').text().replace('**', '').trim().replace($('#' + this.id).parent().find('.step').text(), '').trim(), 4);
                            $(this).focus();
                            err = 1;
                            $(".overlay").hide();
                            return false;
                        }

                    }
                }
            }

        });
        $app.AppId = $app.getAppID();

        if ($($app.fileName + ' .fileinput-filename').text() != '') {
            var Selected = $app.fileName;
            var Selectedmenu = $app.fileName.replace("#P_", "");
            $.ajax({
                type: "POST",
                cache: false,
                async: false,
                url: window.location.origin + '/Master/ProcessImport',
                data: JSON.stringify({ "MenuId": Selected, xlImport: $importscreen.fileResponseData, aprvLst: data, AppID: $app.AppId }),
                dataType: "json",
                contentType: "application/json; charset=utf-8",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.Status) {
                        case true:


                            if (jsonResult.result.length > 0) {


                                $masterGrid.gridObject = jsonResult.result[0];
                                $masterGrid.gridData = JSON.parse(jsonResult.result[1]);
                                var modelContent = $masterGrid.createTable($masterGrid.gridObject, Selectedmenu);
                                $($app.fileName + ' .dvTable').html('');
                                $($app.fileName + ' .dvTable').html(modelContent);
                                $masterGrid.LoadMastergrid($masterGrid.gridObject);

                                if (jsonResult.result[2] == "Yes")
                                    $($app.fileName + ' .btnExSubmit').show();
                                else
                                    $($app.fileName + ' .btnExSubmit').hide();



                            }
                            else {
                                $app.showAlert('There is some error while importing the Excel File', 3);
                            }

                            break;
                        case false:
                            $app.showAlert(jsonResult.Message, 4);
                            break;
                    }
                },
                error: function (xhr, status, p3, p4) {


                    var err = "Error " + " " + status + " " + p3 + " " + p4;
                    if (xhr.responseText && xhr.responseText[0] == "{")
                        err = JSON.parse(xhr.responseText).Message;
                    console.log(err);
                    $(".overlay").hide();
                },

                complete: function () {



                    //For BusLate
                    var SwipeUploadable = $('#tblMasterGirdEmpeSwipeUpload_WF').dataTable().fnGetNodes();

                    //For Isolation Leave
                    var LeaveUploadable = $('#tblMasterGirdEmpLeaveUpload_WF').dataTable().fnGetNodes();



                    $APPmasterGrid.BusLateCount = 0;
                    $APPmasterGrid.ForgotCardCount = 0;
                    $APPmasterGrid.IsolationCount = 0;
                    if ($('#tblMasterGirdEmpLeaveUpload_WF').length > 0) {
                        $APPmasterGrid.TotalCount = LeaveUploadable.length;
                        $(".step").hide();
                    }
                    else {
                        $APPmasterGrid.TotalCount = SwipeUploadable.length;
                    }

                    for (i = 0; i < SwipeUploadable.length; i++) {

                        if ($(SwipeUploadable[i]).find("td:nth-child(6)").html().trim().toLowerCase().indexOf("bus late") >= 0) {
                            $APPmasterGrid.BusLateCount++;

                        }
                        if ($(SwipeUploadable[i]).find("td:nth-child(6)").html().trim().toLowerCase().indexOf("forgot card") >= 0) {
                            $APPmasterGrid.ForgotCardCount++;

                        }
                    }

                    if ($APPmasterGrid.BusLateCount >= 1) {
                        if ($APPmasterGrid.BusLateCount != $APPmasterGrid.TotalCount) {
                            $(".overlay").hide();
                            $app.showAlert('Bus late cannot mingled with other eswipe type', 4);
                            $($app.fileName + ' .btnExSubmit').hide();
                            return false;
                        }
                    }


                    if ($APPmasterGrid.ForgotCardCount >= 1) {
                        if ($APPmasterGrid.ForgotCardCount != $APPmasterGrid.TotalCount) {
                            $(".overlay").hide();
                            $app.showAlert('Forgot Card cannot mingled with other eswipe type', 4);
                            $($app.fileName + ' .btnExSubmit').hide();
                            return false;
                        }
                    }

                    for (i = 0; i < LeaveUploadable.length; i++) {

                        if ($(LeaveUploadable[i]).find("td:nth-child(6)").html().trim().toLowerCase().indexOf("mil") >= 0) {
                            $APPmasterGrid.IsolationCount++;

                        }
                    }


                    if ($APPmasterGrid.IsolationCount >= 1) {
                        if ($APPmasterGrid.IsolationCount != $APPmasterGrid.TotalCount) {
                            $(".overlay").hide();
                            $app.showAlert('Isolation Leave cannot mingled with other leave type', 4);
                            $($app.fileName + ' .btnExSubmit').hide();
                            return false;
                        }
                    }


                    $($app.fileName + " .DivApporver *").filter('select').each(function () {


                        if (this.id != '') {

                            if (this.id.indexOf("GS") >= 0 && $APPmasterGrid.BusLateCount == 0) {
                                $(this).parent().hide();
                            }
                            else if (this.id.indexOf("GS") >= 0 && $APPmasterGrid.BusLateCount != 0) {
                                $(this).parent().show();
                            }

                            if (this.id.indexOf("Security") >= 0 && $APPmasterGrid.ForgotCardCount == 0) {
                                $(this).parent().hide();
                            }
                            else if (this.id.indexOf("Security") >= 0 && $APPmasterGrid.ForgotCardCount != 0) {
                                $(this).parent().show();
                            }

                            if (this.id.indexOf("EHS") >= 0 && $APPmasterGrid.IsolationCount == 0) {
                                $(this).parent().hide();
                            }
                            else if (this.id.indexOf("EHS") >= 0 && $APPmasterGrid.IsolationCount != 0) {
                                $(this).parent().show();
                            }
                        }

                    });


                    // $('#Progress').modal('toggle');  //Hide Progress
                    $('#tblMasterGird' + Selectedmenu).DataTable().page.len(-1).draw();
                    $('#tblMasterGird' + Selectedmenu + '_length').hide();
                    $('.dataTables_filter>label').remove();
                    var Err = 0;
                    $('#tblMasterGird' + Selectedmenu + ' lable.error').each(function () {
                        if ($(this).text() == "Error") { Err = Err + 1; }
                    });
                    $('#lblerror').text(Err);
                    var Corrt = 0;
                    $('#tblMasterGird' + Selectedmenu + ' label.impok').each(function () {
                        if ($(this).text() == "Ready to Import") { Corrt = Corrt + 1; }
                    });
                    $('#lblcorrect').text(Corrt);
                    $('#lbltot').text(Err + Corrt);
                    $('#tblMasterGird' + Selectedmenu + '_filter').html($('.dvRecord').html() + $('#tblMasterGird' + Selectedmenu + '_filter').html());

                    //Update Table Header
                    $('#tblMasterGird' + Selectedmenu + ' th').each(function () {
                        if ($(this).text() == "Field_to be Updated") {
                            $(this).text($('input[name=field]:checked').val());
                        }
                    });
                    $('#tblMasterGird' + Selectedmenu + '_wrapper').css('overflow', 'auto');
                    //Hide Pagenation
                    $('.dataTables_paginate').hide();
                    $(".overlay").hide();
                }
            });
        } else {
            $app.showAlert("Please Choose the Excel file to be upload", 4);
            $(".overlay").hide();
        }
    },
    uploadfile: function () {

        $.ajax({
            type: "POST",
            url: window.location.origin + '/Master/UploadFile',
            contentType: false,
            processData: false,
            data: $importscreen.fileData,
            success: function (result) {
                $app.CheckSessionExpired(result);
                $importscreen.fileResponseData = result[0];
                //$('.fileinput-filename').html(result[0].fileName);
                $($app.fileName + ' .btnExSubmit').hide();

            },
            complete: function () {


            },
            error: function (xhr, status, p3, p4) {
                var err = "Error " + " " + status + " " + p3 + " " + p4;
                if (xhr.responseText && xhr.responseText[0] == "{")
                    err = JSON.parse(xhr.responseText).Message;
                console.log(err);
            }
        });
    },
    importData: function () {
        var err = 0;

        //$($app.fileName + " .DivApporver *").filter('select').each(function () {


        //    if (this.id != '') {

        //        if ($(this).val() == 0) {
        //            $app.showAlert("Please Select " + $('#' + this.id).parent().find('label').text().replace('**', '').replace($('#' + this.id).parent().find('.step').text(), '').trim(), 4);
        //            err = 1;
        //            return false;
        //        }
        //    }

        //});

        $($app.fileName + " .DivApporver *").filter('select').each(function () {

            if ($(this).parent().css('display') != 'none') {
                if (this.id != '') {

                    if ($(this).val() == 0) {

                        if (this.id.indexOf("GS") >= 0 || this.id.indexOf("Security") >= 0 || this.id.indexOf("EHS") >= 0) {

                            if ($APPmasterGrid.BusLateCount != 0 || $APPmasterGrid.ForgotCardCount != 0 || $APPmasterGrid.IsolationCount != 0) {

                                $app.showAlert("Please Select atleast one " + $('#' + this.id).parent().find('label').text().replace('**', '').trim().replace($('#' + this.id).parent().find('.step').text(), '').trim(), 4);
                                $(this).focus();
                                err = 1;
                                $(".overlay").hide();
                                return false;
                            }
                        }
                        else {

                            $app.showAlert("Please Select atleast one " + $('#' + this.id).parent().find('label').text().replace('**', '').trim().replace($('#' + this.id).parent().find('.step').text(), '').trim(), 4);
                            $(this).focus();
                            err = 1;
                            $(".overlay").hide();
                            return false;
                        }

                    }
                }
            }

        });




        if (err == 1) {
            return false;
        }
        $(".overlay").show();

        var Selected = $app.fileName;
        var Selectedmenu = $app.fileName.replace("#P_", "");

        var data = [];
        $($app.fileName + " .DivApporver *").filter('select').each(function () {



            //if (this.id != '') {

            //    if (this.name.indexOf("_Appsel") >= 0) {
            //        data.push(this.name.replace("_Appsel", "") + ':' + $(this).val())
            //    }
            //}
           
            if ($(this).parent().css('display') != 'none') {
                if (this.id != '') {

                    if (this.name.indexOf("_Appsel") >= 0) {

                        if (this.id.indexOf("GS") >= 0 || this.id.indexOf("Security") >= 0) {
                            if ($APPmasterGrid.BusLateCount != 0 || $APPmasterGrid.ForgotCardCount != 0) {
                                data.splice(0, 0, this.name.replace("_Appsel", "") + ':' + $(this).val());
                                //data.push(this.name.replace("_Appsel", "") + ':' + $(this).val())
                            }
                        }
                        else {
                            data.push(this.name.replace("_Appsel", "") + ':' + $(this).val())
                        }

                    }
                }
            }

        });
        $app.AppId = $app.getAppID();

        $.ajax({
            url: window.location.origin + '/Master/ImportData',
            data: JSON.stringify({ "MenuId": Selected, xlImport: $importscreen.fileResponseData, aprvLst: data, AppID: $app.AppId }),
            dataType: "json",
            contentType: "application/json",
            type: "POST",
            success: function (jsonResult) {
                $app.CheckSessionExpired(jsonResult);
                switch (jsonResult.Status) {
                    case true:


                        if (jsonResult.result.length > 0) {


                            $masterGrid.gridObject = jsonResult.result[0];
                            $masterGrid.gridData = JSON.parse(jsonResult.result[1]);
                            var modelContent = $masterGrid.createTable($masterGrid.gridObject, Selectedmenu);
                            $($app.fileName + ' .dvTable').html('');
                            $($app.fileName + ' .dvTable').html(modelContent);
                            $masterGrid.LoadMastergrid($masterGrid.gridObject);

                            if (jsonResult.result[2] == "Yes")
                                $($app.fileName + ' .btnExSubmit').show();
                            else
                                $($app.fileName + ' .btnExSubmit').hide();

                        }
                        else {
                            $app.showAlert('There is some error while importing the Excel File', 3);
                        }

                        break;
                    case false:
                        $app.showAlert(jsonResult.Message, 4);
                        break;
                }
            },
            complete: function () {
                // $('#Progress').modal('toggle');  //Hide Progress              
                $('#tblMasterGird').DataTable().page.len(-1).draw();
                $('#tblMasterGird_length').hide();
                $('#tblMasterGird_filter').html($('#tblMasterGird_filter').html());
                $('.dataTables_filter>label').remove();
                $('#tblMasterGird_wrapper').css('overflow', 'auto');
                //Hide Pagenation
                $('.dataTables_paginate').hide();
                $(".overlay").hide();

            },
            error: function () {
                $(".overlay").hide();
            }
        });
    },
    importFIHProcess: function () {
        $(".overlay").show();
        var data = [];
        $($app.fileName + " .DivApporver *").filter('select').each(function () {

            if (this.id != '') {

                if (this.name.indexOf("_Appsel") >= 0) {
                    data.push(this.name.replace("_Appsel", "") + ':' + $(this).val())
                }
            }

        });

        var data1 = [];
        var Col = '';
        var ColVal = '';
        var row = '(select ';
        var err = 0;

        $($app.fileName + " .Reqrd").each(function () {

            if (this.id.indexOf("shiftchangemaster_") >= 0) {

            }
            else {



                if (this.id.indexOf("ddl") >= 0) {

                    if ($('#' + this.id).val() == 0) {
                        $app.showAlert("Please Select  " + $('#' + this.id).parent().find('label').text().replace('**', '').trim(), 4);
                        $(this).focus();
                        err = 1;
                        $(".overlay").hide();
                        return false;
                    }

                }
                else if ($('#rbtnNon-BOM-Material').prop('checked') == false && $('#rbtnNon-BOM-Asset').prop('checked') == false) {
                    $app.showAlert("Please select any one Purchase Items", 4);
                    err = 1;
                    $(".overlay").hide();
                    return false;
                }
                else if (this.id.indexOf("txt") >= 0) {
                    if ($('#' + this.id).val().trim() == "") {
                        $app.showAlert('Please Enter ' + $('#' + this.id).parent().find('label').text().replace('**', '').trim(), 4);
                        $(this).focus();
                        err = 1;
                        $(".overlay").hide();
                        return false;

                    }
                }


            }

        });


        if (err == 1) {
            $(".overlay").hide();
            return false;
        }

        $($app.fileName + ' *').filter(':input').each(function () {

            if (this.id.indexOf("shiftchangemaster_") >= 0 || $(this).hasClass('DISPONLY')) {

            }
            else {

                if (this.id != '') {
                    if (this.id.indexOf("rbtn") >= 0) {

                        if ($("#" + this.id).prop("checked")) {

                            Col = $("#" + this.id).attr("class");
                            ColVal = "~" + $(this).val() + "~";

                            if (row == "(select ") {
                                row = row + ColVal + " as " + Col
                            }
                            else {
                                row = row + "," + ColVal + " as " + Col
                            }



                        }

                    }

                    if (this.id.indexOf("txt") >= 0) {

                        Col = this.id.replace('txt', '').trim();
                        ColVal = "~" + $(this).val() + "~";

                        if (row == "(select ") {
                            row = row + ColVal + " as " + Col
                        }
                        else {
                            row = row + "," + ColVal + " as " + Col
                        }


                    }
                    if (this.id.indexOf("ddl") >= 0) {

                        Col = this.id.replace('ddl', '').trim();
                        ColVal = "~" + $(this).val() + "~";

                        if (row == "(select ") {
                            row = row + ColVal + " as " + Col
                        }
                        else {
                            row = row + "," + ColVal + " as " + Col
                        }



                    }


                    //Arun
                    if (this.id.indexOf("tdl") >= 0) {
                        debugger;

                        Col = this.id.replace('tdl', '').trim();
                        ColVal = "~" + $(this).find("option:selected").text() + "~";

                        if (row == "(select ") {
                            row = row + ColVal + " as " + Col
                        }
                        else {
                            row = row + "," + ColVal + " as " + Col
                        }

                    }
                }
            }

            //row = "(" + Col + ")" + "values(" + ColVal + ")";



        });
        row = row + ")t";

        data1.push(row);

        if ($app.MenuId == "InternalTransfer") {
                      

            if ($("#lblSiteName").html() == 'TNSITE2' || $("#ddlSiteName").val() == '8') {

                data1.push("RS0005751");
            }
            else {
                data1.push($('#Empid').val());
            }

           // $("#Empid").val($(InternalTransferRowsDateCheck[i]).find("td:nth-child(3)").html())

           
        }


        if ($($app.fileName + ' .fileinput-filename').text() != '') {
            var Selected = $app.fileName;
            var Selectedmenu = $app.fileName.replace("#P_", "");
            $.ajax({
                type: "POST",
                cache: false,
                async: false,
                url: window.location.origin + '/Master/ProcessImport_FIH',
                data: JSON.stringify({ "MenuId": Selected, xlImport: $importscreen.fileResponseData, aprvLst: data, AppID: $app.AppId, xlImport: $importscreen.fileResponseData, FormData: data1 }),
                dataType: "json", 
                contentType: "application/json; charset=utf-8",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.Status) {

                        case true:


                            if (jsonResult.result.length > 0) {


                                $masterGrid.gridObject = jsonResult.result[0];
                                $masterGrid.gridData = JSON.parse(jsonResult.result[1]);
                                var modelContent = $masterGrid.createTable($masterGrid.gridObject, Selectedmenu);
                                $($app.fileName + ' .dvTable').html('');
                                $($app.fileName + ' .dvTable').html(modelContent);
                                $masterGrid.LoadMastergrid($masterGrid.gridObject);

                                if (jsonResult.result[2] == "Yes" && jsonResult.result[4] != "") {
                                    $('.btnFIHSubmit').show();
                                    $('#dvInfo').show();
                                    $("#htnAppID").val(jsonResult.result[4]);

                                    if ($("#htnAppID").val() == "0") {
                                        $app.showAlert('There is no approval matrix for this category.', 4);
                                        $("#btnPurchaseSubmit").hide();

                                    }
                                    else {
                                        $("#btnPurchaseSubmit").show();
                                    }

                                    if ($('#rbtnNon-BOM-Asset').prop('checked')) {
                                        $masterGrid.ApprovalNo = 2;
                                    } else {
                                        $masterGrid.ApprovalNo = 1;
                                    }

                                    $APPmasterGrid.CheckApporvelIncharge(jsonResult.result[3]);
                                    $APPmasterGrid.loadApporvelLevel(jsonResult.result[3]);
                                    $common.loadIncharge();
                                    if ($app.MenuId == "InternalTransfer") {

                                        var out1 = JSON.parse(jsonResult.result[1]);

                                        var Param = 'Empid@' + out1[0]["EmployeeID"] + '';

                                        $APPmasterGrid.GetSalaryGrade('Get_Emp_SalaryGrade', Param, 'Tos');

                                        }

                                    $('#DivApporver').show()
                                    $('.HeaderData *').filter(':input').each(function () {
                                        $('#' + this.id).prop("disabled", true);
                                    });
                                }
                                else if (jsonResult.result[4] != "") {
                                    $app.showAlert('There is no approval matrix for this category.', 4);
                                }
                                else {
                                    $($app.fileName + ' .btnFIHSubmit').hide();
                                    $('#DivApporver').hide()
                                }
                            }
                            else {
                                $app.showAlert('There is some error while importing the Excel File', 3);
                            }

                            break;
                        case false:
                            $app.showAlert(jsonResult.Message, 4);
                            break;
                    }
                },
                error: function (xhr, status, p3, p4) {


                    var err = "Error " + " " + status + " " + p3 + " " + p4;
                    if (xhr.responseText && xhr.responseText[0] == "{")
                        err = JSON.parse(xhr.responseText).Message;
                    console.log(err);
                    $(".overlay").hide();
                },

                complete: function () {
                    // $('#Progress').modal('toggle');  //Hide Progress
                    $('#tblMasterGird' + Selectedmenu).DataTable().page.len(-1).draw();
                    $('#tblMasterGird' + Selectedmenu + '_length').hide();
                    $('.dataTables_filter>label').remove();
                    var Err = 0;
                    $('#tblMasterGird' + Selectedmenu + ' lable.error').each(function () {
                        if ($(this).text() == "Error") { Err = Err + 1; }
                    });
                    $('#lblerror').text(Err);
                    var Corrt = 0;
                    $('#tblMasterGird' + Selectedmenu + ' label.impok').each(function () {
                        if ($(this).text() == "Ready to Import") { Corrt = Corrt + 1; }
                    });
                    $('#lblcorrect').text(Corrt);
                    $('#lbltot').text(Err + Corrt);
                    $('#tblMasterGird' + Selectedmenu + '_filter').html($('.dvRecord').html() + $('#tblMasterGird' + Selectedmenu + '_filter').html());

                    //Update Table Header
                    $('#tblMasterGird' + Selectedmenu + ' th').each(function () {
                        if ($(this).text() == "Field_to be Updated") {
                            $(this).text($('input[name=field]:checked').val());
                        }
                    });
                    $('#tblMasterGird' + Selectedmenu + '_wrapper').css('overflow', 'auto');
                    //Hide Pagenation
                    $('.dataTables_paginate').hide();
                    $(".overlay").hide();
                }
            });
        } else {
            $app.showAlert("Please Choose the Excel file to be upload", 4);
            $(".overlay").hide();
            // $('#Progress').modal('toggle');  //Show Progress
        }
    },
    importInfoProcess: function () {
        $(".overlay").show();
        var data = [];
        $($app.fileName + " .DivApporver *").filter('select').each(function () {

            if (this.id != '') {

                if (this.name.indexOf("_Appsel") >= 0) {
                    data.push(this.name.replace("_Appsel", "") + ':' + $(this).val())
                }
            }

        });

        var data1 = [];
        var Col = '';
        var ColVal = '';
        var row = '(select ';
        var err = 0;

        $($app.fileName + " .Reqrd").each(function () {

            if (this.id.indexOf("shiftchangemaster_") >= 0) {

            }
            else {



                if (this.id.indexOf("ddl") >= 0) {

                    if ($('#' + this.id).val() == 0) {
                        $app.showAlert("Please Select  " + $('#' + this.id).parent().find('label').text().replace('**', '').trim(), 4);
                        $(this).focus();
                        err = 1;
                        $(".overlay").hide();
                        return false;
                    }

                }
                else if ($('#rbtnNon-BOM-Material').prop('checked') == false && $('#rbtnNon-BOM-Asset').prop('checked') == false) {
                    $app.showAlert("Please select any one Purchase Items", 4);
                    err = 1;
                    $(".overlay").hide();
                    return false;
                }
                else if (this.id.indexOf("txt") >= 0) {
                    if ($('#' + this.id).val().trim() == "") {
                        $app.showAlert('Please Enter ' + $('#' + this.id).parent().find('label').text().replace('**', '').trim(), 4);
                        $(this).focus();
                        err = 1;
                        $(".overlay").hide();
                        return false;

                    }
                }


            }

        });


        if (err == 1) {
            $(".overlay").hide();
            return false;
        }

        $($app.fileName + ' *').filter(':input').each(function () {

            if (this.id.indexOf("shiftchangemaster_") >= 0 || $(this).hasClass('DISPONLY')) {

            }
            else {

                if (this.id != '') {
                    if (this.id.indexOf("rbtn") >= 0) {

                        if ($("#" + this.id).prop("checked")) {

                            Col = $("#" + this.id).attr("class");
                            ColVal = "~" + $(this).val() + "~";

                            if (row == "(select ") {
                                row = row + ColVal + " as " + Col
                            }
                            else {
                                row = row + "," + ColVal + " as " + Col
                            }



                        }

                    }

                    if (this.id.indexOf("txt") >= 0) {

                        Col = this.id.replace('txt', '').trim();
                        ColVal = "~" + $(this).val() + "~";

                        if (row == "(select ") {
                            row = row + ColVal + " as " + Col
                        }
                        else {
                            row = row + "," + ColVal + " as " + Col
                        }


                    }
                    if (this.id.indexOf("ddl") >= 0) {

                        Col = this.id.replace('ddl', '').trim();
                        ColVal = "~" + $(this).val() + "~";

                        if (row == "(select ") {
                            row = row + ColVal + " as " + Col
                        }
                        else {
                            row = row + "," + ColVal + " as " + Col
                        }



                    }


                }
            }


        });
        row = row + ")t";

        data1.push(row);
        if ($($app.fileName + ' .fileinput-filename').text() != '') {
            var Selected = $app.fileName;
            var Selectedmenu = $app.fileName.replace("#P_", "");
            $.ajax({
                type: "POST",
                cache: false,
                async: false,
                url: window.location.origin + '/Master/PurchaseInfoUpload',
                data: JSON.stringify({ "MenuId": Selected, xlImport: $importscreen.fileResponseData, aprvLst: data, AppID: $app.AppId, xlImport: $importscreen.fileResponseData, FormData: data1 }),
                dataType: "json",
                contentType: "application/json; charset=utf-8",
                success: function (jsonResult) {

                    debugger;
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.Status) {

                        case true:


                            if (jsonResult.result.length > 0) {


                                $masterGrid.gridObject = jsonResult.result[0];
                                $masterGrid.gridData = JSON.parse(jsonResult.result[1]);
                                var modelContent = $masterGrid.createTable($masterGrid.gridObject, Selectedmenu);
                                $($app.fileName + ' .dvTable').html('');
                                $($app.fileName + ' .dvTable').html(modelContent);
                                $masterGrid.LoadMastergrid($masterGrid.gridObject);

                                if (jsonResult.result[2] == "Yes" && jsonResult.result[4] != "") {
                                    $('.btnFIHSubmit').show();
                                    $('#dvInfo').show();
                                    $("#htnAppID").val(jsonResult.result[4]);

                                    if ($("#htnAppID").val() == "0") {
                                        $app.showAlert('There is no approval matrix for this category.', 4);
                                        $("#btnPurchaseSubmit").hide();

                                    }
                                    else {
                                        $("#btnPurchaseSubmit").show();
                                    }



                                    //$APPmasterGrid.CheckApporvelIncharge(jsonResult.result[3]);
                                    //$APPmasterGrid.loadApporvelLevel(jsonResult.result[3]);
                                    // $common.loadIncharge();


                                    $('#DivApporver').show()
                                    $('.HeaderData *').filter(':input').each(function () {
                                        $('#' + this.id).prop("disabled", true);
                                    });
                                }
                                else if (jsonResult.result[4] != "") {
                                    $app.showAlert('There is no approval matrix for this category.', 4);
                                }
                                else {
                                    $($app.fileName + ' .btnFIHSubmit').hide();
                                    $('#DivApporver').hide()
                                }
                            }
                            else {
                                $app.showAlert('There is some error while importing the Excel File', 3);
                            }

                            break;
                        case false:
                            $app.showAlert(jsonResult.Message, 4);
                            break;
                    }
                },
                error: function (xhr, status, p3, p4) {


                    var err = "Error " + " " + status + " " + p3 + " " + p4;
                    if (xhr.responseText && xhr.responseText[0] == "{")
                        err = JSON.parse(xhr.responseText).Message;
                    console.log(err);
                    $(".overlay").hide();
                },

                complete: function () {
                    // $('#Progress').modal('toggle');  //Hide Progress
                    $('#tblMasterGird' + Selectedmenu).DataTable().page.len(-1).draw();
                    $('#tblMasterGird' + Selectedmenu + '_length').hide();
                    $('.dataTables_filter>label').remove();
                    var Err = 0;
                    $('#tblMasterGird' + Selectedmenu + ' lable.error').each(function () {
                        if ($(this).text() == "Error") { Err = Err + 1; }
                    });
                    $('#lblerror').text(Err);
                    var Corrt = 0;
                    $('#tblMasterGird' + Selectedmenu + ' label.impok').each(function () {
                        if ($(this).text() == "Ready to Import") { Corrt = Corrt + 1; }
                    });
                    $('#lblcorrect').text(Corrt);
                    $('#lbltot').text(Err + Corrt);
                    $('#tblMasterGird' + Selectedmenu + '_filter').html($('.dvRecord').html() + $('#tblMasterGird' + Selectedmenu + '_filter').html());

                    //Update Table Header
                    $('#tblMasterGird' + Selectedmenu + ' th').each(function () {
                        if ($(this).text() == "Field_to be Updated") {
                            $(this).text($('input[name=field]:checked').val());
                        }
                    });
                    $('#tblMasterGird' + Selectedmenu + '_wrapper').css('overflow', 'auto');
                    //Hide Pagenation
                    $('.dataTables_paginate').hide();
                    $(".overlay").hide();
                }
            });
        } else {
            $app.showAlert("Please Choose the Excel file to be upload", 4);
            $(".overlay").hide();
            // $('#Progress').modal('toggle');  //Show Progress
        }
    },
    importExpenseProcess: function () {
        debugger;
        $(".overlay").show();
        var data = [];
        $($app.fileName + " .DivApporver *").filter('select').each(function () {

            if (this.id != '') {

                if (this.name.indexOf("_Appsel") >= 0) {
                    data.push(this.name.replace("_Appsel", "") + ':' + $(this).val())
                }
            }

        });

        var data1 = [];
        var Col = '';
        var ColVal = '';
        var row = '(select ';
        var err = 0;

        $($app.fileName + " .Reqrd").each(function () {

            if (this.id.indexOf("shiftchangemaster_") >= 0) {

            }
            else {

                if (this.id.indexOf("ddl") >= 0) {

                    if ($('#' + this.id).val() == 0) {
                        $app.showAlert("Please Select  " + $('#' + this.id).parent().find('label').text().replace('**', '').trim(), 4);
                        $(this).focus();
                        err = 1;
                        $(".overlay").hide();
                        return false;
                    }

                }

                else if (this.id.indexOf("txt") >= 0) {
                    if ($('#' + this.id).val().trim() == "") {
                        $app.showAlert('Please Enter ' + $('#' + this.id).parent().find('label').text().replace('**', '').trim(), 4);
                        $(this).focus();
                        err = 1;
                        $(".overlay").hide();
                        return false;

                    }
                }


            }

        });


        if (err == 1) {
            $(".overlay").hide();
            return false;
        }

        $($app.fileName + ' *').filter(':input').each(function () {

            if (this.id.indexOf("shiftchangemaster_") >= 0 || $(this).hasClass('DISPONLY')) {

            }
            else {

                if (this.id != '') {
                    if (this.id.indexOf("rbtn") >= 0) {

                        if ($("#" + this.id).prop("checked")) {

                            Col = $("#" + this.id).attr("class");
                            ColVal = "~" + $(this).val() + "~";

                            if (row == "(select ") {
                                row = row + ColVal + " as " + Col
                            }
                            else {
                                row = row + "," + ColVal + " as " + Col
                            }

                        }

                    }

                    if (this.id.indexOf("txt") >= 0) {

                        Col = this.id.replace('txt', '').trim();
                        ColVal = "~" + $(this).val() + "~";

                        if (Col == "EINo" && ColVal !="") {

                            if (row == "(select ") {
                                row = row + ColVal + " as " + Col
                            }
                            else {
                                row = row + "," + ColVal + " as " + Col
                            }

                        } else {
                            if (row == "(select ") {
                                row = row + ColVal + " as " + Col
                            }
                            else {
                                row = row + "," + ColVal + " as " + Col
                            }
                        }


                    }
                    if (this.id.indexOf("ddl") >= 0) {

                        Col = this.id.replace('ddl', '').trim();
                        ColVal = "~" + $(this).val() + "~";

                        if (row == "(select ") {
                            row = row + ColVal + " as " + Col
                        }
                        else {
                            row = row + "," + ColVal + " as " + Col
                        }



                    }
                }
            }

            //row = "(" + Col + ")" + "values(" + ColVal + ")";



        });
        row = row + ")t";

        data1.push(row);


        if ($($app.fileName + ' .fileinput-filename').text() != '') {
            var Selected = $app.fileName;
            var Selectedmenu = $app.fileName.replace("#P_", "");
            $.ajax({
                type: "POST",
                cache: false,
                async: false,
                url: window.location.origin + '/Master/ProcessImport_Expense',
                data: JSON.stringify({ "MenuId": Selected, xlImport: $importscreen.fileResponseData, aprvLst: data, AppID: $app.AppId, xlImport: $importscreen.fileResponseData, FormData: data1 }),
                dataType: "json",
                contentType: "application/json; charset=utf-8",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.Status) {

                        case true:


                            if (jsonResult.result.length > 0) {


                                $masterGrid.gridObject = jsonResult.result[0];
                                $masterGrid.gridData = JSON.parse(jsonResult.result[1]);
                                var modelContent = $masterGrid.createTable($masterGrid.gridObject, Selectedmenu);
                                $($app.fileName + ' .dvTable').html('');
                                $($app.fileName + ' .dvTable').html(modelContent);
                                $masterGrid.LoadMastergrid($masterGrid.gridObject);

                                if (jsonResult.result[2] == "Yes" && jsonResult.result[4] != "") {
                                    $('.btnEIRSubmit').show();
                                    $('#dvInfo').show();
                                    $("#htnAppID").val(jsonResult.result[5]);

                                    if ($("#htnAppID").val() == "0") {
                                        $app.showAlert('There is no approval matrix for this category.', 4);
                                        $("#btnEIRSubmit").hide();

                                    }
                                    else {
                                        $("#btnEIRSubmit").show();
                                        $("#txtTotalQty").val(jsonResult.result[4]);
                                        $("#txtTotalValue").val(jsonResult.result[3]);

                                    }

                                    //$masterGrid.ApprovalNo = 1;

                                    $APPmasterGrid.CheckApporvelIncharge(jsonResult.result[3]);
                                    $APPmasterGrid.loadApporvelLevel(jsonResult.result[3] + "~" + $('#ddlLegalEntity').val() + "~" + $('#ddlSite').val() + "~" + $('#ddlPlant').val() + "~" + $('#ddlDepartment').val() + "~" + $('#ddlSection').val() + "~" + $('#ddlBU').val());
                                    $common.loadIncharge();
                                    $('#DivApporver').show()
                                    $('.HeaderData *').filter(':input').each(function () {
                                        $('#' + this.id).prop("disabled", true);
                                    });
                                }
                                else {
                                    $($app.fileName + ' .btnFIHSubmit').hide();
                                    $('#DivApporver').hide()
                                }
                            }
                            else {
                                $app.showAlert('There is some error while importing the Excel File', 3);
                            }

                            break;
                        case false:
                            $app.showAlert(jsonResult.Message, 4);
                            break;
                    }
                },
                error: function (xhr, status, p3, p4) {


                    var err = "Error " + " " + status + " " + p3 + " " + p4;
                    if (xhr.responseText && xhr.responseText[0] == "{")
                        err = JSON.parse(xhr.responseText).Message;
                    console.log(err);
                    $(".overlay").hide();
                },

                complete: function () {
                    // $('#Progress').modal('toggle');  //Hide Progress
                    $('#tblMasterGird' + Selectedmenu).DataTable().page.len(-1).draw();
                    $('#tblMasterGird' + Selectedmenu + '_length').hide();
                    $('.dataTables_filter>label').remove();
                    var Err = 0;
                    $('#tblMasterGird' + Selectedmenu + ' lable.error').each(function () {
                        if ($(this).text() == "Error") { Err = Err + 1; }
                    });
                    $('#lblerror').text(Err);
                    var Corrt = 0;
                    $('#tblMasterGird' + Selectedmenu + ' label.impok').each(function () {
                        if ($(this).text() == "Ready to Import") { Corrt = Corrt + 1; }
                    });
                    $('#lblcorrect').text(Corrt);
                    $('#lbltot').text(Err + Corrt);
                    $('#tblMasterGird' + Selectedmenu + '_filter').html($('.dvRecord').html() + $('#tblMasterGird' + Selectedmenu + '_filter').html());

                    //Update Table Header
                    $('#tblMasterGird' + Selectedmenu + ' th').each(function () {
                        if ($(this).text() == "Field_to be Updated") {
                            $(this).text($('input[name=field]:checked').val());
                        }
                    });
                    $('#tblMasterGird' + Selectedmenu + '_wrapper').css('overflow', 'auto');
                    //Hide Pagenation
                    $('.dataTables_paginate').hide();
                    $(".overlay").hide();
                }
            });
        } else {
            $app.showAlert("Please Choose the Excel file to be upload", 4);
            $(".overlay").hide();
            // $('#Progress').modal('toggle');  //Show Progress
        }
    },
    importP2PProcess: function () {
        $(".overlay").show();
        var data = [];
        $($app.fileName + " .DivApporver *").filter('select').each(function () {

            if (this.id != '') {

                if (this.name.indexOf("_Appsel") >= 0) {
                    data.push(this.name.replace("_Appsel", "") + ':' + $(this).val())
                }
            }

        });

        var data1 = [];
        var Col = '';
        var ColVal = '';
        var row = '(select ';
        var err = 0;

        $($app.fileName + " .Reqrd").each(function () {

            if (this.id.indexOf("shiftchangemaster_") >= 0) {

            }
            else {

                if (this.id.indexOf("ddl") >= 0) {

                    if ($('#' + this.id).val() == 0) {
                        $app.showAlert("Please Select  " + $('#' + this.id).parent().find('label').text().replace('**', '').trim(), 4);
                        $(this).focus();
                        err = 1;
                        $(".overlay").hide();
                        return false;
                    }

                }

                else if (this.id.indexOf("txt") >= 0) {
                    if ($('#' + this.id).val().trim() == "") {
                        $app.showAlert('Please Enter ' + $('#' + this.id).parent().find('label').text().replace('**', '').trim(), 4);
                        $(this).focus();
                        err = 1;
                        $(".overlay").hide();
                        return false;

                    }
                }


            }

        });


        if (err == 1) {
            $(".overlay").hide();
            return false;
        }

        $($app.fileName + ' *').filter(':input').each(function () {

            if (this.id.indexOf("shiftchangemaster_") >= 0 || $(this).hasClass('DISPONLY')) {

            }
            else {

                if (this.id != '') {
                    if (this.id.indexOf("rbtn") >= 0) {

                        if ($("#" + this.id).prop("checked")) {

                            Col = $("#" + this.id).attr("class");
                            ColVal = "~" + $(this).val() + "~";

                            if (row == "(select ") {
                                row = row + ColVal + " as " + Col
                            }
                            else {
                                row = row + "," + ColVal + " as " + Col
                            }

                        }

                    }

                    if (this.id.indexOf("txt") >= 0) {

                        Col = this.id.replace('txt', '').trim();
                        ColVal = "~" + $(this).val() + "~";

                        if (row == "(select ") {
                            row = row + ColVal + " as " + Col
                        }
                        else {
                            row = row + "," + ColVal + " as " + Col
                        }


                    }
                    if (this.id.indexOf("ddl") >= 0) {

                        Col = this.id.replace('ddl', '').trim();
                        ColVal = "~" + $(this).val() + "~";

                        if (row == "(select ") {
                            row = row + ColVal + " as " + Col
                        }
                        else {
                            row = row + "," + ColVal + " as " + Col
                        }



                    }
                }
            }

            //row = "(" + Col + ")" + "values(" + ColVal + ")";



        });
        row = row + ")t";

        data1.push(row);


        if ($($app.fileName + ' .fileinput-filename').text() != '') {
            var Selected = $app.fileName;
            var Selectedmenu = $app.fileName.replace("#P_", "");
            $.ajax({
                type: "POST",
                cache: false,
                async: false,
                url: window.location.origin + '/Master/ProcessImport_P2P',
                data: JSON.stringify({ "MenuId": Selected, xlImport: $importscreen.fileResponseData, aprvLst: data, AppID: $app.AppId, xlImport: $importscreen.fileResponseData, FormData: data1 }),
                dataType: "json",
                contentType: "application/json; charset=utf-8",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.Status) {

                        case true:


                            if (jsonResult.result.length > 0) {

                                
                                $masterGrid.gridObject = jsonResult.result[0];
                                $masterGrid.gridData = JSON.parse(jsonResult.result[1]);
                                var modelContent = $masterGrid.createTable($masterGrid.gridObject, Selectedmenu);
                                $($app.fileName + ' .dvTable').html('');
                                $($app.fileName + ' .dvTable').html(modelContent);
                                $masterGrid.LoadMastergrid($masterGrid.gridObject);

                                if (jsonResult.result[2] == "Yes" && jsonResult.result[4] != "") {
                                    $('.btnP2PSubmit').show();
                                    $('#dvInfo').show();
                                    $("#htnAppID").val(jsonResult.result[6]);

                                    if ($("#htnAppID").val() == "0") {
                                        $app.showAlert('There is no approval matrix for this category.', 4);
                                        $("#btnP2PSubmit").hide();

                                    }
                                    else {
                                        $("#btnP2PSubmit").show();
                                        //$("#txtTotalQty").val(jsonResult.result[4]);
                                        //$("#txtTotalValue").val(jsonResult.result[3]);

                                    }

                                    //$masterGrid.ApprovalNo = 1;

                                    $APPmasterGrid.CheckApporvelIncharge(jsonResult.result[3]);
                                    $APPmasterGrid.loadApporvelLevel(jsonResult.result[3] + "~" + $('#ddlLegalEntity').val() + "~" + $('#ddlSite').val() + "~" + $('#ddlProject').val() + "~" + $('#ddlForm').val() + "~" + jsonResult.result[4] + "~" + jsonResult.result[5]);
                                    $common.loadIncharge();
                                    $('#DivApporver').show()
                                    $('.HeaderData *').filter(':input').each(function () {
                                        $('#' + this.id).prop("disabled", true);
                                    });
                                }
                                else {
                                    $($app.fileName + ' .btnFIHSubmit').hide();
                                    $('#DivApporver').hide()
                                }
                            }
                            else {
                                $app.showAlert('There is some error while importing the Excel File', 3);
                            }

                            break;
                        case false:
                            $app.showAlert(jsonResult.Message, 4);
                            break;
                    }
                },
                error: function (xhr, status, p3, p4) {


                    var err = "Error " + " " + status + " " + p3 + " " + p4;
                    if (xhr.responseText && xhr.responseText[0] == "{")
                        err = JSON.parse(xhr.responseText).Message;
                    console.log(err);
                    $(".overlay").hide();
                },

                complete: function () {
                    // $('#Progress').modal('toggle');  //Hide Progress
                    $('#tblMasterGird' + Selectedmenu).DataTable().page.len(-1).draw();
                    $('#tblMasterGird' + Selectedmenu + '_length').hide();
                    $('.dataTables_filter>label').remove();
                    var Err = 0;
                    $('#tblMasterGird' + Selectedmenu + ' lable.error').each(function () {
                        if ($(this).text() == "Error") { Err = Err + 1; }
                    });
                    $('#lblerror').text(Err);
                    var Corrt = 0;
                    $('#tblMasterGird' + Selectedmenu + ' label.impok').each(function () {
                        if ($(this).text() == "Ready to Import") { Corrt = Corrt + 1; }
                    });
                    $('#lblcorrect').text(Corrt);
                    $('#lbltot').text(Err + Corrt);
                    $('#tblMasterGird' + Selectedmenu + '_filter').html($('.dvRecord').html() + $('#tblMasterGird' + Selectedmenu + '_filter').html());

                    //Update Table Header
                    $('#tblMasterGird' + Selectedmenu + ' th').each(function () {
                        if ($(this).text() == "Field_to be Updated") {
                            $(this).text($('input[name=field]:checked').val());
                        }
                    });
                    $('#tblMasterGird' + Selectedmenu + '_wrapper').css('overflow', 'auto');
                    //Hide Pagenation
                    $('.dataTables_paginate').hide();
                    $(".overlay").hide();
                }
            });
        } else {
            $app.showAlert("Please Choose the Excel file to be upload", 4);
            $(".overlay").hide();
            // $('#Progress').modal('toggle');  //Show Progress
        }
    },
    importMMInfoProcess: function () {
        $(".overlay").show();
        var data = [];
        $($app.fileName + " .DivApporver *").filter('select').each(function () {

            if (this.id != '') {

                if (this.name.indexOf("_Appsel") >= 0) {
                    data.push(this.name.replace("_Appsel", "") + ':' + $(this).val())
                }
            }

        });

        var data1 = [];
        var Col = '';
        var ColVal = '';
        var row = '(select ';
        var err = 0;
        var Status = null;
        $($app.fileName + " .Reqrd").each(function () {

            if (this.id.indexOf("shiftchangemaster_") >= 0) {

            }
            else {

                if (this.id.indexOf("ddl") >= 0) {

                    if ($('#' + this.id).val() == 0) {
                        $app.showAlert("Please Select  " + $('#' + this.id).parent().find('label').text().replace('**', '').trim(), 4);
                        $(this).focus();
                        err = 1;
                        $(".overlay").hide();
                        return false;
                    }

                }

                else if (this.id.indexOf("txt") >= 0) {
                    if ($('#' + this.id).val().trim() == "") {
                        $app.showAlert('Please Enter ' + $('#' + this.id).parent().find('label').text().replace('**', '').trim(), 4);
                        $(this).focus();
                        err = 1;
                        $(".overlay").hide();
                        return false;

                    }
                }


            }

        });


        if (err == 1) {
            $(".overlay").hide();
            return false;
        }

        $($app.fileName + ' *').filter(':input').each(function () {

            if (this.id.indexOf("shiftchangemaster_") >= 0 || $(this).hasClass('DISPONLY')) {

            }
            else {

                if (this.id != '') {
                    if (this.id.indexOf("rbtn") >= 0) {

                        if ($("#" + this.id).prop("checked")) {

                            Col = $("#" + this.id).attr("class");
                            ColVal = "~" + $(this).val() + "~";

                            if (row == "(select ") {
                                row = row + ColVal + " as " + Col
                            }
                            else {
                                row = row + "," + ColVal + " as " + Col
                            }

                        }

                    }

                    if (this.id.indexOf("txt") >= 0) {

                        Col = this.id.replace('txt', '').trim();
                        ColVal = "~" + $(this).val() + "~";

                        if (row == "(select ") {
                            row = row + ColVal + " as " + Col
                        }
                        else {
                            row = row + "," + ColVal + " as " + Col
                        }


                    }
                    if (this.id.indexOf("ddl") >= 0) {

                        Col = this.id.replace('ddl', '').trim();
                        ColVal = "~" + $(this).val() + "~";

                        if (row == "(select ") {
                            row = row + ColVal + " as " + Col
                        }
                        else {
                            row = row + "," + ColVal + " as " + Col
                        }



                    }
                }
            }

            //row = "(" + Col + ")" + "values(" + ColVal + ")";



        });
        row = row + ")t";

        data1.push(row);

        if ($app.AppId == "MMPI") {
            Status = $('#ddlSAPStatus').val();
        }

        if ($app.AppId == "EDCS") {
            var selectdata = $('#ddlSite').val() + "~" + $('#ddlProject').val() + "~" + $('#ddlExternalProvider').val()

        }

        if ($app.AppId == "RDuty") {
            var selectdata = $('#ddlSite').val() + "~" + $('#ddlProject').val() + "~" + $('#ddlExternalProvider').val() + "~" + $('#ddlVendorType').val()
            Status = $('#ddlVendorType').val();
        }

        if ($($app.fileName + ' .fileinput-filename').text() != '') {
            var Selected = $app.fileName;
            var Selectedmenu = $app.fileName.replace("#P_", "");
            $.ajax({
                type: "POST",
                cache: false,
                async: false,
                url: window.location.origin + '/Master/ProcessImport_MMInfo',
                data: JSON.stringify({ "MenuId": Selected, xlImport: $importscreen.fileResponseData, aprvLst: data, AppID: $app.AppId, xlImport: $importscreen.fileResponseData, FormData: data1, Status: Status }),
                dataType: "json",
                contentType: "application/json; charset=utf-8",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.Status) {

                        case true:


                            if (jsonResult.result.length > 0) {


                                $masterGrid.gridObject = jsonResult.result[0];
                                $masterGrid.gridData = JSON.parse(jsonResult.result[1]);
                                var modelContent = $masterGrid.createTable($masterGrid.gridObject, Selectedmenu);
                                $($app.fileName + ' .dvTable').html('');
                                $($app.fileName + ' .dvTable').html(modelContent);
                                $masterGrid.LoadMastergrid($masterGrid.gridObject);

                                if (jsonResult.result[2] == "Yes" && jsonResult.result[3] != "") {
                                    $('.btnMMPSubmit').show();
                                    $('#dvInfo').show();
                                    $("#htnAppID").val(jsonResult.result[3]);

                                    if ($("#htnAppID").val() == "0") {
                                        $app.showAlert('There is no approval matrix for this category.', 4);
                                        $("#btnMMPSubmit").hide();

                                    }
                                    else {
                                        $("#btnMMPSubmit").show();
                                        //$("#txtTotalQty").val(jsonResult.result[4]);
                                        //$("#txtTotalValue").val(jsonResult.result[3]);

                                    }

                                    //$masterGrid.ApprovalNo = 1;

                                    $APPmasterGrid.CheckApporvelIncharge("0");
                                    if ($app.AppId == "EDCS" || $app.AppId == "RDuty") {
                                        $APPmasterGrid.loadApporvelLevel(selectdata);
                                    }
                                    if ($app.AppId == "MMPI") {
                                        if (Status != "MM") {
                                            $APPmasterGrid.loadApporvelLevel("0");
                                        }
                                        else {
                                            $app.showAlert('Check MM Status (If No Status of MM to create MM first).', 3);
                                            $("#btnMMPSubmit").hide();

                                        }

                                    }
                                    $common.loadIncharge();
                                    $('#DivApporver').show()
                                    $('.HeaderData *').filter(':input').each(function () {
                                        $('#' + this.id).prop("disabled", true);
                                    });
                                }
                                else {
                                    $($app.fileName + ' .btnFIHSubmit').hide();
                                    $('#DivApporver').hide()
                                }
                            }
                            else {
                                $app.showAlert('There is some error while importing the Excel File', 3);
                            }

                            break;
                        case false:
                            $app.showAlert(jsonResult.Message, 4);
                            break;
                    }
                },
                error: function (xhr, status, p3, p4) {


                    var err = "Error " + " " + status + " " + p3 + " " + p4;
                    if (xhr.responseText && xhr.responseText[0] == "{")
                        err = JSON.parse(xhr.responseText).Message;
                    console.log(err);
                    $(".overlay").hide();
                },

                complete: function () {
                    // $('#Progress').modal('toggle');  //Hide Progress
                    $('#tblMasterGird' + Selectedmenu).DataTable().page.len(-1).draw();
                    $('#tblMasterGird' + Selectedmenu + '_length').hide();
                    $('.dataTables_filter>label').remove();
                    var Err = 0;
                    $('#tblMasterGird' + Selectedmenu + ' lable.error').each(function () {
                        if ($(this).text() == "Error") { Err = Err + 1; }
                    });
                    $('#lblerror').text(Err);
                    var Corrt = 0;
                    $('#tblMasterGird' + Selectedmenu + ' label.impok').each(function () {
                        if ($(this).text() == "Ready to Import") { Corrt = Corrt + 1; }
                    });
                    $('#lblcorrect').text(Corrt);
                    $('#lbltot').text(Err + Corrt);
                    $('#tblMasterGird' + Selectedmenu + '_filter').html($('.dvRecord').html() + $('#tblMasterGird' + Selectedmenu + '_filter').html());

                    //Update Table Header
                    $('#tblMasterGird' + Selectedmenu + ' th').each(function () {
                        if ($(this).text() == "Field_to be Updated") {
                            $(this).text($('input[name=field]:checked').val());
                        }
                    });
                    $('#tblMasterGird' + Selectedmenu + '_wrapper').css('overflow', 'auto');
                    //Hide Pagenation
                    $('.dataTables_paginate').hide();
                    $(".overlay").hide();
                }
            });
        } else {
            $app.showAlert("Please Choose the Excel file to be upload", 4);
            $(".overlay").hide();
            // $('#Progress').modal('toggle');  //Show Progress
        }
    }


}