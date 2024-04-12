$('#accordion a').click(function () {
    
    var show = 0;
    var te = $(this).attr('href');
    if (te != '#') {
        $app.fileName = te;        
        $(te).click();      

        $('#accordion a').each(function () {
            $(this).closest('DIV').addClass('active');
            if ($(this).attr('href') != te && $(this).attr('href') != '#') {
                $($(this).attr('href')).removeClass('show');
                $(this).closest('DIV').removeClass('active');
                show = 1;
            }
             
        });

        if (show == 0 && $('.panel.box.box-primary').length == 1) {
            show = 1;
        }

        if (show == 0 && $('#accordion a').length == 1) {
            show = 1;
        }

        if (show == 1) {
            $($app.fileName + ' .btnExSubmit').hide();
            $($app.fileName + ' .fileData,' + $app.fileName + ' .btnRemovefile').unbind('click').click(function (event) {
                
                $($app.fileName + ' .fileData').val('');
                $($app.fileName + ' .fileData').change();
                $($app.fileName + ' .dvTable').html('');
                $('.btnFIHSubmit').hide();
                //$('.dvRecordInfo').addClass('nodisp');
                $('.HeaderData *').filter(':input').each(function () {
                    $('#' + this.id).prop("disabled", false);
                });
               // $(".Con_ApporvelLevel").html("");
            });
            
            $($app.fileName + ' .btnCheckData').unbind('click').click(function (event) {
                
                $importscreen.importProcess();
                return false;
            });
            $($app.fileName + ' .btnExSubmit').unbind('click').click(function (event) {
                $importscreen.importData();
                return false;
            });


            $($app.fileName + ' .btnFIHCheckData').unbind('click').click(function (event) {
                
                $importscreen.importFIHProcess();
                return false;
            });
            $($app.fileName + ' .btnInfoCheckData').unbind('click').click(function (event) {

                $importscreen.importInfoProcess();
                return false;
            });

            $($app.fileName + ' .btnExpenseCheckData').unbind('click').click(function (event) {
                
                $importscreen.importExpenseProcess();
                return false;
            });

            $($app.fileName + ' .btnMMPriceCheckData').on('click', function (event) {
                
                $importscreen.importMMInfoProcess();
                return false;
            });

            $($app.fileName + ' .btnP2PCheckData').on('click', function (event) {

                $importscreen.importP2PProcess();
                return false;
            });

            if ($app.MenuId != "InternalTransfer" && $app.MenuId != "SimReqForm" && $app.MenuId != "ePaymentReqForm" && $app.MenuId != "ManpowerReqForm"
                && $app.MenuId != "VMFReqForm" && $app.MenuId != "VehicleReqForm" && $app.MenuId != "CanteenFoodRequest" && $app.MenuId != "SuperNotesReq"
                && $app.MenuId != "InternetAccessReq") {

                if ($('#DivApporver').hasClass('DivApporver')) {
                    $masterGrid.ApprovalNo = 0;
                    $APPmasterGrid.CheckApporvelIncharge();
                    $APPmasterGrid.loadApporvelLevel();
                    $common.loadIncharge();

                    if ($app.MenuId == "ESwipeRequest" || $app.MenuId == "LeaveRequest") {
                        $('.step').remove();
                    }
                    $('[id*="_Appsel"]').each(function () {
                        if ($(this).find('option').length == 2) {
                            $(this).val($(this).find('option:eq(1)').val());
                        }
                    });
                }
            }

            

            ////Excel upload file 
            $($app.fileName + ' .fileData').unbind('change').change(function (e) {
                
                var files = e.target.files;
                if (files.length > 0) {
                    var file = this.files[0];
                    fileName = file.name;
                    var re = /\..+$/;
                    var ext = fileName.match(re);
                    size = file.size;
                    if (ext[0] == '.xls' || ext[0] == '.xlsx') {
                        if (size > 5242880) {
                            $($app.fileName + ' .fileData').val('');
                            $app.showAlert('Invalid file size, the maximum file size is 5 MB', 3);
                            $importscreen.fileData = null;
                            return false;
                        }
                        if (window.FormData !== undefined) {
                            var data = new FormData();
                            for (var x = 0; x < files.length; x++) {
                                data.append(files[x].name, files[x]);
                            }
                            $importscreen.fileData = data;
                            $($app.fileName + ' .dvTable').html('');

                           
                            $importscreen.uploadfile()
                            //$("#btnUpload").show();
                        }
                        else {
                            $($app.fileName + ' .fileData').val('');
                            $app.showAlert("This browser doesn't support HTML5 file uploads!", 3);
                            $importscreen.fileData = null;
                            return false;
                        }
                    }
                    else {
                        $($app.fileName + ' .fileData').val('');
                        $app.showAlert('Invalid file, please select another file', 3);
                        $importscreen.fileData = null;
                        return false;
                    }
                }

            });
            //OMIS LOAD
            if ($('.sltSite').hasClass('sltSite')) {
                $common.loadDropdown({ id: $app.fileName.replace(/^#/g, '') + ' .sltSite', Field: 'UC_Site', DispKey: 'SiteID', DispCol: 'SiteName' });

                $('.sltSite').on('change', function (e) {
                    if ($($app.fileName + ' .sltSite').val() != '') {
                        $common.loadDropdown({ id: $app.fileName.replace(/^#/g, '') + ' .sltGroup', Field: 'UC_Group', DispKey: 'GroupID', DispCol: 'GroupName', Filterkey: 'SiteID', Filterval: $($app.fileName + ' .sltSite').val() });
                        $($app.fileName + ' .sltDivision,' + $app.fileName + ' .sltDepartment,' + $app.fileName + ' .sltSection').find('option').remove();
                    }
                });
                $('.sltGroup').on('change', function (e) {
                    if ($($app.fileName + ' .sltSite').val() != '' && $($app.fileName + ' .sltGroup').val() != '') {
                        $common.loadDropdown({ id: $app.fileName.replace(/^#/g, '') + ' .sltDivision', Field: 'UC_Division', DispKey: 'DivisionID', DispCol: 'DivisionName', Filterkey: 'GroupID', Filterval: $($app.fileName + ' .sltGroup').val() });
                        $($app.fileName + ' .sltDepartment,' + $app.fileName + ' .sltSection').find('option').remove();
                    }
                });
                $('.sltDivision').on('change', function (e) {
                    if ($($app.fileName + ' .sltSite').val() != '' && $($app.fileName + ' .sltGroup').val() != '' && $($app.fileName + ' .sltDivision').val() != '') {
                        $common.loadDropdown({ id: $app.fileName.replace(/^#/g, '') + ' .sltDepartment', Field: 'UC_Department', DispKey: 'DeptID', DispCol: 'DepartmentName', Filterkey: 'DivisionID', Filterval: $($app.fileName + ' .sltDivision').val() });
                        $($app.fileName + ' .sltSection').find('option').remove();
                    }
                });
                $('.sltDepartment').on('change', function (e) {
                    if ($($app.fileName + ' .sltSite').val() != '' && $($app.fileName + ' .sltGroup').val() != '' && $($app.fileName + ' .sltDivision').val() != '' && $($app.fileName + ' .sltDepartment').val() != '') {
                        $common.loadDropdown({ id: $app.fileName.replace(/^#/g, '') + ' .sltSection', Field: 'UC_Section', DispKey: 'SectionID', DispCol: 'SectionName', Filterkey: 'DeptID', Filterval: $($app.fileName + ' .sltDepartment').val() });
                    }
                });
            }
        
        }
       


    }
});


$('.btnGobtn').click(function () {
    

    var err = 0;
    $($app.fileName + " .Reqrd").each(function () {
        
        if (this.id != "") {
            if (this.id.indexOf($app.fileName.replace("#P_", "").toLowerCase() + "_slt") >= 0) {
                if (document.getElementById(this.id).value == "0" && this.id.indexOf("IsActive") == -1) {
                    $app.showAlert("Please Select the " + $('#' + this.id).parent().parent().find('label').text().replace('**', '').trim(), 4);
                    err = 1;
                    return false;
                }
            }
            else if (this.id.indexOf($app.fileName.replace("#P_", "").toLowerCase() + "_Mulslt") >= 0) {
                if ($('#' + this.id).val() == null) {
                    $app.showAlert("Please Select atleast one " + $('#' + this.id).parent().parent().find('label').text().replace('**', '').trim(), 4);
                    err = 1;
                    return false;

                }
            }
            else if (document.getElementById(this.id).value.trim() == "") {
                $app.showAlert('Please ' + $(this).attr('placeholder'), 4);
                err = 1;
                return false;
            }
        }
    });
    if (err == 1) {
        return false;
    }






    $(".overlay").show();
    //$('#Progress').modal('toggle');  //Show Progress
    var Panel = $(this).attr('id').replace("btn", "");
    var btn = $app.fileName;
    var OMIS = {};

    //siteId: $(btn + ' .sltSite').val() == null ? 0 : $(btn + ' .sltSite').val(), GroupId: $(btn + ' .sltGroup').val() == null ? 0 : $(btn + ' .sltGroup').val(), DivisionId: $(btn + ' .sltDivision').val() == null ? 0 : $(btn + ' .sltDivision').val(), DepartId: $(btn + ' .sltDepartment').val() == null ? 0 : $(btn + ' .sltDepartment').val(), SectionId: $(btn + ' .sltSection').val() == null ? 0 : $(btn + ' .sltSection').val()
    OMIS["siteId"] = ($(btn + ' .sltSite').val() == null ? 0 : $(btn + ' .sltSite').val());
    OMIS["GroupId"] = ($(btn + ' .sltGroup').val() == null ? 0 : $(btn + ' .sltGroup').val());
    OMIS["DivisionId"] = ($(btn + ' .sltDivision').val() == null ? 0 : $(btn + ' .sltDivision').val());
    OMIS["DepartId"] = ($(btn + ' .sltDepartment').val() == null ? 0 : $(btn + ' .sltDepartment').val());
    OMIS["SectionId"] = ($(btn + ' .sltSection').val() == null ? 0 : $(btn + ' .sltSection').val());


    if ($(window).width() < 600) {   // Iproud
        OMIS["siteId"] = 999;       // Iproud
    }                               // Iproud



    var empid = typeof $('#txt' + Panel + 'Empid').val() == "undefined" ? "" : $('#txt' + Panel + 'Empid').val();
    var month = typeof $('#slt' + Panel + 'Month').val() == "undefined" ? "0" : $('#slt' + Panel + 'Month').val();
    var Year = typeof $('#slt' + Panel + 'Year').val() == "undefined" ? "0" : $('#slt' + Panel + 'Year').val();
    var labourcategory = typeof $('#slt' + Panel + 'labourcategory').val() == "undefined" ? "0" : $('#slt' + Panel + 'labourcategory').val();
    var fromdate = typeof $('#txt' + Panel + 'fromdate').val() == "undefined" ? "" : $('#txt' + Panel + 'fromdate').val();
    var todate = typeof $('#txt' + Panel + 'todate').val() == "undefined" ? "" : $('#txt' + Panel + 'todate').val();
    var noofdays = typeof $('#txt' + Panel + 'NoofDays').val() == "undefined" ? 0 : $('#txt' + Panel + 'NoofDays').val();

    if (fromdate != "" && todate != "") {
        var FDate = new Date($('#txtReportfromdate').val());
        var TDate = new Date($('#txtReporttodate').val());
        var diff = new Date(TDate - FDate);
        var days = diff / 1000 / 60 / 60 / 24;
        if (days > 32) {
            $app.showAlert('From date & To Date - Difference Should not exist more than 31 days', 4);
            $(".overlay").hide();
            return false;
        }
    }


    var Rollid = typeof $('#slt' + Panel + 'Rollid').val() == "undefined" ? "0" : $('#slt' + Panel + 'Rollid').val();


    $.ajax({
        url: window.location.origin + "/Attendance/Get" + Panel.replace("-", "_"),
        //data: JSON.stringify({ empid: $('#txt' + Panel + 'Empid').val(), month: $('#slt' + Panel + 'Month').val(), year: $('#slt' + Panel + 'Year').val(), siteId: $('#slt' + Panel + 'Site').val(), LabourCatId: $('#slt' + Panel + 'labourcategory').val(), GroupId: $('#slt' + Panel + 'Group').val() == null ? 0 : $('#slt' + Panel + 'Group').val(), DivisionId: $('#slt' + Panel + 'Division').val() == null ? 0 : $('#slt' + Panel + 'Division').val(), DepartId: $('#slt' + Panel + 'Depart').val() == null ? 0 : $('#slt' + Panel + 'Depart').val(), Fromdate: $('#txt' + Panel + 'fromdate').val(), Todate: $('#txt' + Panel + 'todate').val(), Report: $app.MenuId }),
        data: JSON.stringify({ empid: empid, month: month, year: Year, LabourCatId: labourcategory, Fromdate: fromdate, Todate: todate, Report: $app.MenuId, dataOMIS: OMIS, NoofDays: noofdays, RollID: Rollid }),
        dataType: "json",
        contentType: "application/json",
        type: "POST",
        success: function (jsonResult) {
            
            $app.CheckSessionExpired(jsonResult);
            switch (jsonResult.Status) {
                case true:
                    var gridObject = [];
                    var results = JSON.parse(jsonResult.result);
                    if (results.length > 0) {
                        var columnsIn = results[0];
                        for (var key in columnsIn) {
                            if ($(window).width() < 600) {
                                gridObject.push({
                                    'GridColHeader': key,
                                    'GridcssClass': key.indexOf('_TB') > 0 ? 'txtBoxColumn' : key == 'Action' ? 'actionColumn' : key == 'ID' ? 'nodisp' : key == 'Select' ? 'selectColumn' : (key == 'Empid' || key == 'EmployeeName') ? 'nodisp' : ''  //Iproud
                                });
                            }
                            else {
                                gridObject.push({
                                    'GridColHeader': key,
                                    'GridcssClass': key.indexOf('_TB') > 0 ? 'txtBoxColumn' : key == 'Action' ? 'actionColumn' : key == 'ID' ? 'nodisp' : key == 'Select' ? 'selectColumn' : key == 'EligibleAccess' ? 'nodisp' : ''
                                });

                            }
                        }
                        $masterGrid.gridObject = gridObject;
                        $masterGrid.gridData = JSON.parse(jsonResult.result);
                        var modelContent = $masterGrid.createTable($masterGrid.gridObject, Panel);
                        $('#tbl' + Panel).html('');
                        $('#tbl' + Panel).html(modelContent);
                        $masterGrid.LoadMastergrid($masterGrid.gridObject);
                    } else {
                        $('#tbl' + Panel).html('');
                        $('#tbl' + Panel).html('<i>No Records</i>');
                    }
                    break;
                case false:
                    $app.showAlert("Error in Saving", 4);
                    break;
            }
        },
        error: function (jqXHR, textStatus, errorThrown) {
            
            console.log(errorThrown);
            $(".overlay").hide();
        },
        complete: function () {
            //  $('#Progress').modal('toggle');  //Hide Progress
            if ($(window).width() < 600) {
                $('.dataTables_filter').addClass('nodisp');
                $('.dt-buttons').addClass('nodisp');  // Iproud

            } else {
                $('.dataTables_filter').removeClass('nodisp');
            }
            $(".overlay").hide();
        }

    });

});


$('.btnGobtn_WF').unbind('click').click(function () {
    
    //var err = 0;
    //$($app.fileName + " .Reqrd").each(function () {
    //    
    //    if (this.id.indexOf($app.fileName.replace("#P_", "").toLowerCase() + "_slt") >= 0) {
    //        if (document.getElementById(this.id).value == "0" && this.id.indexOf("IsActive") == -1) {
    //            $app.showAlert("Please Select the " + $('#' + this.id).parent().parent().find('label').text().replace('**', '').trim(), 4);
    //            err = 1;
    //            return false;
    //        }
    //    }
    //    else if (this.id.indexOf($app.fileName.replace("#P_", "").toLowerCase() + "_Mulslt") >= 0) {
    //        if ($('#' + this.id).val() == null) {
    //            $app.showAlert("Please Select atleast one " + $('#' + this.id).parent().parent().find('label').text().replace('**', '').trim(), 4);
    //            err = 1;
    //            return false;

    //        }
    //    }
    //    else if (document.getElementById(this.id).value.trim() == "") {
    //        $app.showAlert('Please ' + $(this).attr('placeholder'), 4);
    //        err = 1;
    //        return false;
    //    }
    //});
    //if (err == 1) {
    //    return false;
    //}
    $(".overlay").show();
    //$('#Progress').modal('toggle');  //Show Progress
    var Panel = $(this).attr('id').replace("btn", "");
    //if (Panel == "BInbox")
    //{
    //    $('#Con_Inbox').removeClass('nodisp');
    //}
    //else
    //{
    //    $('#Con_Inbox').addClass('nodisp');
    //}

    $.ajax({
        url: window.location.origin + "/Workflow/" + Panel.replace("-", "_"),
        data: JSON.stringify({ userId: 1, appId: $('#ddl' + Panel + 'Application').val(), FromDate: $('#txt' + Panel + 'fromdate').val(), ToDate: $('#txt' + Panel + 'todate').val(), FilterColumn: "W.APP_CODE" }),
        dataType: "json",
        contentType: "application/json",
        type: "POST",
        success: function (jsonResult) {
            $app.CheckSessionExpired(jsonResult);
            switch (jsonResult.Status) {
                case true:
                    var gridObject = [];
                    var results = jsonResult.result == "" ? "" : JSON.parse(jsonResult.result);
                   // var results = jsonResult.result.Data.result==""?"":JSON.parse(jsonResult.result.Data.result);  //jsonResult.result;  //JSON.parse(jsonResult.result);

                    if (results.length > 0) {
                        var columnsIn = results[0];
                        for (var key in columnsIn) {
                            gridObject.push({
                                'GridColHeader': key == 'PPID' ? 'Select All' : key,
                                'GridcssClass': key == 'Action' ? 'actionColumn' : key == 'ID' ? 'nodisp' :key == 'ISJsonColumn' ? 'nodisp': key == 'PID' ? 'selectColumn' : key == 'PPID' ? Panel == 'BInbox' ? 'selectCheck' : 'nodisp' : key == 'AppCode' ? 'nodisp' : ''
                            });
                        }
                        $masterGrid.gridObject = gridObject;
                        //$masterGrid.gridData = JSON.parse(jsonResult.result);
                        $masterGrid.gridData = results;
                        var modelContent = $masterGrid.createTable($masterGrid.gridObject, Panel);
                        $('#tbl' + Panel).html('');
                        $('#tbl' + Panel).html(modelContent);
                        $masterGrid.LoadMastergrid($masterGrid.gridObject);
                        $('#Con_BInbox').show();
                    } else {
                        $('#Con_BInbox').hide();
                        $('#tbl' + Panel).html('');
                        $('#tbl' + Panel).html('<i>No Records</i>');
                    }
                    break;
                case false:
                    if (Panel == 'BInbox') {
                        $('#Con_BInbox').hide();
                    }
                   // $app.showAlert("Error in Saving", 4);
                    break;
            }
        },
        error: function (msg) {
            debugger;
            // $('#Progress').modal('toggle');  //Hide Progress
        },
        complete: function () {
            debugger;
            //  $('#Progress').modal('toggle');  //Hide Progress
            // $('#Con_BInbox').find('.nodisp').removeClass('nodisp');

            setTimeout(function () {

                $('.CheckAll').click(function () { $('.Check').prop("checked", $('.CheckAll').prop('checked')); });
                debugger;
                $('.CheckAll').click(function () {

                    $('#tblMasterGirdBInbox').find('.Check').prop('checked', $(this).prop('checked'));
                });

                $(".overlay").hide();
            }, 1500);
           
           
        }

    });
    
});


$('.btnIndex_WF').unbind('click').click(function () {

    
    $(".overlay").show();
    var Panel = "WorkflowIndex"
    $custom.txtFromdate = $("#txtWorkfwfromdate").val();
    $custom.txtTodate = $("#txtWorkfwtodate").val();

    $.ajax({
        url: window.location.origin + "/Workflow/" + Panel.replace("-", "_"),
        data: JSON.stringify({ userId: 1, appId: 1, FromDate: $('#txtWorkfwfromdate').val(), ToDate: $('#txtWorkfwtodate').val(), FilterColumn: "", WFType: $('.WFSingle').html().trim()}),
        dataType: "json",
        contentType: "application/json",
        type: "POST",
        success: function (jsonResult) {
            $app.CheckSessionExpired(jsonResult);
            switch (jsonResult.Status) {
                case true:
                    var gridObject = [];

                    var results = jsonResult.result == "" ? "" : JSON.parse(jsonResult.result);
                   // var results = jsonResult.result.Data.result == "" ? "" : JSON.parse(jsonResult.result.Data.result);

                    //var results = JSON.parse(jsonResult.result.Data.result);  //jsonResult.result;  //JSON.parse(jsonResult.result);           
                    $("#WFAPPChart").html("");
                    if (results.length > 0) {
                        $.each(results, function (index, Master) {
                            //APP_CODE, AppName, PIDCount
                            var str = "<div id='" + Master.APP_CODE + "' class='WFApp'><div id='WFChart" + index + "' class='info-box  hover-expand-effect'><div class='icon'><i class='" + $custom.loadAppIcon(Master.APP_CODE) + "'></i></div><div class='content'>";
                            str = str + "<div class='text'>" + Master.AppName + "</div><div class='number count-to' data-from='0' data-to=" + Master.PIDCount + " data-speed='100' data-fresh-interval='20'>" + Master.PIDCount + "</div></div></div></div>";
                            $("#WFAPPChart").append(str);
                            var colors = ['bg-red',
                                  'bg-pink',
                                  'bg-purple',
                                  'bg-deep-purple',
                                  'bg-indigo',
                                  'bg-blue',
                                  'bg-light-blue',
                                  'bg-cyan',
                                  'bg-teal',
                                  'bg-green',
                                  'bg-light-green',
                                  'bg-lime',
                                  'bg-yellow',
                                  'bg-amber',
                                  'bg-orange',
                                  'bg-deep-orange',
                                  'bg-brown',
                                  'bg-grey',
                                  'bg-blue-grey'];
                            $custom.loadRandamColours(colors);

                        });
                    } else {
                        $("#WFAPPChart").html("<i>No Records</i>");
                    }

                                   
                    break;
                case false:
                    $app.showAlert("No Records", 3);
                    $(".overlay").hide();
                    break;
            }
        },
        error: function (msg) {
            
            $(".overlay").hide();

        },
        complete: function () {
            $(".overlay").hide();
            $('.WFApp').click(function () {
                
                $(".overlay").show();

                $custom.IndexAppID = this.id;
                $app.WFAppId = this.id;
                $app.WFTitle = $(this).find('.text').text();
                $app.Fromdt = $custom.txtFromdate;
                $app.Todt = $custom.txtTodate;
                // $app.WFPanel = $app.fileName;

                $('#' + $('.WFSingle').html().trim()).click();
                setTimeout(function () {

                    //$('#P_Inbox').click();

                    setTimeout(function () {
                        
                        $('.WFSingle').click();
                    }, 500);

                    setTimeout(function () {
                        
                        var ddlPanel = $app.MenuId.toLowerCase().indexOf("outbox") >= 0 ? "outbox" : "Inbox";
                        var Paneltitle = $app.MenuId.toLowerCase().indexOf("outbox") >= 0 ? "Finished Tasks" : "To DoTasks";
                        $("#ddl" + ddlPanel + "Application").val($app.WFAppId);
                        $("#txt" + ddlPanel + "fromdate").val($app.Fromdt);
                        $("#txt" + ddlPanel + "todate").val($app.Todt);

                        $("#ddlB" + ddlPanel + "Application").val($app.WFAppId);
                        $("#txtB" + ddlPanel + "fromdate").val($app.Fromdt);
                        $("#txtB" + ddlPanel + "todate").val($app.Todt);

                        $('#dvTitle').html('<h4>' + Paneltitle + ' - ' + $app.WFTitle + '</h4>');
                        $('.btnGobtn_WF').click();
                        $(".overlay").hide();
                    }, 1000);


                }, 100);
            });

          

        }

    });

});




var $custom = {

    txtFromdate: '',
    txtTodate: '',
    IndexAppID: '',
    WFAppID: '',
    monthNames: ["January", "February", "March", "April", "May", "June",
"July", "August", "September", "October", "November", "December"
    ],
    monthShortNames: ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
     "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ],

    loadRandamColours: function shuffle(array) {

        var randomIndex;
        var currentIndex = 0;

        while (0 !== array.length) {

            randomIndex = Math.floor(Math.random() * array.length);
            var arrayColor = array[randomIndex];
            if (randomIndex > -1) {
                array.splice(randomIndex, 1);
            }

            $("#WFChart" + currentIndex + "").addClass(arrayColor);
            currentIndex++;
        }

    },

    loadAppIcon: function AppIcon(AppCode) {

        
        var Icon = "nav-icon fa fa-users";

        if (AppCode == "17") {
            Icon = "nav-icon fa fa-fw fa-edit";
        }
        else if (AppCode == "28") {
            Icon = "nav-icon fa fa-fw fa-database";
        }
        else if (AppCode == "32") {
            Icon = "nav-icon fa fa-fw fa-users";
        }
        else if (AppCode == "34") {
            Icon = "nav-icon icon fa fa-file-text";
        }
        else if (AppCode == "39") {
            Icon = "nav-icon fa fa-fw fa-user-secret";
        }
        else if (AppCode == "8") {
            Icon = "nav-icon fa fa-fw fa-sign-out";
        }
        else {
            Icon = "nav-icon fa fa-users";
        }
        return Icon
    },

    loadIndex: function loadIndex(AppCode) {


        

        return Icon
    },
    loadAppID: function (Context) {

        $.ajax({
            type: 'POST',
            url: window.location.origin + "/Attendance/GetAppID",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify({ PID: Context.PID }),
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);
                $custom.WFAppID = out1[0].APP_CODE;
                $app.WFTask_Name = out1[0].TaskName;
                $app.WFApp_Name = out1[0].APP_NAME;
                $app.CommonWF = out1[0].FormID;
            },
            error: function (msg) {
            }
        });
    },
   
    Date_Format1: function dateFormat1(d) {

        var t = new Date(d);
        return t.getDate() + ' ' + $custom.monthNames[t.getMonth()] + ', ' + t.getFullYear();
    },

    Date_Format2: function DateFormat2(d) { //10-Sep-2018
        
        var t = new Date(d);
        return t.getDate() + '-' + $custom.monthShortNames[t.getMonth()] + '-' + t.getFullYear();
    },



}
    


$('#reservationtime').daterangepicker({
    timePicker: true,
    timePickerIncrement: 30,
    format: 'MM/DD/YYYY h:mm A'
});
$('.timepicker').timepicker({
    showInputs: false,
    timePickerIncrement: 05,
    showMeridian: false,
});

$('.daterangepicker_Single').daterangepicker({
    singleDatePicker: true,
    showDropdowns: true,
    autoUpdateInput: true,
    todayHighlight: true,
    autoApply: true,
    minYear: 1901,
    maxYear: parseInt(moment().format('YYYY'), 5),
    format: 'DD-MMM-YYYY'
});

$('.daterangepicker_Single_MMYY').daterangepicker({
    singleDatePicker: true,
    showDropdowns: true,
    autoUpdateInput: true,
    todayHighlight: true,
    autoApply: true,
    minYear: 1901,
    maxYear: parseInt(moment().format('YYYY'), 5),
    format: 'MMM-YYYY'
});


$('.input-group-append').click(function () {
    
    if (!$(this).hasClass('tpicon')) {
        if (!$(this).hasClass('Dlimit')) {
            $(this).parent().find('.daterangepicker_Single').data('daterangepicker').toggle();
        } else {
            $(this).parent().find('.daterangepicker_Single_VR').data('daterangepicker').toggle();
        }
    } else {
        $('#' + $(this).parent().find('.timepicker').attr('id')).focus();
    }
});
