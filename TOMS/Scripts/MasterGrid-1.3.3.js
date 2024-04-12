
$masterGrid = {
    gridObject: '',
    gridData: '',
    gridColKey: '',
    gridColValue: 0,
    tbl: '',
    gridData1: '',
    SPID: '',
    SAppoverAPI: '',
    CurrentCol: '',
    DocfileData: '',
    ApprovalNo: 0,
    SMSToken: 0,
    Query: '',
    ISHanover: 0,
    gdColHKey: '',
    eSignValidate: '',
    eSignNewPDFID: '',
    strposition: '',
    strapprover: '',
    strpdfId: '',
    BrowserName: '',
    CheckPDF: '',
    Not_Day: '',
    ClkIcon: '',


    createTable: function (context, tblName) {

        if ($app.MenuId == "profile") {
            if ($masterGrid.tbl == "") {
                $masterGrid.tbl = "1";

            } else if ($masterGrid.tbl == "1") {
                $masterGrid.tbl = "2";

            } else if ($masterGrid.tbl == "2") {
                $masterGrid.tbl = "3";

            } else if ($masterGrid.tbl == "3") {
                $masterGrid.tbl = "4";
            }
            else if ($masterGrid.tbl == "4") {
                $masterGrid.tbl = "5";
            }



        } else {
            $masterGrid.tbl = tblName;
            // $app.MenuId = "";
        }

        var grid = '<table id="tblMasterGird' + $masterGrid.tbl + '" class="table table-responsive table-striped table-hover table-condensed userTablehand dataTable no-footer" style="width: 100% !important;color: black;overflow-x: auto;overflow-y: hidden;">'
        grid = grid + '<thead><tr>'
        for (var cnt = 0; cnt < context.length; cnt++) {
            if (cnt == 0) {
                $masterGrid.gridColKey = context[cnt].GridColHeader;
            }
            var Headertext = context[cnt].GridColHeader.toUpperCase() == "ISACTIVE" ? "Status" : context[cnt].GridColHeader;
            if (Headertext.length > 4 && $app.MenuId.indexOf("Excel_") < 0 && $app.MenuId.indexOf("MasterReport") < 0 && $app.MenuId.indexOf("MasterModifyHistory") < 0 && $app.MenuId.indexOf("profile") < 0) {
                if (Headertext.indexOf("Name") >= 0) {
                    Headertext = Headertext.replace("Name", " Name");
                }
                else if (Headertext.indexOf('_TB') >= 0) {

                    Headertext = Headertext.replace("_TB", "");
                }
            }
            else if ($app.MenuId.indexOf("Report_") >= 0) {
                Headertext = Headertext.replace(/_/g, "");
            }
            else if ($app.MenuId.indexOf("Excel_") < 0 && $app.MenuId.indexOf("MasterReport") < 0 && $app.MenuId.indexOf("MasterModifyHistory") < 0 && $app.MenuId.indexOf("profile") < 0) {
                if (Headertext == "Name")
                    Headertext = $app.MenuName + ' Name';
                else if (Headertext == "Code")
                    Headertext = $app.MenuName + ' Code';
            }
            else if ($app.MenuId.indexOf("Excel_") >= 0 || $app.MenuId.indexOf("MasterReport") >= 0 || $app.MenuId.indexOf("MasterModifyHistory") >= 0 || $app.MenuId.indexOf("profile") >= 0) {
                Headertext = Headertext.replace(/ /g, "_");
            }

            grid = grid + '<th class="' + context[cnt].GridcssClass + '">' + Headertext + '</th>'
        }
        grid = grid + '</tr></thead>';
        grid = grid + '<tfoot><tr>'
        for (var cnt = 0; cnt < context.length; cnt++) {//for action td 
            grid = grid + '<th>' + context[cnt].GridColHeader + '</th>';
        }
        grid = grid + '</tr></tfoot>';
        grid = grid + '<tbody><tr>'
        for (var cnt = 0; cnt < context.length; cnt++) {//for action td 
            grid = grid + '<td></td>';
        }
        grid = grid + '</tr></tbody></table>';
        return grid;

    },
    createMasterGrid: function () {

        $masterGrid.MasterGridObject();
        var modelContent = $masterGrid.createTable($masterGrid.gridObject);
        $('#dvTable').html('');
        $('#dvTable').html(modelContent);
        //$('#lblselectedmenuTitle').text($app.MenuName);
        $('#MPtitle').html('<h2>' + $('#' + $app.MenuId).html() + '</h2>');
        $masterGrid.LoadMastergrid($masterGrid.gridObject);
    },
    MasterGridObject: function () {


        $.ajax({
            url: window.location.origin + '/PMS/GetGridDetail',
            data: JSON.stringify({ MenuId: $app.MenuId }),
            dataType: "json",
            contentType: "application/json",
            type: "POST",
            async: false,
            success: function (jsonResult) {
                $app.CheckSessionExpired(jsonResult);
                switch (jsonResult.success) {
                    case true:
                        var gridObject;
                        $masterGrid.gridObject = jsonResult.result[0];
                        $masterGrid.gridData = JSON.parse(jsonResult.result[1]);
                        //Save and Add Feature
                        if (jsonResult.result[2] == "Yes")
                            $('#btnAddMaster').show();
                        else
                            $('#btnAddMaster').hide();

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




    },
    EDCSDownloadPdf: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'GET',
                url: window.location.origin + '/Application/GetEDCSPdfReport',
                data: { "PID": context.PID },
                success: function (data) {
                    $app.CheckSessionExpired(data);
                    window.location = window.location.origin + '/Application/GetEDCSPdfReport'
                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    EDCSCancelData: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Application/EDCSCancel',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $('#btnEDCSSearch').click();
                            $app.showAlert("Cancelled successfully", 2);
                            break;
                        case false:
                            $app.showAlert("Error in Saving", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    LoadMastergrid: function (context) {

        var columnsValue = [];
        var columnDef = [];
        for (var cnt = 0; cnt < context.length; cnt++) {

            if (context[cnt].GridColHeader == "Action" || context[cnt].GridColHeader == "Select All" || context[cnt].GridColHeader == "FlowChart") {
                columnsValue.push({ "data": null });
            }
            else {
                columnsValue.push({ "data": context[cnt].GridColHeader });
            }
            if (context[cnt].GridcssClass == 'nodisp') {
                columnDef.push({ "aTargets": [cnt], "sClass": context[cnt].GridcssClass, "bSearchable": false }); //for id column
            }
            else if (context[cnt].GridcssClass == 'DownDelete') {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "DownDeleteColumn",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                var b = $('<a href="#" class="editeButton" style="Padding-right: 10%; font-size: 15px;" title="Download"><span aria-hidden="true"><i class="icon fa fa-download"><i>Download</i></i></span></a>');
                                var c = $('<a href="#" class="deleteButton"  style="color: red;font-size: 15px;" title="Delete"><span aria-hidden="true" class="fa fa-remove (alias)"><i>Delete</i></span></a>');

                                b.button();
                                b.on('click', function () {

                                    $masterGrid.DownloadData({ filename: oData.Filename, PID: oData.PID });
                                    return false;
                                });
                                c.button();
                                c.on('click', function () {
                                    if (confirm('Are you sure ,do you want to delete?')) {
                                        $masterGrid.DeleteData({ Id: oData.RowID, filename: oData.Filename, PID: oData.PID });
                                    }
                                    return false;
                                });
                                $(nTd).empty();
                                //$(nTd).prepend(b);
                                $(nTd).prepend(b, c);
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridcssClass == 'Downonly') {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "DownDeleteColumn",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                var b = $('<a href="#" class="editeButton" style="Padding-right: 10%; font-size: 15px;" title="Download"><span aria-hidden="true"><i class="icon fa fa-download"><i>Download</i></i></span></a>');
                                b.button();
                                b.on('click', function () {

                                    $masterGrid.DownloadData({ filename: oData.Filename, PID: oData.PID });
                                    return false;
                                });
                                $(nTd).empty();
                                //$(nTd).prepend(b);
                                $(nTd).prepend(b);
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridColHeader == 'FlowChart') {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "FlowChart word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                var b = $('<a href="#" class="flowchart" title="Flow"><span aria-hidden="true"><i class="fa fa-line-chart"><i>Flow</i></i></span></button>');
                                // var c = $('<a href="#" class="deleteButton" title="Delete"><span aria-hidden="true" class="glyphicon glyphicon-remove"></span></button>');

                                b.button();
                                b.on('click', function () {
                                    $masterGrid.EditFlowData(oData);
                                    return false;
                                });
                                //c.button();
                                //c.on('click', function () {
                                //    if (confirm('Are you sure ,do you want to delete?')) {
                                //        //  $masterGrid.DeleteMasterData({ Id: oData.id });
                                //    }
                                //    return false;
                                //});
                                $(nTd).empty();
                                $(nTd).prepend(b);
                                //$(nTd).prepend(b, c);
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridColHeader == 'Resignation_FlowChart') {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "FlowChart word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {

                                var b = "";
                                if (oData.Resignation_PID == "0") {
                                    var b = $('<div href="#" class="flowchart" title="Flow"><span aria-hidden="true"><i class="fa fa-line-chart"><i>Flow</i></i></span></button> </div>');
                                }
                                else {
                                    var b = $('<a href="#" class="flowchart" title="Flow"><span aria-hidden="true"><i class="fa fa-line-chart"><i>Flow</i></i></span></button>');

                                    b.button();
                                    b.on('click', function () {
                                        $masterGrid.EditFlowData_Reg(oData.Resignation_PID, oData.Resignation_AppCode);
                                        return false;
                                    });
                                }

                                // var c = $('<a href="#" class="deleteButton" title="Delete"><span aria-hidden="true" class="glyphicon glyphicon-remove"></span></button>');

                                //oData["AppCode"] = oData.Resignation_AppCode;
                                //oData["PID"] = oData.Resignation_PID;


                                //c.button();
                                //c.on('click', function () {
                                //    if (confirm('Are you sure ,do you want to delete?')) {
                                //        //  $masterGrid.DeleteMasterData({ Id: oData.id });
                                //    }
                                //    return false;
                                //});
                                $(nTd).empty();
                                $(nTd).prepend(b);
                                //$(nTd).prepend(b, c);
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridColHeader == 'HandOver_FlowChart') {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "FlowChart word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {


                                var b = "";
                                if (oData.HandOver_PID == "0") {
                                    var b = $('<div href="#" class="flowchart" title="Flow"><span aria-hidden="true"><i class="fa fa-line-chart"><i>Flow</i></i></span></button> </div>');
                                }
                                else {
                                    var b = $('<a href="#" class="flowchart" title="Flow"><span aria-hidden="true"><i class="fa fa-line-chart"><i>Flow</i></i></span></button>');

                                    b.button();
                                    b.on('click', function () {
                                        $masterGrid.EditFlowData_Reg(oData.HandOver_PID, oData.HandOver_AppCode);
                                        return false;
                                    });
                                }

                                //oData["AppCode"] = oData.HandOver_AppCode;
                                //oData["PID"] = oData.HandOver_PID;


                                //c.button();
                                //c.on('click', function () {
                                //    if (confirm('Are you sure ,do you want to delete?')) {
                                //        //  $masterGrid.DeleteMasterData({ Id: oData.id });
                                //    }
                                //    return false;
                                //});
                                $(nTd).empty();
                                $(nTd).prepend(b);
                                //$(nTd).prepend(b, c);
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridColHeader == 'ExitInterview_FlowChart') {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "FlowChart word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {


                                var b = "";
                                if (oData.ExitInterview_PID == "0") {
                                    var b = $('<div href="#" class="flowchart" title="Flow"><span aria-hidden="true"><i class="fa fa-line-chart"><i>Flow</i></i></span></button> </div>');
                                }
                                else {
                                    var b = $('<a href="#" class="flowchart" title="Flow"><span aria-hidden="true"><i class="fa fa-line-chart"><i>Flow</i></i></span></button>');
                                    b.button();
                                    b.on('click', function () {
                                        $masterGrid.EditFlowData_Reg(oData.ExitInterview_PID, oData.ExitInterview_AppCode);
                                        return false;
                                    });
                                }
                                // var c = $('<a href="#" class="deleteButton" title="Delete"><span aria-hidden="true" class="glyphicon glyphicon-remove"></span></button>');

                                //oData["AppCode"] = oData.ExitInterview_AppCode;
                                //oData["PID"] = oData.ExitInterview_PID;


                                //c.button();
                                //c.on('click', function () {
                                //    if (confirm('Are you sure ,do you want to delete?')) {
                                //        //  $masterGrid.DeleteMasterData({ Id: oData.id });
                                //    }
                                //    return false;
                                //});
                                $(nTd).empty();
                                $(nTd).prepend(b);
                                //$(nTd).prepend(b, c);
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridcssClass == 'actionColumn') {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "actionColumn",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                var b = $('<a href="#" class="editeButton" title="Edit"><span aria-hidden="true"><i class="fa fa-edit"><i>Edit</i></i></span></button>');
                                // var c = $('<a href="#" class="deleteButton" title="Delete"><span aria-hidden="true" class="glyphicon glyphicon-remove"></span></button>');

                                b.button();
                                b.on('click', function () {
                                    $masterGrid.EditMasterData(oData);
                                    return false;
                                });
                                //c.button();
                                //c.on('click', function () {
                                //    if (confirm('Are you sure ,do you want to delete?')) {
                                //        //  $masterGrid.DeleteMasterData({ Id: oData.id });
                                //    }
                                //    return false;
                                //});
                                $(nTd).empty();
                                $(nTd).prepend(b);
                                //$(nTd).prepend(b, c);
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridcssClass == 'txtBoxColumn') {
                $masterGrid.gdColHKey = context[cnt].GridColHeader;

                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "txtBoxColumn word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                var txtdata = sData == null ? '' : sData;

                                var Disabled = ($app.WFTask_Name == "BM Executive" || $app.WFTask_Name == "BM Manager" || $app.WFTask_Name == "PurchasePayment"
                                || $app.WFTask_Name == "TOS Admin" || $app.WFTask_Name == "Accounts Executive" || $app.WFTask_Name == "Posting" || $app.WFTask_Name == "Material Handler"
                                || $app.WFTask_Name == "IT-Admin" || $app.WFTask_Name == "DeliveryControl") ? "" : "Disabled";
                                if ($app.WFTask_Name == "Process Owner") {
                                    Disabled = (oData.Approver == "Dept Head" || oData.Approver == "Co Ordinator-Gemba" || oData.Approver == "BM Cost Down" || oData.Approver == "BM Economical") ? "Disabled" : "";
                                }
                                if ($app.WFTask_Name == "Dept Head") {
                                    Disabled = (oData.Approver == "Process Owner" || oData.Approver == "Co Ordinator-Gemba" || oData.Approver == "BM Cost Down" || oData.Approver == "BM Economical") ? "Disabled" : "";
                                }
                                if ($app.WFTask_Name == "Co Ordinator-Gemba") {
                                    Disabled = (oData.Approver == "Dept Head" || oData.Approver == "Process Owner" || oData.Approver == "BM Cost Down" || oData.Approver == "BM Economical") ? "Disabled" : "";
                                }
                                else if ($app.WFTask_Name == "BM Cost Down") {
                                    Disabled = (oData.Approver == "BM Cost Down") ? "" : "Disabled";
                                }
                                else if ($app.WFTask_Name == "BM Economical") {
                                    Disabled = (oData.Approver == "BM Economical") ? "" : "Disabled";
                                }
                                else if ($app.WFTask_Name == "Internal Sales") {
                                    Disabled = "";
                                }

                                if ($app.WFSingle != "No") {
                                    var Maxlen = 'onkeyup = "this.value = minmax(this.value, 0, ' + oData.StdMarks + ')"';
                                    if ($app.WFTask_Name == "Posting" || $app.WFTask_Name == "Material Handler") {
                                        Maxlen = 'onkeyup = "this.value = minmax(this.value, 0, ' + oData.ActualQty + ')"'; //AvailableQty
                                    }
                                }
                                else {
                                    if ($app.WFTask_Name == "Internal Sales" && $masterGrid.gridObject[iCol].GridColHeader == "AllocatedQty_TB") {
                                        Maxlen = 'onkeyup = "this.value = minmax(this.value, 0, ' + oData.ModelFreezeQty + ')"';
                                    }
                                }
                                var Validation = ($app.WFTask_Name == "BM Executive" || $app.WFTask_Name == "BM Manager" || $app.WFTask_Name == "PurchasePayment") ? 'alphanumWOSpecial' : ($app.WFTask_Name == "Process Owner" || $app.WFTask_Name == "Dept Head" || $app.WFTask_Name == "Co Ordinator-Gemba" || $app.WFTask_Name == "BM Cost Down" || $app.WFTask_Name == "BM Economical" || $app.WFTask_Name == "Internal Sales") ? 'numbersonly' : ($app.WFTask_Name == "Posting" || $app.WFTask_Name == "Material Handler") ? 'checkDecimal' : 'alphanumWSpecial';
                                var b = $('<input type="text" autocomplete="off" onkeypress="return $validator.' + Validation + '(event, this.id);" onkeypress="return $validator.' + Validation + '(event, this.id);"  class="Grid-form-control GLCode ' + $masterGrid.gridObject[iCol].GridColHeader + '" id="' + oData.RowID + '" value="' + txtdata + '" ' + Disabled + ' ' + Maxlen + ' />');
                                $(nTd).empty();
                                $(nTd).html(b);
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridcssClass == 'btnDownload') {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "txtBoxColumn word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                var BDisabled = (oData.Status == "Complete") ? "" : "Disabled";
                                var CDisabled = ((oData.Status == "Complete") || (oData.Status == "Cancel")) ? "Disabled" : "";
                                var btnDown = (oData.Status == "Complete") ? "success" : "error";
                                var btnCan = (oData.Status == "Complete") ? "error" : "success";
                                var b = $('<button style="margin-top: 0 !important;Padding-right: 10%;background-color: #096909;border-color: #8dbf7e8a;padding: 0.25rem!important;" class="btn btn-' + btnDown + ' PRDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + BDisabled + ' type="button"><i class="icon fa fa-download"><i>Pdf</i></i></button>');
                                var c = $('<button style="margin-top: 0 !important;background-color: #f70707d1;border-color: #ec7f7f;padding: 0.25rem!important;" class="btn btn-' + btnCan + ' PRDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + CDisabled + ' type="button"><i class="icon fa fa-remove (alias)"><i>Cancel</i></i></button>');
                                $(nTd).empty();
                                //$(nTd).prepend(b);





                                if (oData.Status == "Request" || oData.Status == "Pending") {
                                    c.button();
                                    c.on('click', function () {
                                        if (confirm('Are you sure ,do you want to cancel?')) {
                                            $masterGrid.PRCancelData({ Id: oData.RowID, filename: oData.Filename, PID: oData.PID });
                                        }
                                        return false;
                                    });
                                    $(nTd).prepend(c);
                                } else if (oData.Status == "Complete") {
                                    b.button();
                                    b.on('click', function () {

                                        $masterGrid.PRDownloadPdf({ filename: oData.Filename, PID: oData.PID });
                                        return false;
                                    });
                                    $(nTd).prepend(b);
                                }
                                //$(nTd).prepend(b, c);
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridcssClass == 'RegDownonly') {


                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "DownDeleteColumn",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                var b = $('<a href="#" class="editeButton" style="Padding-right: 10%; font-size: 15px;" title="Download"><span aria-hidden="true"><i class="icon fa fa-download"><i>Download</i></i></span></a>');
                                b.button();
                                b.on('click', function () {

                                    $masterGrid.RegDownloadData({ filename: oData.Filename, PID: oData.P_ID, Empid: oData.Empid });
                                    return false;
                                });
                                $(nTd).empty();
                                //$(nTd).prepend(b);
                                $(nTd).prepend(b);
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridcssClass == 'RegAppListDownonly') {


                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "DownDeleteColumn",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                var b = "";


                                if (oData.Resignation_PID == "0" && oData.Resignation_PID == "0" && oData.Resignation_PID == "0") {
                                    var b = $('<div  class="editeButton" Disabled="Disabled"  style="Padding-right: 10%; font-size: 15px; color:red" title="Yet to apply"><span aria-hidden="true"><i> Yet to apply </i></span> </div>');
                                }
                                else if (oData.PP_ID != 0) {
                                    b = $('<a href="#" class="editeButton" style="Padding-right: 10%; font-size: 15px;" title="Download"><span aria-hidden="true"><i class="icon fa fa-download"><i>Download</i></i></span></a>');

                                    b.button();
                                    b.on('click', function () {


                                        $masterGrid.RegDownloadForm({ filename: oData.Filename, PID: oData.PID, Empid: oData.Empid });
                                        return false;
                                    });
                                }
                                else {
                                    var b = $('<div  class="editeButton" Disabled="Disabled"  style="Padding-right: 10%; font-size: 15px; color:red" title="Pending"><span aria-hidden="true"><i>Pending</i></span> </div>');
                                }



                                $(nTd).empty();
                                //$(nTd).prepend(b);                                
                                $(nTd).prepend(b);

                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridcssClass == 'btnDraftPayDownload') {

                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "txtBoxColumn word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                var BDisabled = ((oData.Draft == "Draft") && (oData.Status == "Pending")) ? "" : "Disabled";
                                var btnDown = ((oData.Draft == "Draft") && (oData.Status == "Pending")) ? "success" : "error";
                                var b = $('<button style="margin-top: 0 !important;Padding-right: 10%;background-color: #FFA500;border-color: #8dbf7e8a;padding: 0.25rem!important;" class="btn btn-' + btnDown + ' PRDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + BDisabled + ' type="button"><i class="icon fa fa-download"><i>Pdf</i></i></button>');
                                $(nTd).empty();
                                if ((oData.Draft == "Draft") && (oData.Status == "Pending")) {
                                    b.button();
                                    b.on('click', function () {
                                        $masterGrid.PaymentDownloadPdf({ filename: oData.Filename, PID: oData.PID });
                                        return false;
                                    });
                                    $(nTd).prepend(b);
                                }

                                //$(nTd).prepend(b, c);
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridcssClass == 'btnPayDownload') {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "txtBoxColumn word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                var BDisabled = (oData.Status == "Complete") ? "" : "Disabled";
                                var CDisabled = ((oData.Status == "Complete") || (oData.Status == "Cancel")) ? "Disabled" : "";
                                var btnDown = (oData.Status == "Complete") ? "success" : "error";
                                var btnCan = (oData.Status == "Complete") ? "error" : "success";
                                var b = $('<button style="margin-top: 0 !important;Padding-right: 10%;background-color: #096909;border-color: #8dbf7e8a;padding: 0.25rem!important;" class="btn btn-' + btnDown + ' PRDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + BDisabled + ' type="button"><i class="icon fa fa-download"><i>Pdf</i></i></button>');
                                var c = $('<button style="margin-top: 0 !important;background-color: #f70707d1;border-color: #ec7f7f;padding: 0.25rem!important;" class="btn btn-' + btnCan + ' PRDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + CDisabled + ' type="button"><i class="icon fa fa-remove (alias)"><i>Cancel</i></i></button>');
                                $(nTd).empty();
                                //$(nTd).prepend(b);

                                if (oData.Status == "Request" || oData.Status == "Pending") {
                                    c.button();
                                    c.on('click', function () {
                                        if (confirm('Are you sure ,do you want to cancel?')) {
                                            $masterGrid.PayRCancelData({ Id: oData.RowID, filename: oData.Filename, PID: oData.PID });
                                        }
                                        return false;
                                    });
                                    $(nTd).prepend(c);
                                } else if (oData.Status == "Complete") {
                                    b.button();
                                    b.on('click', function () {

                                        $masterGrid.PaymentDownloadPdf({ filename: oData.Filename, PID: oData.PID });
                                        return false;
                                    });
                                    $(nTd).prepend(b);
                                }

                                //$(nTd).prepend(b, c);
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridcssClass == 'btnPODownload') {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "txtBoxColumn word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {

                                var BDisabled = (oData.Status == "Complete") ? "" : "Disabled";
                                var CDisabled = ((oData.Status == "Complete") || (oData.Status == "Cancel")) ? "Disabled" : "";
                                var DDisabled = ((oData.Status == "WaitEdit1")) ? "Disabled" : "";
                                var btnDown = (oData.Status == "Complete") ? "success" : "error";
                                var btnCan = (oData.Status == "Complete") ? "error" : "success";
                                var btnupdate = (oData.Status == "WaitEdit" || oData.Status == "Complete" || oData.Status == "Pending" || oData.Status == "Request" || oData.Status == "Cancel" || oData.Status == "Reject") ? "error" : "success";
                                var b = $('<button style="margin-top: 0 !important;Padding-right: 10%;background-color: #096909;border-color: #8dbf7e8a;padding: 0.25rem!important;" class="btn btn-' + btnDown + ' PRDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + BDisabled + ' type="button"><i class="icon fa fa-download"><i>PDF</i></i></button>');
                                var c = $('<button style="margin-top: 0 !important;background-color: #f70707d1;border-color: #ec7f7f;padding: 0.25rem!important;" class="btn btn-' + btnCan + ' PRDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + CDisabled + ' type="button"><i class="icon fa fa-remove (alias)"><i>Cancel</i></i></button>');
                                var d = $('<button style="margin-top: 0 !important;background-color: #fffd45;border-color: #010203;padding: 0.25rem!important;" class="btn btn-' + btnupdate + ' PRDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + DDisabled + ' type="button"><i class="fa fa-caret-square-o-up"><i>Update</i></i></button>');

                                $(nTd).empty();
                                //$(nTd).prepend(b);

                                if (oData.Status == "Request" || oData.Status == "Pending") {
                                    c.button();
                                    c.on('click', function () {
                                        if (confirm('Are you sure ,do you want to cancel?')) {
                                            $masterGrid.POCancelData({ Id: oData.RowID, filename: oData.Filename, PID: oData.PID });
                                        }
                                        return false;
                                    });
                                    d.button();
                                    d.on('click', function () {
                                        if (confirm('Are you sure ,do you want to update?')) {
                                            $masterGrid.UpdateNonBOMPO({ PO: oData.PONumber, Empid: oData.ApplyBy, PID: oData.PID });
                                        }
                                        return false;
                                    });
                                    $(nTd).prepend(c, d);
                                } else if (oData.Status == "Complete") {
                                    b.button();
                                    b.on('click', function () {

                                        $masterGrid.PayRDownloadPdf({ PO: oData.PONumber, PID: oData.PID });
                                        return false;
                                    });
                                    d.button();
                                    d.on('click', function () {
                                        if (confirm('Are you sure ,do you want to update?')) {
                                            $masterGrid.UpdateNonBOMPO({ PO: oData.PONumber, Empid: oData.ApplyBy, PID: oData.PID });
                                        }
                                        return false;
                                    });
                                    $(nTd).prepend(b, d);
                                }
                                else if (oData.Status == "WaitEdit" || oData.Status == "Reject" || oData.Status == "Cancel") {
                                    d.button();
                                    d.on('click', function () {
                                        if (confirm('Are you sure ,do you want to update?')) {
                                            $masterGrid.UpdateNonBOMPO({ PO: oData.PONumber, Empid: oData.ApplyBy, PID: oData.PID });
                                        }
                                        return false;
                                    });
                                    $(nTd).prepend(d);
                                }



                            }

                        }

                    ); //for action column
            }
            else if (context[cnt].GridcssClass == 'btnPODownload1') {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "txtBoxColumn word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                var BDisabled = (oData.Status == "Complete") ? "" : "Disabled";
                                var btnDown = (oData.Status == "Complete") ? "success" : "success";
                                var b = $('<button style="margin-top: 0 !important;Padding-right: 10%;background-color: #096909;border-color: #8dbf7e8a;padding: 0.25rem!important;" class="btn btn-' + btnDown + ' PRDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + BDisabled + ' type="button"><i class="icon fa fa-download"><i>PDF</i></i></button>');

                                $(nTd).empty();
                                //$(nTd).prepend(b);

                                b.button();
                                b.on('click', function () {

                                    $masterGrid.PayRDownloadPdf({ PO: oData.PONumber, PID: oData.PID });
                                    return false;
                                });
                                $(nTd).prepend(b);
                                //$(nTd).prepend(b, c);
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridcssClass == 'btnSalesMasDown') {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "txtBoxColumn word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                var CDisabled = ((oData.Status == "Complete") || (oData.Status == "Cancel")) ? "Disabled" : "";
                                var btnCan = (oData.Status == "Complete") ? "error" : "success";
                                var c = $('<button style="margin-top: 0 !important;background-color: #f70707d1;border-color: #ec7f7f;padding: 0.25rem!important;" class="btn btn-' + btnCan + ' PRDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + CDisabled + ' type="button"><i class="icon fa fa-remove (alias)"><i>Remove</i></i></button>');

                                $(nTd).empty();
                                //$(nTd).prepend(b);

                                if (oData.Status != "Request") {
                                    c.button();
                                    c.on('click', function () {
                                        if (confirm('Are you sure ,do you want to Remove?')) {
                                            $masterGrid.SalesMasCancel({ Id: oData.RowID, filename: oData.Filename, PID: oData.RowID });
                                        }
                                        return false;
                                    });
                                    $(nTd).prepend(c);
                                }

                                //$(nTd).prepend(b, c);
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridcssClass == 'btnVehicleDownload') {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "txtBoxColumn word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                //var BDisabled = (oData.Status == "Complete") ? "" : "Disabled";
                                var CDisabled = ((oData.Status == "Complete") || (oData.Status == "Cancel")) ? "Disabled" : "";
                                var btnCan = (oData.Status == "Complete") ? "error" : "success";
                                var c = $('<button style="margin-top: 0 !important;background-color: #f70707d1;border-color: #ec7f7f;padding: 0.25rem!important;" class="btn btn-' + btnCan + ' PRDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + CDisabled + ' type="button"><i class="icon fa fa-remove (alias)"><i>Cancel</i></i></button>');
                                $(nTd).empty();

                                if (oData.Status == "Request" || oData.Status == "Pending") {
                                    c.button();
                                    c.on('click', function () {
                                        if (confirm('Are you sure ,do you want to cancel?')) {
                                            $masterGrid.VehicleCancelData({ Id: oData.RowID, filename: oData.Filename, PID: oData.PID });
                                        }
                                        return false;
                                    });
                                    $(nTd).prepend(c);
                                }
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridcssClass == 'btnKZPODownload') {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "txtBoxColumn word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                var CDisabled = ((oData.Status == "Complete") || (oData.Status == "Cancel")) ? "Disabled" : "";
                                var btnCan = (oData.Status == "Complete") ? "error" : "success";
                                var c = $('<button style="margin-top: 0 !important;background-color: #f70707d1;border-color: #ec7f7f;padding: 0.25rem!important;" class="btn btn-' + btnCan + ' PRDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + CDisabled + ' type="button"><i class="icon fa fa-remove (alias)"><i>Remove</i></i></button>');

                                $(nTd).empty();
                                //$(nTd).prepend(b);

                                if (oData.Status != "Request") {
                                    c.button();
                                    c.on('click', function () {
                                        if (confirm('Are you sure ,do you want to Remove?')) {
                                            $masterGrid.KaizenPORemove({ Id: oData.RowID, filename: oData.Filename, PID: oData.RowID });
                                        }
                                        return false;
                                    });
                                    $(nTd).prepend(c);
                                }

                                //$(nTd).prepend(b, c);
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridcssClass == 'btnKZHeadDownload') {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "txtBoxColumn word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                var CDisabled = ((oData.Status == "Complete") || (oData.Status == "Cancel")) ? "Disabled" : "";
                                var btnCan = (oData.Status == "Complete") ? "error" : "success";
                                var c = $('<button style="margin-top: 0 !important;background-color: #f70707d1;border-color: #ec7f7f;padding: 0.25rem!important;" class="btn btn-' + btnCan + ' PRDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + CDisabled + ' type="button"><i class="icon fa fa-remove (alias)"><i>Remove</i></i></button>');

                                $(nTd).empty();
                                //$(nTd).prepend(b);

                                if (oData.Status != "Request") {
                                    c.button();
                                    c.on('click', function () {
                                        if (confirm('Are you sure ,do you want to Remove?')) {
                                            $masterGrid.KaizenHeadRemove({ Id: oData.RowID, filename: oData.Filename, PID: oData.RowID });
                                        }
                                        return false;
                                    });
                                    $(nTd).prepend(c);
                                }

                                //$(nTd).prepend(b, c);
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridcssClass == 'btnPayVendorDown') {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "txtBoxColumn word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                var CDisabled = ((oData.Status == "Complete") || (oData.Status == "Cancel")) ? "Disabled" : "";
                                var btnCan = (oData.Status == "Complete") ? "error" : "success";
                                var c = $('<button style="margin-top: 0 !important;background-color: #f70707d1;border-color: #ec7f7f;padding: 0.25rem!important;" class="btn btn-' + btnCan + ' PRDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + CDisabled + ' type="button"><i class="icon fa fa-remove (alias)"><i>Remove</i></i></button>');

                                $(nTd).empty();
                                //$(nTd).prepend(b);

                                if (oData.Status != "Request") {
                                    c.button();
                                    c.on('click', function () {
                                        if (confirm('Are you sure ,do you want to Remove?')) {
                                            $masterGrid.PayVendorRemove({ Id: oData.RowID, filename: oData.Filename, PID: oData.RowID });
                                        }
                                        return false;
                                    });
                                    $(nTd).prepend(c);
                                }

                                //$(nTd).prepend(b, c);
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridcssClass == 'btnRTVVendorDown') {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "txtBoxColumn word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                var CDisabled = ((oData.Status == "Complete") || (oData.Status == "Cancel")) ? "Disabled" : "";
                                var btnCan = (oData.Status == "Complete") ? "error" : "success";
                                var c = $('<button style="margin-top: 0 !important;background-color: #f70707d1;border-color: #ec7f7f;padding: 0.25rem!important;" class="btn btn-' + btnCan + ' PRDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + CDisabled + ' type="button"><i class="icon fa fa-remove (alias)"><i>Remove</i></i></button>');

                                $(nTd).empty();
                                //$(nTd).prepend(b);

                                if (oData.Status != "Request") {
                                    c.button();
                                    c.on('click', function () {
                                        if (confirm('Are you sure ,do you want to Remove?')) {
                                            $masterGrid.RTVVendorRemove({ Id: oData.RowID, filename: oData.Filename, PID: oData.RowID });
                                        }
                                        return false;
                                    });
                                    $(nTd).prepend(c);
                                }

                                //$(nTd).prepend(b, c);
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridcssClass == 'btnFoodDownload') {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "txtBoxColumn word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                //var BDisabled = (oData.Status == "Complete") ? "" : "Disabled";
                                var CDisabled = ((oData.Status == "Complete") || (oData.Status == "Cancel")) ? "Disabled" : "";
                                var btnCan = (oData.Status == "Complete") ? "error" : "success";
                                var c = $('<button style="margin-top: 0 !important;background-color: #f70707d1;border-color: #ec7f7f;padding: 0.25rem!important;" class="btn btn-' + btnCan + ' PRDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + CDisabled + ' type="button"><i class="icon fa fa-remove (alias)"><i>Cancel</i></i></button>');
                                $(nTd).empty();

                                if (oData.Status == "Request" || oData.Status == "Pending") {
                                    c.button();
                                    c.on('click', function () {
                                        if (confirm('Are you sure ,do you want to cancel?')) {
                                            $masterGrid.FoodCancelData({ Id: oData.RowID, filename: oData.Filename, PID: oData.PID });
                                        }
                                        return false;
                                    });
                                    $(nTd).prepend(c);
                                }
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridcssClass == 'btnStrAppDownload') {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "txtBoxColumn word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                var CDisabled = ((oData.Status == "Complete") || (oData.Status == "Cancel")) ? "Disabled" : "";
                                var btnCan = (oData.Status == "Complete") ? "error" : "success";
                                var c = $('<button style="margin-top: 0 !important;background-color: #f70707d1;border-color: #ec7f7f;padding: 0.25rem!important;" class="btn btn-' + btnCan + ' PRDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + CDisabled + ' type="button"><i class="icon fa fa-remove (alias)"><i>Remove</i></i></button>');

                                $(nTd).empty();
                                //$(nTd).prepend(b);

                                if (oData.Status != "Request") {
                                    c.button();
                                    c.on('click', function () {
                                        if (confirm('Are you sure ,do you want to Remove?')) {
                                            $masterGrid.StrRemove({ Id: oData.RowID, filename: oData.Filename, PID: oData.RowID });
                                        }
                                        return false;
                                    });
                                    $(nTd).prepend(c);
                                }

                                //$(nTd).prepend(b, c);
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridcssClass == 'btnMCAppDownload') {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "txtBoxColumn word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                var CDisabled = ((oData.Status == "Complete") || (oData.Status == "Cancel")) ? "Disabled" : "";
                                var btnCan = (oData.Status == "Complete") ? "error" : "success";
                                var c = $('<button style="margin-top: 0 !important;background-color: #f70707d1;border-color: #ec7f7f;padding: 0.25rem!important;" class="btn btn-' + btnCan + ' PRDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + CDisabled + ' type="button"><i class="icon fa fa-remove (alias)"><i>Remove</i></i></button>');

                                $(nTd).empty();
                                //$(nTd).prepend(b);

                                if (oData.Status != "Request") {
                                    c.button();
                                    c.on('click', function () {
                                        if (confirm('Are you sure ,do you want to Remove?')) {
                                            $masterGrid.MCRemove({ Id: oData.RowID, filename: oData.Filename, PID: oData.RowID });
                                        }
                                        return false;
                                    });
                                    $(nTd).prepend(c);
                                }

                                //$(nTd).prepend(b, c);
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridcssClass == 'btnKZDownload') {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "txtBoxColumn word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                //var BDisabled = (oData.Status == "Complete") ? "" : "Disabled";
                                var CDisabled = ((oData.Status == "Complete") || (oData.Status == "Cancel")) ? "Disabled" : "";
                                var btnCan = (oData.Status == "Complete") ? "error" : "success";
                                var c = $('<button style="margin-top: 0 !important;background-color: #f70707d1;border-color: #ec7f7f;padding: 0.25rem!important;" class="btn btn-' + btnCan + ' PRDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + CDisabled + ' type="button"><i class="icon fa fa-remove (alias)"><i>Cancel</i></i></button>');
                                $(nTd).empty();

                                if (oData.Status == "Request" || oData.Status == "Pending") {
                                    c.button();
                                    c.on('click', function () {
                                        if (confirm('Are you sure ,do you want to cancel?')) {
                                            $masterGrid.KZCancelData({ Id: oData.RowID, filename: oData.Filename, PID: oData.PID });
                                        }
                                        return false;
                                    });
                                    $(nTd).prepend(c);
                                }
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridcssClass == 'btnVMFDownload') {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "txtBoxColumn word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                var BDisabled = (oData.Status == "Complete" || oData.Status == "WaitEdit") ? "" : "Disabled";
                                var CDisabled = ((oData.Status == "Complete") || (oData.Status == "Cancel")) ? "Disabled" : "";
                                var btnDown = (oData.Status == "Complete" || oData.Status == "WaitEdit") ? "success" : "error";
                                var btnCan = (oData.Status == "Complete") ? "error" : "success";
                                var b = $('<button style="margin-top: 0 !important;Padding-right: 10%;background-color: #096909;border-color: #8dbf7e8a;padding: 0.25rem!important;" class="btn btn-' + btnDown + ' VMFDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + BDisabled + ' type="button"><i class="icon fa fa-download"><i>Pdf</i></i></button>');
                                var c = $('<button style="margin-top: 0 !important;background-color: #f70707d1;border-color: #ec7f7f;padding: 0.25rem!important;" class="btn btn-' + btnCan + ' VMFDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + CDisabled + ' type="button"><i class="icon fa fa-remove (alias)"><i>Cancel</i></i></button>');
                                $(nTd).empty();
                                if (oData.Status == "Request" || oData.Status == "Pending") {
                                    c.button();
                                    c.on('click', function () {
                                        if (confirm('Are you sure ,do you want to cancel?')) {
                                            $masterGrid.VMFCancelData({ Id: oData.RowID, filename: oData.Filename, PID: oData.PID });
                                        }
                                        return false;
                                    });
                                    $(nTd).prepend(c);
                                } else if (oData.Status == "Complete" || oData.Status == "WaitEdit") {
                                    b.button();
                                    b.on('click', function () {

                                        $masterGrid.VMFDownloadPdf({ filename: oData.Filename, PID: oData.PID });
                                        return false;
                                    });
                                    $(nTd).prepend(b);
                                }
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridcssClass == 'btnExpAppDownload') {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "txtBoxColumn word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                var CDisabled = ((oData.Status == "Complete") || (oData.Status == "Cancel")) ? "Disabled" : "";
                                var btnCan = (oData.Status == "Complete") ? "error" : "success";
                                var c = $('<button style="margin-top: 0 !important;background-color: #f70707d1;border-color: #ec7f7f;padding: 0.25rem!important;" class="btn btn-' + btnCan + ' PRDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + CDisabled + ' type="button"><i class="icon fa fa-remove (alias)"><i>Remove</i></i></button>');

                                $(nTd).empty();
                                //$(nTd).prepend(b);

                                if (oData.Status != "Request") {
                                    c.button();
                                    c.on('click', function () {
                                        if (confirm('Are you sure ,do you want to Remove?')) {
                                            $masterGrid.ExpenseApproverRemove({ Id: oData.RowID, filename: oData.Filename, PID: oData.RowID });
                                        }
                                        return false;
                                    });
                                    $(nTd).prepend(c);
                                }

                                //$(nTd).prepend(b, c);
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridcssClass == 'btnVendorBuyerDownload') {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "txtBoxColumn word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                var CDisabled = ((oData.Status == "Complete") || (oData.Status == "Cancel")) ? "Disabled" : "";
                                var btnCan = (oData.Status == "Complete") ? "error" : "success";
                                var c = $('<button style="margin-top: 0 !important;background-color: #f70707d1;border-color: #ec7f7f;padding: 0.25rem!important;" class="btn btn-' + btnCan + ' PRDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + CDisabled + ' type="button"><i class="icon fa fa-remove (alias)"><i>Remove</i></i></button>');

                                $(nTd).empty();
                                //$(nTd).prepend(b);

                                if (oData.Status != "Request") {
                                    c.button();
                                    c.on('click', function () {
                                        if (confirm('Are you sure ,do you want to Remove?')) {
                                            $masterGrid.VendorMappingRemove({ Id: oData.RowID, filename: oData.Filename, PID: oData.RowID });
                                        }
                                        return false;
                                    });
                                    $(nTd).prepend(c);
                                }

                                //$(nTd).prepend(b, c);
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridcssClass == 'btnAODMasDownload') {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "txtBoxColumn word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                var CDisabled = ((oData.Status == "Complete") || (oData.Status == "Cancel")) ? "Disabled" : "";
                                var btnCan = (oData.Status == "Complete") ? "error" : "success";
                                var c = $('<button style="margin-top: 0 !important;background-color: #f70707d1;border-color: #ec7f7f;padding: 0.25rem!important;" class="btn btn-' + btnCan + ' PRDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + CDisabled + ' type="button"><i class="icon fa fa-remove (alias)"><i>Remove</i></i></button>');

                                $(nTd).empty();
                                //$(nTd).prepend(b);

                                if (oData.Status != "Request") {
                                    c.button();
                                    c.on('click', function () {
                                        if (confirm('Are you sure ,do you want to Remove?')) {
                                            $masterGrid.AODApproverRemove({ Id: oData.RowID, filename: oData.Filename, PID: oData.RowID });
                                        }
                                        return false;
                                    });
                                    $(nTd).prepend(c);
                                }

                                //$(nTd).prepend(b, c);
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridcssClass == 'btnExpenseDownload') {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "txtBoxColumn word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                var BDisabled = (oData.Status == "Complete") ? "" : "Disabled";
                                var CDisabled = ((oData.Status == "Complete") || (oData.Status == "Cancel")) ? "Disabled" : "";
                                var btnDown = (oData.Status == "Complete") ? "success" : "error";
                                var btnCan = (oData.Status == "Complete") ? "error" : "success";
                                var b = $('<button style="margin-top: 0 !important;Padding-right: 10%;background-color: #096909;border-color: #8dbf7e8a;padding: 0.25rem!important;" class="btn btn-' + btnDown + ' ExpenseDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + BDisabled + ' type="button"><i class="icon fa fa-download"><i>Pdf</i></i></button>');
                                var c = $('<button style="margin-top: 0 !important;background-color: #f70707d1;border-color: #ec7f7f;padding: 0.25rem!important;" class="btn btn-' + btnCan + ' ExpenseDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + CDisabled + ' type="button"><i class="icon fa fa-remove (alias)"><i>Cancel</i></i></button>');
                                $(nTd).empty();
                                //$(nTd).prepend(b);


                                if (oData.Status == "Request" || oData.Status == "Pending") {
                                    c.button();
                                    c.on('click', function () {
                                        if (confirm('Are you sure ,do you want to cancel?')) {
                                            $masterGrid.ExpenseCancelData({ Id: oData.RowID, filename: oData.Filename, PID: oData.PID });
                                        }
                                        return false;
                                    });
                                    $(nTd).prepend(c);
                                } else if (oData.Status == "Complete") {
                                    b.button();
                                    b.on('click', function () {

                                        $masterGrid.ExpenseDownloadPdf({ filename: oData.Filename, PID: oData.PID });
                                        return false;
                                    });
                                    $(nTd).prepend(b);
                                }
                                //$(nTd).prepend(b, c);
                            }
                        }

                    ); //for action column
            }

            else if (context[cnt].GridcssClass == 'btnEDCSDownload') {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "txtBoxColumn word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                var BDisabled = (oData.Status == "Complete") ? "" : "Disabled";
                                var CDisabled = ((oData.Status == "Complete") || (oData.Status == "Cancel")) ? "Disabled" : "";
                                var btnDown = (oData.Status == "Complete") ? "success" : "error";
                                var btnCan = (oData.Status == "Complete") ? "error" : "success";
                                var b = $('<button style="margin-top: 0 !important;Padding-right: 10%;background-color: #096909;border-color: #8dbf7e8a;padding: 0.25rem!important;" class="btn btn-' + btnDown + ' PRDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + BDisabled + ' type="button"><i class="icon fa fa-download"><i>Pdf</i></i></button>');
                                var c = $('<button style="margin-top: 0 !important;background-color: #f70707d1;border-color: #ec7f7f;padding: 0.25rem!important;" class="btn btn-' + btnCan + ' PRDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + CDisabled + ' type="button"><i class="icon fa fa-remove (alias)"><i>Cancel</i></i></button>');
                                $(nTd).empty();
                                //$(nTd).prepend(b);

                                if (oData.Status == "Request" || oData.Status == "Pending") {
                                    c.button();
                                    c.on('click', function () {
                                        if (confirm('Are you sure ,do you want to cancel?')) {
                                            $masterGrid.EDCSCancelData({ Id: oData.RowID, filename: oData.Filename, PID: oData.PID });
                                        }
                                        return false;
                                    });
                                    $(nTd).prepend(c);
                                } else if (oData.Status == "Complete") {
                                    b.button();
                                    b.on('click', function () {

                                        $masterGrid.EDCSDownloadPdf({ filename: oData.Filename, PID: oData.PID });
                                        return false;
                                    });
                                    $(nTd).prepend(b);
                                }
                                //$(nTd).prepend(b, c);
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridcssClass == 'btnP2PDownload') {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "txtBoxColumn word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                var BDisabled = (oData.Status == "Complete") ? "" : "Disabled";
                                var CDisabled = ((oData.Status == "Complete") || (oData.Status == "Cancel")) ? "Disabled" : "";
                                var btnDown = (oData.Status == "Complete") ? "success" : "error";
                                var btnCan = (oData.Status == "Complete") ? "error" : "success";
                                var b = $('<button style="margin-top: 0 !important;Padding-right: 10%;background-color: #096909;border-color: #8dbf7e8a;padding: 0.25rem!important;" class="btn btn-' + btnDown + ' ExpenseDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + BDisabled + ' type="button"><i class="icon fa fa-download"><i>Pdf</i></i></button>');
                                var c = $('<button style="margin-top: 0 !important;background-color: #f70707d1;border-color: #ec7f7f;padding: 0.25rem!important;" class="btn btn-' + btnCan + ' ExpenseDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + CDisabled + ' type="button"><i class="icon fa fa-remove (alias)"><i>Cancel</i></i></button>');
                                $(nTd).empty();
                                //$(nTd).prepend(b);


                                if (oData.Status == "Request" || oData.Status == "Pending") {
                                    c.button();
                                    c.on('click', function () {
                                        if (confirm('Are you sure ,do you want to cancel?')) {
                                            $masterGrid.P2PCancelData({ Id: oData.RowID, filename: oData.Filename, PID: oData.PID });
                                        }
                                        return false;
                                    });
                                    $(nTd).prepend(c);
                                } else if (oData.Status == "Complete") {
                                    b.button();
                                    b.on('click', function () {

                                        $masterGrid.P2PDownloadPdf({ filename: oData.Filename, PID: oData.PID });
                                        return false;
                                    });
                                    $(nTd).prepend(b);
                                }
                                //$(nTd).prepend(b, c);
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridcssClass == 'btnPriceInfoDownload') {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "txtBoxColumn word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                var CDisabled = ((oData.Status == "Complete") || (oData.Status == "Cancel")) ? "Disabled" : "";
                                var btnCan = (oData.Status == "Complete") ? "error" : "success";
                                var c = $('<button style="margin-top: 0 !important;background-color: #f70707d1;border-color: #ec7f7f;padding: 0.25rem!important;" class="btn btn-' + btnCan + ' PRDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + CDisabled + ' type="button"><i class="icon fa fa-remove (alias)"><i>Cancel</i></i></button>');
                                $(nTd).empty();

                                if (oData.Status == "Request" || oData.Status == "Pending") {
                                    c.button();
                                    c.on('click', function () {
                                        if (confirm('Are you sure ,do you want to cancel?')) {
                                            $masterGrid.PriceInfoCancelData({ Id: oData.RowID, filename: oData.Filename, PID: oData.PID });
                                        }
                                        return false;
                                    });
                                    $(nTd).prepend(c);
                                }
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridcssClass == 'btnITServiceDownload') {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "txtBoxColumn word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                //var BDisabled = (oData.Status == "Complete") ? "" : "Disabled";
                                var CDisabled = ((oData.Status == "Complete") || (oData.Status == "Cancel")) ? "Disabled" : "";
                                var btnCan = (oData.Status == "Complete") ? "error" : "success";
                                var c = $('<button style="margin-top: 0 !important;background-color: #f70707d1;border-color: #ec7f7f;padding: 0.25rem!important;" class="btn btn-' + btnCan + ' PRDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + CDisabled + ' type="button"><i class="icon fa fa-remove (alias)"><i>Cancel</i></i></button>');
                                $(nTd).empty();

                                if (oData.Status == "Request" || oData.Status == "Pending") {
                                    c.button();
                                    c.on('click', function () {
                                        if (confirm('Are you sure ,do you want to cancel?')) {
                                            $masterGrid.ITServiceCancelData({ Id: oData.RowID, filename: oData.Filename, PID: oData.PID });
                                        }
                                        return false;
                                    });
                                    $(nTd).prepend(c);
                                }
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridcssClass == 'btnTNSDownload') {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "txtBoxColumn word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                //var BDisabled = (oData.Status == "Complete") ? "" : "Disabled";
                                var CDisabled = ((oData.Status == "Complete") || (oData.Status == "Cancel")) ? "Disabled" : "";
                                var btnCan = (oData.Status == "Complete") ? "error" : "success";
                                var c = $('<button style="margin-top: 0 !important;background-color: #f70707d1;border-color: #ec7f7f;padding: 0.25rem!important;" class="btn btn-' + btnCan + ' PRDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + CDisabled + ' type="button"><i class="icon fa fa-remove (alias)"><i>Cancel</i></i></button>');
                                $(nTd).empty();

                                if (oData.Status == "Request" || oData.Status == "Pending") {
                                    c.button();
                                    c.on('click', function () {
                                        if (confirm('Are you sure ,do you want to cancel?')) {
                                            $masterGrid.TNSPayCancelData({ Id: oData.RowID, filename: oData.Filename, PID: oData.PID });
                                        }
                                        return false;
                                    });
                                    $(nTd).prepend(c);
                                }
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridcssClass == 'btnAODDownload') {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "txtBoxColumn word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                var BDisabled = (oData.Status == "Complete") ? "" : "Disabled";
                                var CDisabled = ((oData.Status == "Complete") || (oData.Status == "Cancel")) ? "Disabled" : "";
                                var btnDown = (oData.Status == "Complete") ? "success" : "error";
                                var btnCan = (oData.Status == "Complete") ? "error" : "success";
                                var b = $('<button style="margin-top: 0 !important;Padding-right: 10%;background-color: #096909;border-color: #8dbf7e8a;padding: 0.25rem!important;" class="btn btn-' + btnDown + ' ExpenseDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + BDisabled + ' type="button"><i class="icon fa fa-download"><i>Pdf</i></i></button>');
                                var c = $('<button style="margin-top: 0 !important;background-color: #f70707d1;border-color: #ec7f7f;padding: 0.25rem!important;" class="btn btn-' + btnCan + ' ExpenseDownload ' + $masterGrid.gridObject[iCol].GridColHeader + '"' + CDisabled + ' type="button"><i class="icon fa fa-remove (alias)"><i>Cancel</i></i></button>');
                                $(nTd).empty();
                                //$(nTd).prepend(b);


                                if (oData.Status == "Request" || oData.Status == "Pending") {
                                    c.button();
                                    c.on('click', function () {
                                        if (confirm('Are you sure ,do you want to cancel?')) {
                                            $masterGrid.AODCancelData({ Id: oData.RowID, filename: oData.Filename, PID: oData.PID });
                                        }
                                        return false;
                                    });
                                    $(nTd).prepend(c);
                                } else if (oData.Status == "Complete") {
                                    b.button();
                                    b.on('click', function () {

                                        $masterGrid.AODDownloadPdf({ filename: oData.Filename, PID: oData.PID });
                                        return false;
                                    });
                                    $(nTd).prepend(b);
                                }
                                //$(nTd).prepend(b, c);
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridcssClass == 'selectColumn' && $masterGrid.tbl != 'BInbox') {

                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "selectColumn word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                var b = $('<a href="#"><span aria-hidden="true">' + oData.PID + '</span></button>');
                                // var c = $('<a href="#" class="deleteButton" title="Delete"><span aria-hidden="true" class="glyphicon glyphicon-remove"></span></button>');

                                b.button();
                                b.on('click', function () {
                                    $masterGrid.EditMasterData_WF(oData);
                                    return false;
                                });
                                //c.button();
                                //c.on('click', function () {
                                //    if (confirm('Are you sure ,do you want to delete?')) {
                                //        //  $masterGrid.DeleteMasterData({ Id: oData.id });
                                //    }
                                //    return false;
                                //});
                                $(nTd).empty();
                                $(nTd).prepend(b);
                                //$(nTd).prepend(b, c);
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].GridcssClass == 'selectCheck') {

                columnDef.push(
                        {

                            "aTargets": [cnt],
                            "sClass": "selectCheckColumn word-wrap",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                var b = $('<input type="checkbox" value=' + oData.PID + '_' + oData.AppCode + '_' + oData.ApprovalApi + ' id=' + oData.PID + ' class="Check ' + oData.PID + '" style="width: 100%;font-size: x-small;" />');
                                //var b = $('<a href="#"><span aria-hidden="true">' + oData.PID + '</span></button>');
                                // var c = $('<a href="#" class="deleteButton" title="Delete"><span aria-hidden="true" class="glyphicon glyphicon-remove"></span></button>');

                                //b.button();
                                //b.on('click', function () {
                                //    $masterGrid.EditMasterData_WF(oData);
                                //    return false;
                                //});

                                //c.button();
                                //c.on('click', function () {
                                //    if (confirm('Are you sure ,do you want to delete?')) {
                                //        //  $masterGrid.DeleteMasterData({ Id: oData.id });
                                //    }
                                //    return false;
                                //});
                                $(nTd).empty();
                                $(nTd).prepend(b);
                                //$(nTd).prepend(b, c);
                            }
                        }

                    ); //for selectCheck column
            }

            else if (context[cnt].GridcssClass == 'btnRTEDownload') {


                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "DownDeleteColumn",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                                var b = "";


                                if (oData.Resignation_PID == "0" && oData.Resignation_PID == "0" && oData.Resignation_PID == "0") {
                                    var b = $('<div  class="editeButton" Disabled="Disabled"  style="Padding-right: 10%; font-size: 15px; color:red" title="Yet to apply"><span aria-hidden="true"><i> Yet to apply </i></span> </div>');
                                }
                                else if (oData.PP_ID != 0) {
                                    b = $('<a href="#" class="editeButton" style="Padding-right: 10%; font-size: 15px;" title="Download"><span aria-hidden="true"><i class="icon fa fa-download"><i>Download</i></i></span></a>');

                                    b.button();
                                    b.on('click', function () {


                                        $RTEWF.base64toPDF({ data: oData.FILE_STREAM_COL, FILENAME: oData.FILENAME });
                                        //$RTEWF.base64toPDF({ data: oData.city, FILENAME: oData.name });
                                        return false;
                                    });
                                }
                                else {
                                    var b = $('<div  class="editeButton" Disabled="Disabled"  style="Padding-right: 10%; font-size: 15px; color:red" title="Pending"><span aria-hidden="true"><i>Pending</i></span> </div>');
                                }



                                $(nTd).empty();
                                //$(nTd).prepend(b);                                
                                $(nTd).prepend(b);

                            }
                        }

                    ); //for action column
            }



            else if (context[cnt].GridColHeader.toUpperCase() == "ISACTIVE") {
                columnDef.push(
                        {
                            "aTargets": [cnt],
                            "sClass": "actionColumn",
                            "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {

                                var b = '';
                                if (sData) {
                                    b = $('<i class="icon fa fa-check-square-o" aria-hidden="true" style="padding-left: 10%;color:green;"></i>');
                                } else {
                                    b = $('<i class="icon fa fa-window-close" aria-hidden="true" style="padding-left: 10%;color:red;"></i>');
                                }
                                $(nTd).empty();
                                $(nTd).prepend(b);
                            }
                        }

                    ); //for action column
            }
            else if (context[cnt].cssClass == 'edit') {
                columnDef.push({
                    "aTargets": [cnt],
                    "sClass": "actionColumn",
                    "fnCreatedCell": function (nTd, sData, oData, iRow, iCol) {
                        var b = $('<input type="text" id="txtNewVal_' + oData.attributeModId + '" value="' + oData.newVal + '" />');
                        $(nTd).html(b);
                    }
                });

            }
            else {
                columnDef.push({ "aTargets": [cnt], "sClass": "word-wrap", "bSearchable": true });
            }
        }

        /* Divya (to show all entries in approver history table*/
        if ($masterGrid.tbl == "GetUserHistoryList") {
            var dtClientList = $('#tblMasterGird' + $masterGrid.tbl).DataTable({
                "autoWidth": false,
                "bJQueryUI": true,
                'bLengthChange': true,
                'pagingType': "full_numbers",
                'bFilter': true,
                'bPaginate': true,
                'sPaginationType': 'full',
                'sDom': 'lBfrtip',
                'bAutoWidth': false,
                columns: columnsValue,
                "aoColumnDefs": columnDef,
                "aLengthMenu": [[10, 25, 50, 100, -1], [10, 25, 50, 100, "All"]],
                "iDisplayLength": -1,
                "aaData": $masterGrid.gridData,
                "processing": true,
                "buttons": [{
                    text: ' Excel',
                    extend: "excel",
                    className: 'btn btn-primary pull-right icon fa fa-download',
                    filename: $app.MenuName.trim(),
                    //action: function (e, dt, node, config) {
                    //    alert('Button activated');
                    //},
                    action: function (e, dt, node, config) {
                        // Do custom processing
                        // ...

                        // Call the default excelHtml5 action method to create the Excel file
                        var $this = this
                        var Te = e;
                        var Tdt = dt;
                        var Tnode = node;
                        var Tconfig = config;
                        $(".overlay").show();
                        setTimeout(function () {
                            $.fn.dataTable.ext.buttons.excelHtml5.action.call($this, Te, Tdt, Tnode, Tconfig);
                        }, 10);
                    }

                }],
                //"scrollX": true,
                //"scrollY": "200px",
                //"scrollCollapse": true,

                //"paging": false,
                //"fixedHeader": {
                //    header: true,
                //    footer:true
                //},
                //ajax: function (data, callback, settings) {
                //    $.ajax({
                //        type: 'POST',                   
                //        data: $masterGrid.gridData,
                //        dataType: "json",
                //        success: function (jsonResult) {
                //            $app.CheckSessionExpired(jsonResult);

                //            switch (jsonResult.Status) {
                //                case true:
                //                    var out = jsonResult.result;
                //                    setTimeout(function () {
                //                        callback({
                //                            draw: data.draw,
                //                            data: out,
                //                            recordsTotal: out.length,
                //                            recordsFiltered: out.length
                //                        });

                //                    }, 50);
                //                    break;
                //                case false:
                //                    $app.showAlert(jsonResult.Message, 4);

                //            }

                //        },
                //        error: function (msg) {
                //        }
                //    });
                //},
                fnInitComplete: function (oSettings, json) {
                    var col = 0;
                    $('#tblMasterGird' + $masterGrid.tbl + ' tfoot th').each(function () {
                        var title = $(this).text();
                        if (title != "Action") {
                            if (title == "Select All") {
                                $(this).html('<input type="checkbox" class="CheckAll" style="width: 100%;font-size: x-small"/>');
                            }
                            else if (title.indexOf("Date") > -1) {
                                $(this).html('<input type="text" class="From Date daterangepicker_Single" style="width: 40%!Important;font-size: x-small!Important;" /><input type="text" class="To Date daterangepicker_Single" style="width: 40%!Important;font-size: x-small!Important;" /><button class="btnSearch ' + col + '"><i class="icon fa fa-filter" aria-hidden="true"></i></button>');
                            } else {
                                $(this).html('<input type="text" style="width: 100%;font-size: x-small" placeholder="Search ' + title + '" />');
                            }
                        } else {
                            $(this).html('');
                        }

                        col++;
                    });



                    // DataTable
                    var table = $('#tblMasterGird' + $masterGrid.tbl).DataTable();
                    // Apply the search
                    table.columns().every(function () {
                        var that = this;
                        var Col = $(this.footer()).find('input').attr('class');
                        if (typeof Col == "undefined") {
                            Col = "";
                        }
                        if (Col.indexOf("Date") < 0 && Col.indexOf("CheckAll") < 0) {
                            $('input', this.footer()).on('keyup change', function () {

                                if (that.search() !== this.value) {
                                    that
                                        .search(this.value, true, false)
                                        .draw();
                                }
                            });
                        }
                    });

                    //If you want to have the search boxes on top without replacing the columns titles, you can use:
                    var r = $('#tblMasterGird' + $masterGrid.tbl + ' tfoot tr');
                    r.find('th').each(function () {
                        $(this).css('padding', 8);
                    });
                    $('#tblMasterGird' + $masterGrid.tbl + ' thead').append(r);
                    $('#search_0').css('text-align', 'center');
                    $('.actionColumn').removeClass('sorting');

                    //$('#tblMasterGird').parent().css("overflow-x", "auto!Important");
                    //$('#tblMasterGird').parent().css("overflow-y", "auto!Important");
                    //$('#tblMasterGird').parent().css("height","400px");
                    //var table1 = $('#tblMasterGird').DataTable({
                    //    fixedHeader: {
                    //        header: true,
                    //        footer: true
                    //    }
                    //});
                    //new $.fn.dataTable.FixedHeader(table, {
                    //    "offsetTop": 140
                    //});

                    $(".btnSearch").on('click', function (event) {

                        var table = $('#tblMasterGird' + $masterGrid.tbl).DataTable();
                        if ($(this).find('i').hasClass("fa-close")) {
                            $(this).html($(this).html().replace('close', 'filter'));
                            $(this).parent().find('.From').val('');
                            $(this).parent().find('.To').val('');
                            $.fn.dataTable.ext.search.pop();
                            table.draw();
                        }
                        else {
                            var StDt = $(this).parent().find('.From').val();
                            var EndDt = $(this).parent().find('.To').val();
                            var colindex = $(this).attr('class').replace('btnSearch', '').trim();
                            if (StDt != "" && EndDt != "") {
                                $.fn.dataTable.ext.search.push(function (settings, data, dataIndex) {
                                    var startDate = Date.parse(StDt, 10);
                                    var endDate = Date.parse(EndDt, 10);
                                    var columnDate = Date.parse(data[colindex]) || 0; // use data for the age column
                                    if ((isNaN(startDate) && isNaN(endDate)) ||
                                        (isNaN(startDate) && columnDate <= endDate) ||
                                        (startDate <= columnDate && isNaN(endDate)) ||
                                        (startDate <= columnDate && columnDate <= endDate)) {
                                        return true;
                                    }
                                    return false;
                                });
                                table.draw();
                                $.fn.dataTable.ext.search.pop();
                                $(this).html($(this).html().replace('filter', 'close'));
                            } else {
                                $.fn.dataTable.ext.search.pop();
                                table.draw();
                                $app.showAlert('Should Not be empty From and To Search', 'danger');
                            }
                        }

                    });
                    //Align Grid
                    //$('#tblMasterGird' + $masterGrid.tbl + 'th').css("width","0.1%");​
                    $('#tblMasterGird' + $masterGrid.tbl + ' th').css("width", "0.1%");


                    if ($masterGrid.tbl == "BInbox") {
                        $('#tblMasterGirdBInbox').DataTable().page.len(-1).draw();
                        $('#tblMasterGirdBInbox_length').hide();
                    }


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

                    $('.GLCode').on('paste', function (e) {

                        var $this = $(this);
                        setTimeout(function (e) {

                            var regex = new RegExp("^[a-zA-Z0-9 +-]+$");
                            if (!regex.test($this.val())) {
                                $app.showAlert("Invalid Character paste", 4)
                                $this.val('');
                            }
                        }, 5);
                    });

                    $('.buttons-excel').click(function () {
                        $(".overlay").show();
                    });

                },
                dom: "Bfrtip",
                "bDestroy": true,
                scroller: {
                    loadingIndicator: true
                },



            });
        }
        else {

            var dtClientList = $('#tblMasterGird' + $masterGrid.tbl).DataTable({
                "autoWidth": false,
                "bJQueryUI": true,
                'bLengthChange': true,
                'pagingType': "full_numbers",
                'bFilter': true,
                'bPaginate': true,
                'sPaginationType': 'full',
                'sDom': 'lBfrtip',
                'bAutoWidth': false,
                columns: columnsValue,
                "aoColumnDefs": columnDef,
                "aLengthMenu": [[10, 25, 50, 100, -1], [10, 25, 50, 100, "All"]],
                "iDisplayLength": 10,
                "aaData": $masterGrid.gridData,
                "processing": true,
                "buttons": [{
                    text: ' Excel',
                    extend: "excel",
                    className: 'btn btn-primary pull-right icon fa fa-download',
                    filename: $app.MenuName.trim(),
                    //action: function (e, dt, node, config) {
                    //    alert('Button activated');
                    //},
                    action: function (e, dt, node, config) {
                        // Do custom processing
                        // ...

                        // Call the default excelHtml5 action method to create the Excel file
                        var $this = this
                        var Te = e;
                        var Tdt = dt;
                        var Tnode = node;
                        var Tconfig = config;
                        $(".overlay").show();
                        setTimeout(function () {
                            $.fn.dataTable.ext.buttons.excelHtml5.action.call($this, Te, Tdt, Tnode, Tconfig);
                        }, 10);
                    }

                }],
                //"scrollX": true,
                //"scrollY": "200px",
                //"scrollCollapse": true,

                //"paging": false,
                //"fixedHeader": {
                //    header: true,
                //    footer:true
                //},
                //ajax: function (data, callback, settings) {
                //    $.ajax({
                //        type: 'POST',                   
                //        data: $masterGrid.gridData,
                //        dataType: "json",
                //        success: function (jsonResult) {
                //            $app.CheckSessionExpired(jsonResult);

                //            switch (jsonResult.Status) {
                //                case true:
                //                    var out = jsonResult.result;
                //                    setTimeout(function () {
                //                        callback({
                //                            draw: data.draw,
                //                            data: out,
                //                            recordsTotal: out.length,
                //                            recordsFiltered: out.length
                //                        });

                //                    }, 50);
                //                    break;
                //                case false:
                //                    $app.showAlert(jsonResult.Message, 4);

                //            }

                //        },
                //        error: function (msg) {
                //        }
                //    });
                //},
                fnInitComplete: function (oSettings, json) {
                    var col = 0;
                    $('#tblMasterGird' + $masterGrid.tbl + ' tfoot th').each(function () {
                        var title = $(this).text();
                        if (title != "Action") {
                            if (title == "Select All") {
                                $(this).html('<input type="checkbox" class="CheckAll" style="width: 100%;font-size: x-small"/>');
                            }
                            else if (title.indexOf("Date") > -1) {
                                $(this).html('<input type="text" class="From Date daterangepicker_Single" style="width: 40%!Important;font-size: x-small!Important;" /><input type="text" class="To Date daterangepicker_Single" style="width: 40%!Important;font-size: x-small!Important;" /><button class="btnSearch ' + col + '"><i class="icon fa fa-filter" aria-hidden="true"></i></button>');
                            } else {
                                $(this).html('<input type="text" style="width: 100%;font-size: x-small" placeholder="Search ' + title + '" />');
                            }
                        } else {
                            $(this).html('');
                        }

                        col++;
                    });



                    // DataTable
                    var table = $('#tblMasterGird' + $masterGrid.tbl).DataTable();
                    // Apply the search
                    table.columns().every(function () {
                        var that = this;
                        var Col = $(this.footer()).find('input').attr('class');
                        if (typeof Col == "undefined") {
                            Col = "";
                        }
                        if (Col.indexOf("Date") < 0 && Col.indexOf("CheckAll") < 0) {
                            $('input', this.footer()).on('keyup change', function () {

                                if (that.search() !== this.value) {
                                    that
                                        .search(this.value, true, false)
                                        .draw();
                                }
                            });
                        }
                    });

                    //If you want to have the search boxes on top without replacing the columns titles, you can use:
                    var r = $('#tblMasterGird' + $masterGrid.tbl + ' tfoot tr');
                    r.find('th').each(function () {
                        $(this).css('padding', 8);
                    });
                    $('#tblMasterGird' + $masterGrid.tbl + ' thead').append(r);
                    $('#search_0').css('text-align', 'center');
                    $('.actionColumn').removeClass('sorting');

                    //$('#tblMasterGird').parent().css("overflow-x", "auto!Important");
                    //$('#tblMasterGird').parent().css("overflow-y", "auto!Important");
                    //$('#tblMasterGird').parent().css("height","400px");
                    //var table1 = $('#tblMasterGird').DataTable({
                    //    fixedHeader: {
                    //        header: true,
                    //        footer: true
                    //    }
                    //});
                    //new $.fn.dataTable.FixedHeader(table, {
                    //    "offsetTop": 140
                    //});

                    $(".btnSearch").on('click', function (event) {

                        var table = $('#tblMasterGird' + $masterGrid.tbl).DataTable();
                        if ($(this).find('i').hasClass("fa-close")) {
                            $(this).html($(this).html().replace('close', 'filter'));
                            $(this).parent().find('.From').val('');
                            $(this).parent().find('.To').val('');
                            $.fn.dataTable.ext.search.pop();
                            table.draw();
                        }
                        else {
                            var StDt = $(this).parent().find('.From').val();
                            var EndDt = $(this).parent().find('.To').val();
                            var colindex = $(this).attr('class').replace('btnSearch', '').trim();
                            if (StDt != "" && EndDt != "") {
                                $.fn.dataTable.ext.search.push(function (settings, data, dataIndex) {
                                    var startDate = Date.parse(StDt, 10);
                                    var endDate = Date.parse(EndDt, 10);
                                    var columnDate = Date.parse(data[colindex]) || 0; // use data for the age column
                                    if ((isNaN(startDate) && isNaN(endDate)) ||
                                        (isNaN(startDate) && columnDate <= endDate) ||
                                        (startDate <= columnDate && isNaN(endDate)) ||
                                        (startDate <= columnDate && columnDate <= endDate)) {
                                        return true;
                                    }
                                    return false;
                                });
                                table.draw();
                                $.fn.dataTable.ext.search.pop();
                                $(this).html($(this).html().replace('filter', 'close'));
                            } else {
                                $.fn.dataTable.ext.search.pop();
                                table.draw();
                                $app.showAlert('Should Not be empty From and To Search', 'danger');
                            }
                        }

                    });
                    //Align Grid
                    //$('#tblMasterGird' + $masterGrid.tbl + 'th').css("width","0.1%");​
                    $('#tblMasterGird' + $masterGrid.tbl + ' th').css("width", "0.1%");


                    if ($masterGrid.tbl == "BInbox") {
                        $('#tblMasterGirdBInbox').DataTable().page.len(-1).draw();
                        $('#tblMasterGirdBInbox_length').hide();
                    }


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

                    $('.GLCode').on('paste', function (e) {

                        var $this = $(this);
                        setTimeout(function (e) {

                            var regex = new RegExp("^[a-zA-Z0-9 +-]+$");
                            if (!regex.test($this.val())) {
                                $app.showAlert("Invalid Character paste", 4)
                                $this.val('');
                            }
                        }, 5);
                    });

                    $('.buttons-excel').click(function () {
                        $(".overlay").show();
                    });

                },
                dom: "Bfrtip",
                "bDestroy": true,
                scroller: {
                    loadingIndicator: true
                },



            });
        }

    },
    AddInitialize: function () {
        // $('#Progress').modal('toggle');  //Show Progress
        $.ajax({
            type: 'GET',
            url: window.location.origin + '/Master/PopupLoad',
            data: { "cshtmlPage": $app.fileName.replace("#P_", "") },
            async: false,
            success: function (data) {
                $app.CheckSessionExpired(data);
                $('#dvpopuprender').html('');
                $('#dvpopuprender').html(data);
                $('#lblPopupmenuTitle').text("Add / Edit " + $app.fileName.replace("#P_", ""));
                $('#AddMasterData').modal('toggle');
            },
            error: function (xhr, ajaxOptions, thrownError) {
                //      $('#Progress').modal('toggle');  //Hide Progress
            },
            complete: function () {
                var formData = document.forms["frmMasterPopup"];
                $('#frmMasterPopup *').filter(':input').each(function () {

                    if (this.id == '') {
                        return false;
                    }
                    else {
                        if (this.id.indexOf("_sltIsActive") >= 0) {
                            formData.elements[this.id].value = "1";
                            $("#" + this.id).parent("div").parent("div").addClass("nodisp");
                        }
                        else if (this.id.indexOf("_slt") >= 0)
                            formData.elements[this.id].value = "0";
                        else if (this.id.indexOf("_Mulslt") >= 0) {
                            $("#" + this.id).val('');
                            $("#" + this.id).multiSelect('refresh');
                        }
                        else
                            formData.elements[this.id].value = "";
                    }

                });


                //EditDisable
                $('#frmMasterPopup *').filter(':input').each(function () {

                    if (this.id != '') {
                        if ($('#' + this.id).hasClass('EditDisable')) {
                            $('#' + this.id).prop("disabled", false);
                        }
                    }
                });
                $masterGrid.gridColValue = 0; //New Record
                $('.box-footer').removeClass('nodisp');
                //   $('#Progress').modal('toggle');  //Hide Progress
            }
        });


        //var formData = document.forms["frmMasterPopup"];
        //formData.elements["txtCode"].value = "";
        //formData.elements["txtName"].value = "";
        //formData.elements["sltsubGroup"].value = 0;
        //formData.elements["sltIsActive"].value = 1;
        //$site.canSave = true;
        //$('#AddMaster').modal('toggle');
    },
    save: function () {


        try {
            var err = 0;
            $("#frmMasterPopup").find(".Reqrd").each(function () {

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
            });

            if (err == 1) {
                return false;
            }



            var Tittle = $("#lblPopupmenuTitle").html();

            if (Tittle.indexOf('ChangePassword') > -1) {


                var password = $("#changepassword_txtNewPassword").val();
                var confirm_password = $("#changepassword_txtConfirmPassword").val();
                if (password != confirm_password) {
                    $app.showAlert("Passwords Don't Match", 4);
                    $("#changepassword_txtConfirmPassword").val('');
                    return false;
                }

                if (password.length < 5) {
                    $("#changepassword_txtConfirmPassword").val('');
                    $app.showAlert("Passwords should be more than 5 character", 4);
                    return false;

                }
            }

            var jsonData = {};
            var data = [];
            jsonData[$masterGrid.gridColKey] = $masterGrid.gridColValue; //Assign KEy Column value New or Exist record
            $('#frmMasterPopup *').filter(':input').each(function () {

                if (this.id != '') {
                    if (this.id.indexOf($app.fileName.replace("#P_", "").toLowerCase() + "_sltInt") >= 0) {
                        jsonData[this.id.replace($app.fileName.replace("#P_", "").toLowerCase() + "_sltInt", "")] = $('#' + this.id).val();
                    }
                    else if (this.id.indexOf($app.fileName.replace("#P_", "").toLowerCase() + "_slt") >= 0) {
                        if (this.id.indexOf("IsActive") >= 0) {
                            jsonData["IsActive"] = $('#' + this.id).val() == "1" ? true : false;
                        } else {
                            jsonData["str" + this.id.replace($app.fileName.replace("#P_", "").toLowerCase() + "_slt", "")] = $('#' + this.id).val();
                        }
                    }
                    else if (this.id.indexOf($app.fileName.replace("#P_", "").toLowerCase() + "_Mulslt") >= 0) {
                        jsonData["str" + this.id.replace($app.fileName.replace("#P_", "").toLowerCase() + "_Mulslt", "")] = $('#' + this.id).val();
                    }
                    else if (this.id.indexOf($app.fileName.replace("#P_", "").toLowerCase() + "_txtInt") >= 0) {
                        jsonData[this.id.replace($app.fileName.replace("#P_", "").toLowerCase() + "_txtInt", "")] = $('#' + this.id).val();
                    }
                    else if (this.id.indexOf($app.fileName.replace("#P_", "").toLowerCase() + "_txt") >= 0) {
                        jsonData["str" + this.id.replace($app.fileName.replace("#P_", "").toLowerCase() + "_txt", "")] = $('#' + this.id).val();
                    }
                }
            });
            $.ajax({
                url: window.location.origin + "/Attendance/Save" + $app.fileName.replace("#P_", "").replace("-", "_"),
                data: JSON.stringify({ dataValue: jsonData }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    var Tittle = $("#lblPopupmenuTitle").html();

                    if (Tittle.indexOf('ChangePassword') > -1) {

                        if (jsonResult.success) {

                            $app.showAlert("Password changed Successfully", 2);
                            setTimeout(function () {
                                $('#logout').click();
                            }, 300);


                        }
                        else {
                            $app.showAlert("The old password you have entered is incorrect", 4);
                        }
                    }
                    else {
                        switch (jsonResult.result) {
                            case true:

                                $app.showAlert("Record Saved Successfully", 2);
                                $('#AddMasterData').modal('toggle');
                                $('#btn' + $app.fileName.replace("#P_", "")).click();
                                break;
                            case false:


                                if (jsonResult.result)
                                    $app.showAlert("Error in Saving", 4);
                                else
                                    $app.showAlert(jsonResult.result, 4);
                                break;
                        }
                    }
                },
                error: function (msg) {
                },
                complete: function () {
                    //$app.hideProgressModel();
                }

            });
        } catch (e) {


        }
    },
    EditMasterData: function (context) {
        try {

            $masterGrid.AddInitialize();

            for (var key in context) {
                if ($masterGrid.gridColKey == key) {
                    $masterGrid.gridColValue = context[key];
                }
            }
            $('#frmMasterPopup *').filter(':input').each(function () {

                if (this.id != '') {
                    if (this.id.indexOf($app.fileName.replace("#P_", "").toLowerCase() + "_sltInt") >= 0) {
                        for (var key in context) {
                            if (this.id.replace($app.fileName.replace("#P_", "").toLowerCase() + "_sltInt", "") == key.replace(" ", "")) {
                                $("#" + this.id + " option:contains(" + context[key] + ")").attr('selected', 'selected');
                                break;
                            }
                        }
                    }
                    else if (this.id.indexOf($app.fileName.replace("#P_", "").toLowerCase() + "_slt") >= 0) {
                        if (this.id.indexOf("IsActive") >= 0) {
                            $('#' + this.id).val(context.IsActive == true ? "1" : "0");
                            $("#" + this.id).parent("div").parent("div").removeClass("nodisp");
                        } else {
                            for (var key in context) {
                                if (this.id.replace($app.fileName.replace("#P_", "").toLowerCase() + "_slt", "") == key.replace(" ", "")) {

                                    $("#" + this.id + " option:contains(" + context[key] + ")").attr('selected', 'selected');
                                    if ($("#" + this.id).hasClass('S2Opt')) {
                                        $("#" + this.id).select2();
                                        $("#" + this.id).change();
                                    }
                                    //console.log(context[key]);
                                    break;
                                }
                            }
                        }
                    }
                    else if (this.id.indexOf($app.fileName.replace("#P_", "").toLowerCase() + "_Mulslt") >= 0) {
                        for (var key in context) {
                            if (this.id.replace($app.fileName.replace("#P_", "").toLowerCase() + "_Mulslt", "") == key.replace(" ", "")) {
                                $("#" + this.id).multiSelect('destroy');
                                $common.loadMultiSelect({ id: this.id });
                                $("#" + this.id).val(JSON.parse(context[key]));
                                $("#" + this.id).multiSelect("refresh");
                                break;
                            }
                        }
                    }
                    else if (this.id.indexOf($app.fileName.replace("#P_", "").toLowerCase() + "_txtInt") >= 0) {
                        for (var key in context) {
                            if (this.id.replace($app.fileName.replace("#P_", "").toLowerCase() + "_txtInt", "") == key.replace(" ", "")) {
                                $("#" + this.id).val(context[key]);
                                break;
                            }
                        }
                    }
                    else if (this.id.indexOf($app.fileName.replace("#P_", "").toLowerCase() + "_txt") >= 0) {
                        for (var key in context) {
                            if (this.id.replace($app.fileName.replace("#P_", "").toLowerCase() + "_txt", "") == key.replace(" ", "")) {
                                $("#" + this.id).val(context[key]);
                                break;
                            }
                        }
                    }

                    //Load Another Dropdownlist
                    if (this.id == 'empleaveopening_txtEmpid') {
                        $('#empleaveopening_txtEmpid').change();
                    }
                }
            });

            //EditDisable
            $('#frmMasterPopup *').filter(':input').each(function () {

                if (this.id != '') {
                    if ($('#' + this.id).hasClass('EditDisable')) {
                        $('#' + this.id).prop("disabled", true);
                    }
                }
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
            $('.timepicker').timepicker({
                showInputs: false,
                timePickerIncrement: 05,
                showMeridian: false,
            });
        } catch (e) {
            console.log(e.message);

        }
    },
    EditFlowData: function (context) {
        try {


            var appcode = '';
            if (context.AppCode == 'commonapp') {
                appcode = context.AppCode
                context.AppCode = context.APP_CODE;
            }

            for (var key in context) {
                if ($masterGrid.gridColKey == key) {
                    $masterGrid.gridColValue = context[key];
                }
            }


            $.ajax({
                url: window.location.origin + "/Workflow/GetFlowChart",
                data: JSON.stringify({ pid: context.PID, AppID: context.AppCode }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.Status) {
                        case true:
                            $('#dvFlowData').html('');
                            var results = JSON.parse(jsonResult.result[0]);
                            var tbl = '<ul class="progress-indicator stepped stacked">'
                            var td = ''
                            $.each(results, function (index, data) {
                                var Row = td + '<li class="' + data.Result.toLowerCase() + '"><a href="#"><span class="bubble"></span><span class="stacked-text">' +
                                      '<span class="fa  fa-send (alias) ' + data.Result.toLowerCase() + '"> <b>' + data.Result + '</b></span> ' +
                                    ' <span class="fa fa-tasks"> ' + data.TaskName + '</span> ' +
                                ' <span class="fa fa-user"> ' + data.Applicant + ' - ' + data.ResponsibleName + '</span> <br />' +
                                    '<span class="fa fa-comments"> ' + data.Comment + '</span> <br /> ' +
                                     '<span class="fa fa-calendar"> ' + data.ApprovedDate + '</span></a></li>';
                                td = Row;
                            });
                            $('#dvFlowData').html(tbl + td + '</ul>');
                            $('#lblFlowDataTitle').text("PID - " + context.PID);
                            $('#FlowData').modal('toggle');
                            break;
                        case false:
                            $app.showAlert("Error in Flow", 4);
                            break;
                    }

                },
                error: function (jqXHR, textStatus, errorThrown) {

                    console.log(errorThrown);
                },
                complete: function () {

                    // context.AppCode = appcode;
                    $(".overlay").hide();

                }
            });


        } catch (e) {
            console.log(e.message);

        }
    },
    EditFlowData_Reg: function (PID, AppCode) {
        try {


            $.ajax({
                url: window.location.origin + "/Workflow/GetFlowChart",
                data: JSON.stringify({ pid: PID, AppID: AppCode }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.Status) {
                        case true:
                            $('#dvFlowData').html('');
                            var results = JSON.parse(jsonResult.result[0]);
                            var tbl = '<ul class="progress-indicator stepped stacked">'
                            var td = ''
                            $.each(results, function (index, data) {
                                var Row = td + '<li class="' + data.Result.toLowerCase() + '"><a href="#"><span class="bubble"></span><span class="stacked-text">' +
                                      '<span class="fa  fa-send (alias) ' + data.Result.toLowerCase() + '"> <b>' + data.Result + '</b></span> ' +
                                    ' <span class="fa fa-tasks"> ' + data.TaskName + '</span> ' +
                                ' <span class="fa fa-user"> ' + data.Applicant + ' - ' + data.ResponsibleName + '</span> <br />' +
                                    '<span class="fa fa-comments"> ' + data.Comment + '</span> <br /> ' +
                                     '<span class="fa fa-calendar"> ' + data.ApprovedDate + '</span></a></li>';
                                td = Row;
                            });
                            $('#dvFlowData').html(tbl + td + '</ul>');
                            $('#lblFlowDataTitle').text("PID - " + PID);
                            $('#FlowData').modal('toggle');
                            break;
                        case false:
                            $app.showAlert("Error in Flow", 4);
                            break;
                    }

                },
                error: function (jqXHR, textStatus, errorThrown) {

                    console.log(errorThrown);
                },
                complete: function () {

                    //context.AppCode = appcode;
                    $(".overlay").hide();

                }
            });


        } catch (e) {
            console.log(e.message);

        }
    },
    EditMasterData_WF: function (context) {
        $(".overlay").show();
        $app.WFSingle = "Yes";

        $app.WFPanel = $app.fileName;
        $masterGrid.SPID = context.PID;
        $app.AppId = context.AppCode;
        $app.WFAppId = context.AppCode;
        $app.WFApp_Name = context.APP_NAME;
        $app.WFTask_Name = context.TaskName
        var fileName = $app.fileName.replace("#P_", "").toLowerCase();
        $app.PreTabName = $app.fileName.replace("#P_", "").toLowerCase();
        $app.WFISJsonColumn = context.ISJsonColumn;


        var WFMenu = {};
        var timing = 50;
        if ($app.AppId == "34" || $app.AppId == "16" || $app.WFApp_Name == "eSwipe Request") {
            WFMenu['id'] = "ESwipeRequest";

            // $('#ESwipeRequest').click();
        } else if ($app.AppId == "8") {
            WFMenu['id'] = "LeaveRequest";
            //  $('#LeaveRequest').click();
        }
        else if ($app.AppId == "17") {
            WFMenu['id'] = "OTRequest";
            //   $('#OTRequest').click();
        }
        else if ($app.AppId == "39" || $app.WFApp_Name == "Payment Request") {
            WFMenu['id'] = "ePaymentReqForm";
            //   $('#ePaymentReqForm').click();
            timing = 500;
        }
        else if ($app.AppId == "32") {
            WFMenu['id'] = "ShiftChangeMaster";
            //  $('#ShiftChangeMaster').click();
        }
        else if ($app.AppId == "28" || $app.WFApp_Name == "Purchase Request" || $app.AppId == "1413" || $app.AppId == "2648") {
            WFMenu['id'] = "ePRApplyForm";
            // $('#ePRApplyForm').click();
            timing = 500;
        }
        else if ($app.AppId == "4240" || $app.WFApp_Name == "Kaizen Reward") {
            WFMenu['id'] = "KaizenReqform";
            timing = 500;
        }
        else if ($app.AppId == "4238" || $app.WFApp_Name == "VMF") {
            WFMenu['id'] = "VMFReqForm";
            timing = 500;
        }
        else if ($app.AppId == "4190" || $app.WFApp_Name == "Purchase Order") {
            WFMenu['id'] = "ePOReqForm";
            timing = 500;
        }
        else if ($app.AppId == "40" || $app.WFApp_Name == "Vehicle Request") {
            WFMenu['id'] = "VehicleReqForm";
            //  $('#VehicleReqForm').click();
            timing = 500;
        }
        else if ($app.AppId == "4242" || $app.WFApp_Name == "Food Request") {
            WFMenu['id'] = "CanteenFoodRequest";
            timing = 500;
        }
        else if ($app.AppId == "5258" || $app.WFApp_Name == "Material Expense Issue") {
            WFMenu['id'] = "ExpenseIssue";
            timing = 500;
        }
        else if ($app.AppId == "5259" || $app.WFApp_Name == "Material Expense Return") {
            WFMenu['id'] = "ExpenseReturn";
            timing = 500;
        }
        else if ($app.AppId == "5262" || $app.WFApp_Name == "IT SERVICE - SUPER NOTES") {
            WFMenu['id'] = "SuperNotesReq";
            timing = 500;
        }
        else if ($app.AppId == "5265" || $app.WFApp_Name == "IT SERVICE - INTERNET ACCESS") {
            WFMenu['id'] = "InternetAccessReq";
            timing = 500;
        }
        else if ($app.WFApp_Name == "Resignation") {
            WFMenu['id'] = "ResignationFormReqForm";

            timing = 500;
        }
        else if ($app.WFApp_Name == "ExitInterview") {
            WFMenu['id'] = "ExitInterviewFormReqForm";

            timing = 500;
        }
        else if ($app.WFApp_Name == "ResignationHandOver") {
            WFMenu['id'] = "ResignationHandOverReqForm";

            var list = [];
            list.push(context.PID);
            $masterGrid.GetApproverDetails(list);
            timing = 500;
        }
        else if ($app.AppId == "5244" || $app.WFApp_Name == "IT SERVICE - AD ACCOUNT") {
            WFMenu['id'] = "ADReqForm";
            timing = 500;
        }
        else if ($app.AppId == "5282" || $app.WFApp_Name == "IT SERVICE - SIM REQUEST") {
            WFMenu['id'] = "SimReqForm";
            timing = 500;
        }
        else if ($app.AppId == "5277" || $app.WFApp_Name == "TNS PAYMENT - FIH") {
            WFMenu['id'] = "efihpayform";
            timing = 500;
        }
        else if ($app.AppId == "5269" || $app.WFApp_Name == "Material Price Info") {
            WFMenu['id'] = "MMPriceInfo";
            timing = 500;
        }
        else if ($app.AppId == "5312" || $app.WFApp_Name == "PM SERVICE - INTERNAL SALES") {
            WFMenu['id'] = "InternalSalesForm";
            timing = 500;
        }
        else if ($app.AppId == "5303" || $app.WFApp_Name == "QMS - EDCS") {
            WFMenu['id'] = "EDCSForm";
            timing = 500;
        }
        else if ($app.AppId == "6740" || $app.WFApp_Name == "SCM SERVICE - P2P TRANSFER") {
            WFMenu['id'] = "P2PForm";
            timing = 500;
        }
        else if ($app.AppId == "41" || $app.WFApp_Name == "AOD") {
            WFMenu['id'] = "AODForm";
            timing = 500;
        }
        else if ($app.AppId == "5571" || $app.WFApp_Name == "Manpower Request") {
            WFMenu['id'] = "ManpowerReqForm";
            timing = 500;
        }
        else {
            WFMenu['id'] = context.FormID;
        }
        $app.CommonWF = context.FormID;

        if ($app.CommonWF == "commonapp") {

            WFMenu['id'] = $app.CommonWF;

            var list = [];
            list.push(context.PID);

            timing = 500;
        }

        var list = [];
        list.push(context.PID);
        //$masterGrid.GetApproverDetails(list); //M.manikandan

        $app.CallControler(WFMenu);

        //setTimeout(function () {
        //    console.log(fileName);
        //    if (fileName == "inbox" || fileName == "binbox") {
        //        $('.ApproverUC').show();
        //        $('#btnBack').hide();
        //        $('#btnInboxBack').show();
        //    }
        //    else {
        //        $('.ApproverUC').hide();
        //        $('#btnBack').show();
        //        $('#btnInboxBack').hide();
        //    }
        //    if ($app.AppId == "32") {
        //        $('#P_ShiftChangeMaster .Reqrd').each(function () { $(this).removeClass('Reqrd'); });
        //    }
        //    
        //    $(".overlay").show();
        //    $('#RequestPage').hide();
        //    $('#RequestPage').remove();
        //    $('.BulkProcess').hide();
        //    $('.ReqSingle').click();

        //    $('#ApprovePage').show();
        //    $('.EmpInfo').hide();
        //    $masterGrid.WFGetHistory();
        //}, timing);

        $('.main-sidebar').hide();
        $('.content-wrapper').addClass('SideBarDisp');
        $('.SideBarDisp').removeClass('content-wrapper');





    },
    WFGetHistory: function () {
        //$(".overlay").show();
        var fileName = $app.fileName.replace("#P_", "").toLowerCase();
        var id = "GetUserHistoryList";

        if ($app.AppId == "ePR" || $app.AppId == "eVehicle" || $app.AppId == "eFood" || $app.AppId == "eKZ" || $app.AppId == "ePO"
            || $app.AppId == "VMF" || $app.AppId == "eEIssue" || $app.AppId == "eEReturn" || $app.AppId == "MMPI"
            || $app.AppId == "eITSN" || $app.AppId == "eITAD" || $app.AppId == "eITSIM" || $app.AppId == "eTNSPAY"
            || $app.AppId == "Resignation" || $app.AppId == "ExitInterview" || $app.AppId == "ResignationHandOver" || $app.AppId == "ManpowerReqForm"
            || $app.AppId == "AOD" || $app.AppId == "InternalSales" || $app.AppId == "EDCS" || $app.AppId == "ePay" || typeof $app.AppId === "undefined" || $app.AppId == "PurchaseInfo" 
            ) {
            $app.AppId = $app.WFAppId;
        }

        $.ajax({
            url: window.location.origin + "/Workflow/" + id,
            data: JSON.stringify({ pid: $masterGrid.SPID, userId: 1, approveFlag: 1, AppID: $app.AppId, FromDate: $('#txt' + fileName + 'fromdate').val(), ToDate: $('#txt' + fileName + 'todate').val(), FilterColumn: "W.APP_CODE" }),
            dataType: "json",
            contentType: "application/json",
            type: "POST",
            success: function (jsonResult) {
                $('.HeaderData').hide();
                $app.CheckSessionExpired(jsonResult);               
                switch (jsonResult.Status) {

                    case true:
                        var gridObject = [];
                        var gridObjectData = [];
                        var results = JSON.parse(jsonResult.result[0]);  //JSON.parse(jsonResult.result);
                        var results_Data = JSON.parse(jsonResult.result[1]);


                        if (results.length > 0) {
                            var columnsIn = results[0];
                            for (var key in columnsIn) {
                                gridObject.push({
                                    'GridColHeader': key,
                                    'GridcssClass': key == 'Action' ? 'actionColumn' : key == 'AttachFile' ? 'RegDownonly' : key == 'ApprovalStatus' ? 'nodisp' : key == 'ID' ? 'nodisp' : key == 'PID' ? 'selectColumn' : key == 'RowID' ? '' : ''
                                });
                            }
                            $masterGrid.gridObject = gridObject;
                            $masterGrid.gridData = results;
                            var modelContent = $masterGrid.createTable($masterGrid.gridObject, id);
                            $('#tbl' + id).html('');
                            $('#tbl' + id).html(modelContent);
                            $masterGrid.LoadMastergrid($masterGrid.gridObject);
                        }
                        else {
                            $('#tbl' + id).html('');
                            $('#tbl' + id).html('<i>No Records</i>');
                        }

                        if (results_Data.length > 0) {
                            var columnsIn = results_Data[0];
                            for (var key in columnsIn) {
                                gridObjectData.push({
                                    'GridColHeader': key,
                                    'GridcssClass': key.indexOf('_TB') > 0 && ($app.PreTabName == "inbox" || $app.PreTabName == "binbox") ? 'txtBoxColumn' : key == 'Action' ? 'actionColumn' : key == 'ApprovalStatus' ? 'nodisp' : key == 'AttachFile' ? 'RegDownonly' : (key == 'ID' || key == 'RowID') ? 'nodisp' : key == 'PID' ? 'selectColumn' : ''
                                });
                            }
                            $masterGrid.gridObject = gridObjectData;
                            $masterGrid.gridData = results_Data;
                            var modelContent = $masterGrid.createTable($masterGrid.gridObject, id + 'Data');
                            $('#tbl' + id + 'Data').html('');
                            $('#tbl' + id + 'Data').html(modelContent);
                            $masterGrid.LoadMastergrid($masterGrid.gridObject);
                        }
                        else {
                            $('#tbl' + id + 'Data').html('');
                            $('#tbl' + id + 'Data').html('<i>No Records</i>');
                        }

                        //Fill Header details
                        if ($app.WFApp_Name == "HR - Internal Transfer") {
                            var results_Data1 = JSON.parse(jsonResult.result[2]);
                            $masterGrid.LoadHeaderData(results_Data1[0]);
                        }

                        if ($app.WFApp_Name == "Resignation") {

                            $masterGrid.ImportDoc("CD", "0", $masterGrid.SPID, $app.AppId, null, "AttachedDocument");
                            var RowsDateCheck = $("#tblMasterGirdGetUserHistoryListData").dataTable().fnGetNodes();

                            setTimeout(function () {
                                $masterGrid.getEmpInfo($(RowsDateCheck[0]).find("td:nth-child(6)").html(), "Emp_Info", "REGDetails");
                                $masterGrid.getEmpPhoto($(RowsDateCheck[0]).find("td:nth-child(6)").html(), "EmpPhoto");
                            }, 50);

                        }
                        if ($app.WFApp_Name == "ExitInterview") {

                            var RowsDateCheck = $("#tblMasterGirdGetUserHistoryList").dataTable().fnGetNodes();
                            $masterGrid.getEmpInfo($(RowsDateCheck[0]).find("td:nth-child(3)").html(), "Emp_Info", "REGDetails");
                            $masterGrid.getEmpInfo($(RowsDateCheck[0]).find("td:nth-child(3)").html(), "HR_EXIT_Interview_Details", "REGExitDetails");

                            setTimeout(function () {
                                $masterGrid.getEmpInfo($(RowsDateCheck[0]).find("td:nth-child(3)").html(), "Emp_Info", "REGDetails");
                                $masterGrid.getEmpPhoto($(RowsDateCheck[0]).find("td:nth-child(3)").html(), "EmpPhoto");
                            }, 50);

                        }
                        if ($app.WFApp_Name == "ResignationHandOver") {
                            var RowsDateCheck = $("#tblMasterGirdGetUserHistoryList").dataTable().fnGetNodes();

                            setTimeout(function () {
                                $masterGrid.getEmpInfo($(RowsDateCheck[0]).find("td:nth-child(3)").html(), "Emp_Info", "REGDetails");
                                $masterGrid.getEmpPhoto($(RowsDateCheck[0]).find("td:nth-child(3)").html(), "EmpPhoto");
                            }, 50);
                        }

                        if ($app.WFApp_Name == "PInfoCreate" || $app.WFApp_Name == "PInfoChange" || $app.WFApp_Name == "PInfoExtn") {

                            $masterGrid.ImportDoc("CD", "0", $masterGrid.SPID, $app.AppId, null, "AttachedDocument");
                            var RowsDateCheck = $("#tblMasterGirdGetUserHistoryListData").dataTable().fnGetNodes();

                            setTimeout(function () {
                                //  $masterGrid.getEmpInfo($(RowsDateCheck[0]).find("td:nth-child(6)").html(), "Emp_Info", "REGDetails");

                            }, 50);

                        }


                        if ($app.AppId == "39" || $app.AppId == "28" || $app.WFApp_Name == "Purchase Request" || $app.WFApp_Name == "Purchase Order" || $app.AppId == "1413" || $app.AppId == "2648"
                            || $app.WFApp_Name == "Vehicle Request" || $app.WFApp_Name == "VMF" || $app.WFApp_Name == "Food Request" || $app.WFApp_Name == "Payment Request"
                             || $app.WFApp_Name == "IT SERVICE - AD ACCOUNT" || $app.WFApp_Name == "TNS PAYMENT - FIH" || $app.WFApp_Name == "IT SERVICE - SIM REQUEST"
                             || $app.WFApp_Name == "Material Price Info" || $app.WFApp_Name == "EmpContactDetails" || $app.WFApp_Name == "PM SERVICE - INTERNAL SALES" ||
                            $app.WFApp_Name == "QMS - EDCS" || $app.WFApp_Name == "AOD" || $app.WFApp_Name == "Manpower Request") {
                            $masterGrid.ImportDoc("CD", "0", $masterGrid.SPID, $app.AppId, null, "AttachedDocument");

                            var results_Data1 = JSON.parse(jsonResult.result[2]);
                           $masterGrid.LoadHeaderData(results_Data1[0]);

                            if ($app.WFApp_Name != "Vehicle Request" || $app.WFApp_Name != "Food Request") {

                                $masterGrid.ImportDoc("CD", "0", $masterGrid.SPID, $app.AppId, null, "AttachedDocument");

                                if ($('#rbtnNon-BOM-Asset').prop('checked') && ($app.WFTask_Name == "Accounts Executive" || $app.WFTask_Name == "Accounts Head")) {

                                    var Assest_Data = JSON.parse(jsonResult.result[3]);
                                    if (Assest_Data.length > 0) {

                                        gridObjectData = [];
                                        var columnsIn = Assest_Data[0];
                                        for (var key in columnsIn) {
                                            gridObjectData.push({
                                                'GridColHeader': key,
                                                'GridcssClass': key.indexOf('_TB') > 0 && ($app.PreTabName == "inbox" || $app.PreTabName == "binbox") ? 'txtBoxColumn' : key == 'Action' ? 'actionColumn' : (key == 'ID' || key == 'RowID') ? 'nodisp' : key == 'PID' ? 'selectColumn' : ''
                                            });
                                        }
                                        $masterGrid.gridObject = gridObjectData;
                                        $masterGrid.gridData = Assest_Data;
                                        var modelContent = $masterGrid.createTable($masterGrid.gridObject, 'Assetitems');
                                        $('#Assetitems').html('');
                                        $('#Assetitems').html(modelContent);
                                        $masterGrid.LoadMastergrid($masterGrid.gridObject);
                                        var RowsDateCheck = $("#tblMasterGirdAssetitems").dataTable().fnGetNodes();
                                        for (i = 0; i < RowsDateCheck.length; i++) {
                                            $(RowsDateCheck[i]).find("td:nth-child(1)").addClass("RID" + $(RowsDateCheck[i]).find("td:nth-child(1)").html());
                                        }
                                    }
                                    else {
                                        $('#Assetitems').html('');
                                        $('#Assetitems').html('<i>No Records</i>');
                                        $('#AssetData').remove()
                                    }
                                } else {
                                    $('#AssetData').hide();
                                }
                            }

                            if ($app.WFApp_Name == "Manpower Request") {

                                if ($('#rbtnReplacement').prop('checked')) {

                                    var Replace_Data = JSON.parse(jsonResult.result[3]);
                                    if (Replace_Data.length > 0) {

                                        gridObjectData = [];
                                        var columnsIn = Replace_Data[0];
                                        for (var key in columnsIn) {
                                            gridObjectData.push({
                                                'GridColHeader': key,
                                                'GridcssClass': key.indexOf('_TB') > 0 && ($app.PreTabName == "inbox" || $app.PreTabName == "binbox") ? 'txtBoxColumn' : key == 'Action' ? 'actionColumn' : (key == 'ID' || key == 'RowID') ? 'nodisp' : key == 'PID' ? 'selectColumn' : ''
                                            });
                                        }
                                        $masterGrid.gridObject = gridObjectData;
                                        $masterGrid.gridData = Replace_Data;
                                        var modelContent = $masterGrid.createTable($masterGrid.gridObject, 'Assetitems');
                                        $('#tblGetReplacementData').html('');
                                        $('#tblGetReplacementData').html(modelContent);
                                        $masterGrid.LoadMastergrid($masterGrid.gridObject);
                                        var RowsDateCheck = $("#tblMasterGirdtblGetReplacementData").dataTable().fnGetNodes();
                                        for (i = 0; i < RowsDateCheck.length; i++) {
                                            $(RowsDateCheck[i]).find("td:nth-child(1)").addClass("RID" + $(RowsDateCheck[i]).find("td:nth-child(1)").html());
                                        }
                                    }
                                    else {
                                        $('#tblGetReplacementData').html('');
                                        $('#tblGetReplacementData').html('<i>No Records</i>');
                                        $('#tblGetReplacementData').remove()
                                    }
                                } else {
                                    $('#GetReplacementData').hide();
                                }
                            }

                            if ($app.WFApp_Name == "PM SERVICE - INTERNAL SALES") {
                                var KPData = JSON.parse(jsonResult.result[2]);
                                if (KPData.length > 0) {

                                    gridObjectData = [];
                                    var columnsIn = KPData[0];
                                    for (var key in columnsIn) {
                                        gridObjectData.push({
                                            'GridColHeader': key,
                                            'GridcssClass': key.indexOf('_TB') > 0 && ($app.PreTabName == "inbox" || $app.PreTabName == "binbox") ? 'txtBoxColumn' : key == 'Action' ? 'actionColumn' : (key == 'ID' || key == 'RowID') ? 'nodisp' : ''
                                        });
                                    }
                                    $masterGrid.gridObject = gridObjectData;
                                    $masterGrid.gridData = KPData;
                                    var modelContent = $masterGrid.createTable($masterGrid.gridObject, 'GetSalesPurhchaseData');
                                    $('#GetSalesPurhchaseData').html('');
                                    $('#GetSalesPurhchaseData').html(modelContent);
                                    $masterGrid.LoadMastergrid($masterGrid.gridObject);
                                }
                                else {
                                    $('#GetSalesPurhchaseData').html('');
                                    $('#GetSalesPurhchaseData').html('<i>No Records</i>');
                                    $('#GetSalesPurhchaseData').remove()
                                }
                            }

                        }

                        if ($app.WFApp_Name == "IT SERVICE - SUPER NOTES") {

                            var results_Data1 = JSON.parse(jsonResult.result[2]);
                            $masterGrid.LoadHeaderData(results_Data1[0]);

                            if ($('#rbtnUcNotice2_chkA').prop("checked") == true) {
                                $('#rbtnUcNotice2_chkA').click();
                            }
                            if ($('#rbtnUcNotice3_chkB').prop("checked") == true) {
                                $('#rbtnUcNotice3_chkB').click();
                            }
                            if ($('#rbtnUcNotice4_chkC').prop("checked") == true) {
                                $('#rbtnUcNotice4_chkC').click();
                            }
                            if ($app.WFTask_Name == "IT-Admin") {
                                $('.HeaderData *').filter(':input').each(function () {
                                    $('#' + this.id).prop("disabled", false);
                                });
                            }
                        }

                        if ($app.WFApp_Name == "IT SERVICE - INTERNET ACCESS") {

                            var results_Data1 = JSON.parse(jsonResult.result[2]);
                            $masterGrid.LoadHeaderData(results_Data1[0]);

                        }

                        if ($app.WFApp_Name == "QMS - EDCS") {

                            if ($app.WFTask_Name == "External Provider") {
                                $('#VendorDiv *').filter(':input').each(function () {

                                    if (this.id != '') {

                                        $('#' + this.id).prop("disabled", false)

                                    }
                                });
                            }
                            if ($app.WFTask_Name == "Warehouse") {
                                $('.HeaderData *').filter(':input').each(function () {
                                    $('#rbtnReceived').prop("disabled", false);
                                    $('#txtPostingNo').prop("disabled", true);
                                });
                            }
                            if ($app.WFTask_Name == "Posting") {
                                $('.HeaderData *').filter(':input').each(function () {
                                    $('#rbtnReceived').prop("disabled", true);
                                    $('#txtPostingNo').prop("disabled", false);
                                });
                            }
                        }
                        if ($app.WFApp_Name == "Payment Request") {

                            if ($app.WFTask_Name == "Accounts Executive") {
                                $('.HeaderData *').filter(':input').each(function () {
                                    $('#rbtnReceived').prop("disabled", false);
                                    $('#txtPostingNo').prop("disabled", false);
                                });
                            }

                        }
                        if ($app.WFApp_Name == "AOD") {

                            if ($app.WFTask_Name == "DCC") {
                                $('.HeaderData *').filter(':input').each(function () {
                                    $('#txtDCCNo').prop("disabled", false);
                                });
                            }

                        }
                        if ($app.WFApp_Name == "Kaizen Reward") {

                            var results_Data1 = JSON.parse(jsonResult.result[2]);
                            $masterGrid.LoadHeaderData(results_Data1[0]);

                            $masterGrid.ImportDoc("CD", "0", $masterGrid.SPID, $app.AppId, null, "AttachedDocument");

                            if ($app.WFTask_Name == "BM Cost Down") {
                                $('.HeaderData *').filter(':input').each(function () {
                                    $('#txtUOM').prop("disabled", false);
                                });
                            }

                            var KData = JSON.parse(jsonResult.result[3]);
                            if (KData.length > 0) {

                                gridObjectData = [];
                                var columnsIn = KData[0];
                                for (var key in columnsIn) {
                                    gridObjectData.push({
                                        'GridColHeader': key,
                                        'GridcssClass': key.indexOf('_TB') > 0 && ($app.PreTabName == "inbox" || $app.PreTabName == "binbox") ? 'txtBoxColumn' : key == 'Action' ? 'actionColumn' : (key == 'ID' || key == 'RowID') ? 'nodisp' : ''
                                    });
                                }
                                $masterGrid.gridObject = gridObjectData;
                                $masterGrid.gridData = KData;
                                var modelContent = $masterGrid.createTable($masterGrid.gridObject, 'GetKaizenScoring');
                                $('#GetKaizenScoring').html('');
                                $('#GetKaizenScoring').html(modelContent);
                                $masterGrid.LoadMastergrid($masterGrid.gridObject);
                                var RowsDateCheck = $("#tblMasterGirdGetKaizenScoring").dataTable().fnGetNodes();
                                for (i = 0; i < RowsDateCheck.length; i++) {
                                    $(RowsDateCheck[i]).find("td:nth-child(1)").addClass("SNo" + $(RowsDateCheck[i]).find("td:nth-child(1)").html());
                                }
                            }
                            else {
                                $('#GetKaizenScoring').html('');
                                $('#GetKaizenScoring').html('<i>No Records</i>');
                                $('#GetKaizenScoring').remove()
                            }



                            var KTData = JSON.parse(jsonResult.result[1]);
                            if (KTData.length > 0) {

                                gridObjectData = [];
                                var columnsIn1 = KTData[0];
                                for (var key1 in columnsIn1) {
                                    gridObjectData.push({
                                        'GridColHeader': key1,
                                        'GridcssClass': key1.indexOf('_TB') > 0 && ($app.PreTabName == "inbox" || $app.PreTabName == "binbox") ? 'txtBoxColumn' : key1 == 'Action' ? 'actionColumn' : (key1 == 'ID' || key == 'RowID') ? 'nodisp' : ''
                                    });
                                }
                                $masterGrid.gridObject = gridObjectData;
                                $masterGrid.gridData = KTData;
                                var modelContent = $masterGrid.createTable($masterGrid.gridObject, 'GetKaizenTeamMember');
                                $('#GetKaizenTeamMember').html('');
                                $('#GetKaizenTeamMember').html(modelContent);
                                $masterGrid.LoadMastergrid($masterGrid.gridObject);
                                var RowsDateCheck1 = $("#tblMasterGirdGetKaizenTeamMember").dataTable().fnGetNodes();
                                for (i = 0; i < RowsDateCheck1.length; i++) {
                                    $(RowsDateCheck1[i]).find("td:nth-child(1)").addClass("RowID" + $(RowsDateCheck1[i]).find("td:nth-child(1)").html());
                                }
                            }
                            else {
                                $('#GetKaizenTeamMember').html('');
                                $('#GetKaizenTeamMember').html('<i>No Records</i>');
                                $('#GetKaizenTeamMember').remove()
                            }


                        }

                        if ($app.WFApp_Name == "SCM SERVICE - P2P TRANSFER") {

                            var results_Data1 = JSON.parse(jsonResult.result[2]);
                            $masterGrid.LoadHeaderData(results_Data1[0]);

                            $masterGrid.ImportDoc("CD", "0", $masterGrid.SPID, $app.AppId, null, "AttachedDocument");

                            if ($app.WFTask_Name == "Posting") {
                                $(".overlay").show();

                                $.ajax({
                                    url: window.location.origin + '/Master/GetPostUpdateP2PUnitPrice',
                                    data: JSON.stringify({ PID: $('#txtPID').val() }),
                                    dataType: "json",
                                    contentType: "application/json",
                                    async: false,
                                    type: "POST",
                                    success: function (jsonResult) {

                                        switch (jsonResult.success) {
                                            case true:

                                                if (jsonResult.result.length > 0) {

                                                    var resultsDetail = JSON.parse(jsonResult.result[0]);
                                                    var columnsIn = resultsDetail[0];
                                                    var gridObject = [];
                                                    for (var key in columnsIn) {
                                                        gridObject.push({
                                                            'GridColHeader': key,
                                                            'GridcssClass': key.indexOf('_TB') > 0 ? 'txtBoxColumn' : key == 'Action' ? 'actionColumn' : (key == 'ID' || key == 'RowID') ? 'nodisp' : key == 'PID' ? 'selectColumn' : ''
                                                        });
                                                    }
                                                    if ($app.WFSingle != "Yes") {
                                                        $app.WFTask_Name = "BM Manager"; //for enable textbox
                                                    }
                                                    $masterGrid.gridObject = gridObject;
                                                    $masterGrid.gridData = resultsDetail;
                                                    var modelContent = $masterGrid.createTable($masterGrid.gridObject, "GetP2PPostingData");
                                                    $('#GetP2PPostingData').html('');
                                                    $('#GetP2PPostingData').html(modelContent);
                                                    $masterGrid.LoadMastergrid($masterGrid.gridObject);
                                                    $('#CheckSAPPlantUnitPriceData').show();
                                                    var RowsDateCheck1 = $("#tblMasterGirdGetP2PPostingData").dataTable().fnGetNodes();
                                                    for (i = 0; i < RowsDateCheck1.length; i++) {
                                                        $(RowsDateCheck1[i]).find("td:nth-child(1)").addClass("RowID" + $(RowsDateCheck1[i]).find("td:nth-child(1)").html());
                                                    }
                                                    //$app.showAlert('Download and uploadted the Posting line items', 1);
                                                }
                                                else {
                                                    $('#GetP2PPostingData').html('');
                                                    $('#GetP2PPostingData').html('<i>No Records !..Contact IT</i>');
                                                }

                                                break;
                                            case false:
                                                $app.showAlert(jsonResult.Message, 4);
                                                break;
                                        }
                                    },
                                });
                            } else {

                                $('#CheckSAPPlantUnitPriceData').remove();
                            }

                        }

                        if ($app.AppId == "4238" || $app.WFApp_Name == "VMF") {

                            var results_Data1 = JSON.parse(jsonResult.result[2]);
                            $masterGrid.LoadHeaderData(results_Data1[0]);
                            $masterGrid.ImportDoc("CD", "0", $masterGrid.SPID, $app.AppId, null, "AttachedDocument");

                        }

                        if ($app.WFApp_Name == "Material Expense Issue" || $app.WFApp_Name == "Material Expense Return") {

                            var results_Data1 = JSON.parse(jsonResult.result[2]);
                            $masterGrid.LoadHeaderData(results_Data1[0]);

                            $masterGrid.ImportDoc("CD", "0", $masterGrid.SPID, $app.AppId, null, "AttachedDocument");

                            if ($app.WFTask_Name == "Posting" || $app.WFTask_Name == "Material Handler") {
                                $(".overlay").show();

                                $.ajax({
                                    url: window.location.origin + '/Master/GetPostUpdateEUnitPrice',
                                    data: JSON.stringify({ PID: $('#txtPID').val() }),
                                    dataType: "json",
                                    contentType: "application/json",
                                    async: false,
                                    type: "POST",
                                    success: function (jsonResult) {

                                        switch (jsonResult.success) {
                                            case true:

                                                if (jsonResult.result.length > 0) {

                                                    var resultsDetail = JSON.parse(jsonResult.result[0]);
                                                    var columnsIn = resultsDetail[0];
                                                    var gridObject = [];
                                                    for (var key in columnsIn) {
                                                        gridObject.push({
                                                            'GridColHeader': key,
                                                            'GridcssClass': key.indexOf('_TB') > 0 ? 'txtBoxColumn' : key == 'Action' ? 'actionColumn' : (key == 'ID' || key == 'RowID') ? 'nodisp' : key == 'PID' ? 'selectColumn' : ''
                                                        });
                                                    }
                                                    if ($app.WFSingle != "Yes") {
                                                        $app.WFTask_Name = "BM Manager"; //for enable textbox
                                                    }
                                                    $masterGrid.gridObject = gridObject;
                                                    $masterGrid.gridData = resultsDetail;
                                                    var modelContent = $masterGrid.createTable($masterGrid.gridObject, "GetPostingData");
                                                    $('#GetPostingData').html('');
                                                    $('#GetPostingData').html(modelContent);
                                                    $masterGrid.LoadMastergrid($masterGrid.gridObject);
                                                    $('#CheckSAPUnitPriceData').show();
                                                    var RowsDateCheck1 = $("#tblMasterGirdGetPostingData").dataTable().fnGetNodes();
                                                    for (i = 0; i < RowsDateCheck1.length; i++) {
                                                        $(RowsDateCheck1[i]).find("td:nth-child(1)").addClass("RowID" + $(RowsDateCheck1[i]).find("td:nth-child(1)").html());
                                                    }
                                                    //$app.showAlert('Download and uploadted the Posting line items', 1);
                                                }
                                                else {
                                                    $('#GetPostingData').html('');
                                                    $('#GetPostingData').html('<i>No Records !..Contact IT</i>');
                                                }

                                                break;
                                            case false:
                                                $app.showAlert(jsonResult.Message, 4);
                                                break;
                                        }
                                    },
                                });
                            } else {

                                $('#CheckSAPUnitPriceData').remove();
                            }

                        }

                        if ($app.WFApp_Name == "PInfoExtn" || $app.WFApp_Name == "PInfoCreate" || $app.WFApp_Name == "PInfoChange") {

                            var results_Data1 = JSON.parse(jsonResult.result[2]);
                            $masterGrid.LoadHeaderData(results_Data1[0]);

                            var Replace_Data = JSON.parse(jsonResult.result[2]);
                            if (Replace_Data.length > 0) {

                                gridObjectData = [];
                                var columnsIn = Replace_Data[0];
                                for (var key in columnsIn) {
                                    gridObjectData.push({
                                        'GridColHeader': key,
                                        'GridcssClass': key.indexOf('_TB') > 0 && ($app.PreTabName == "inbox" || $app.PreTabName == "binbox") ? 'txtBoxColumn' : key == 'Action' ? 'actionColumn' : (key == 'ID' || key == 'RowID') ? 'nodisp' : key == 'PID' ? 'selectColumn' : ''
                                    });
                                }
                                $masterGrid.gridObject = gridObjectData;
                                $masterGrid.gridData = Replace_Data;
                                var modelContent = $masterGrid.createTable($masterGrid.gridObject, 'Assetitems');
                                $('#tblGetAttachedData').html('');
                                $('#tblGetAttachedData').html(modelContent);
                                $masterGrid.LoadMastergrid($masterGrid.gridObject);

                            }
                            else {
                                $('#tblGetAttachedData').html('');
                                $('#tblGetAttachedData').html('<i>No Records</i>');
                                $('#tblGetAttachedData').remove()
                            }
                            $masterGrid.ImportDoc("CD", "0", $masterGrid.SPID, $app.AppId, null, "AttachedDocument");

                            //if ($app.WFTask_Name == "BM Executive") {
                            //    $(".overlay").show();

                            //    $.ajax({
                            //        url: window.location.origin + '/Master/GetPurchaseInfo',
                            //        data: JSON.stringify({ PID: $('#txtPID').val() }),
                            //        dataType: "json",
                            //        contentType: "application/json",
                            //        async: false,
                            //        type: "POST",
                            //        success: function (jsonResult) {

                            //            switch (jsonResult.success) {
                            //                case true:

                            //                    if (jsonResult.result.length > 0) {

                            //                        var resultsDetail = JSON.parse(jsonResult.result[0]);
                            //                        var columnsIn = resultsDetail[0];
                            //                        var gridObject = [];
                            //                        for (var key in columnsIn) {
                            //                            gridObject.push({
                            //                                'GridColHeader': key,
                            //                                'GridcssClass': key.indexOf('_TB') > 0 ? 'txtBoxColumn' : key == 'Action' ? 'actionColumn' : (key == 'ID' || key == 'RowID') ? 'nodisp' : key == 'PID' ? 'selectColumn' : ''
                            //                            });
                            //                        }

                            //                        $masterGrid.gridObject = gridObject;
                            //                        $masterGrid.gridData = resultsDetail;
                            //                        var modelContent = $masterGrid.createTable($masterGrid.gridObject, "GetPInfoData");
                            //                        $('#GetPInfoData').html('');
                            //                        $('#GetPInfoData').html(modelContent);
                            //                        $masterGrid.LoadMastergrid($masterGrid.gridObject);
                            //                        $('#CheckSAPPinfoData').show();
                            //                        var RowsDateCheck1 = $("#tblMasterGirdGetPInfoData").dataTable().fnGetNodes();
                            //                        for (i = 0; i < RowsDateCheck1.length; i++) {
                            //                            $(RowsDateCheck1[i]).find("td:nth-child(1)").addClass("RowID" + $(RowsDateCheck1[i]).find("td:nth-child(1)").html());
                            //                        }
                            //                        //$app.showAlert('Download and uploadted the Posting line items', 1);
                            //                    }
                            //                    else {
                            //                        $('#GetPInfoData').html('');
                            //                        $('#GetPInfoData').html('<i>No Records !..Contact IT</i>');
                            //                    }

                            //                    break;
                            //                case false:
                            //                    $app.showAlert(jsonResult.Message, 4);
                            //                    break;
                            //            }
                            //        },
                            //    });
                            //} else {

                            //    $('#CheckSAPPinfoData').remove();
                            //}

                        }

                        break;
                    case false:
                        $app.showAlert("Error in Saving", 4);
                        break;
                }
              //  $(".overlay").hide();
            },
            error: function (jqXHR, textStatus, errorThrown) {

                console.log(errorThrown);
                $(".overlay").hide();
            },
            complete: function () {
                $('.HeaderData').show();
                $('.dataTables_filter').hide();
                $(".overlay").hide();
                $masterGrid.CheckReply_WF($masterGrid.SPID);
                $('.ActualMarks_TB').attr('maxlength', 2);

                // Once Again hide
                //$('#RequestPage').hide();
                //$('#RequestPage').remove();
                //$('.BulkProcess').hide();
                //if ($($app.fileName).hasClass("show")==false) {
                //    $('.ReqSingle').click();
                //}

                //$('#ApprovePage').show();
                //$('.EmpInfo').hide();
                //$('.box-footer').addClass('nodisp');
            }
        });


    },
    DeleteData: function (context) {
        try {

            $masterGrid.ImportDoc("DEL", context.Id, context.PID, $app.AppId, context.filename, "tblDocTable");
            $masterGrid.ImportDoc("CD", "0", context.PID, $app.AppId, null, "tblDocTable");

        } catch (e) {
            console.log(e.message);

        }
    },
    PRDownloadPdf: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'GET',
                url: window.location.origin + '/Purchase/GetQueryReport',
                data: { "PID": context.PID },
                success: function (data) {
                    $app.CheckSessionExpired(data);
                    window.location = window.location.origin + '/Purchase/GetQueryReport'
                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    PaymentDownloadPdf: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'GET',
                url: window.location.origin + '/Payment/GetPayQueryReport',
                data: { "PID": context.PID },
                success: function (data) {
                    $app.CheckSessionExpired(data);
                    window.location = window.location.origin + '/Payment/GetPayQueryReport'
                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    StrRemove: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Application/StrRemoveData',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:

                            $app.showAlert("Removed successfully", 2);

                            var value = $app.Luser;

                            $.ajax({
                                url: window.location.origin + '/Application/GetStrLocation',
                                data: JSON.stringify({ Empid: value }),
                                dataType: "json",
                                contentType: "application/json",
                                async: false,
                                type: "POST",
                                //type: 'POST',
                                //url: window.location.origin + '/Application/GetKaizenScoreCard',
                                //data: { "Empid": value },
                                //async: false,
                                success: function (jsonResult) {
                                    $app.CheckSessionExpired(jsonResult);
                                    var info = JSON.parse(jsonResult.result[0]);
                                    var K_Data = JSON.parse(jsonResult.result[0]);
                                    if (K_Data.length > 0) {
                                        gridObjectData = [];
                                        var columnsIn = K_Data[0];
                                        for (var key in columnsIn) {
                                            gridObjectData.push({
                                                'GridColHeader': key,
                                                'GridcssClass': key.indexOf('_TB') > 0 ? 'txtBoxColumn' : key == 'Action' ? 'btnStrAppDownload' : key == 'AppCode' ? 'nodisp' : key == 'RowID' ? 'nodisp' : ''
                                            });
                                        }
                                        $app.WFTask_Name = "BM Executive"; //for enable textbox
                                        $masterGrid.gridObject = gridObjectData;
                                        $masterGrid.gridData = K_Data;
                                        var modelContent = $masterGrid.createTable($masterGrid.gridObject, 'tblP2PMasterView');
                                        $('#tblP2PMasterView').html('');
                                        $('#tblP2PMasterView').html(modelContent);
                                        $masterGrid.LoadMastergrid($masterGrid.gridObject);
                                        var RowsDateCheck = $("#tblMasterGirdtblP2PMasterView").dataTable().fnGetNodes();
                                        for (i = 0; i < RowsDateCheck.length; i++) {
                                            $(RowsDateCheck[i]).find("td:nth-child(1)").addClass("SNo" + $(RowsDateCheck[i]).find("td:nth-child(1)").html());
                                        }
                                    }
                                    else {
                                        $('#tblP2PMasterView').html('');
                                        $('#tblP2PMasterView').html('<i>No Records</i>');
                                        $('#tblP2PMasterView').remove()
                                    }
                                },
                                error: function (xhr, ajaxOptions, thrownError) {
                                },
                                complete: function () {

                                }
                            });

                            break;
                        case false:
                            $app.showAlert("Error in Saving", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    P2PAutopost: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Application/GetUpdateP2PAutoPost',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $('#btnPRSearch').click();
                            $app.showAlert("Posted successfully", 2);
                            break;
                        case false:
                            $app.showAlert("Error in Posting", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    MCRemove: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Application/MCRemoveData',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $('#MC').click();
                            $app.showAlert("Removed successfully", 2);
                            break;
                        case false:
                            $app.showAlert("Error in Saving", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    VMFAutopost: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Application/GetUpdateVMFPost',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $('#btnPRSearch').click();
                            $app.showAlert("Vendor Code Created successfully", 2);
                            break;
                        case false:
                            $app.showAlert("Error in Vendor Code Creation", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    SalesMasCancel: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Application/SalesMasCancel',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $('#btnPRSearch').click();
                            $app.showAlert("Removed successfully", 2);
                            break;
                        case false:
                            $app.showAlert("Error in Saving", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    SuperNoteAutopost: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Application/ITServiceSuperNotes',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $('#btnPRSearch').click();
                            $app.showAlert("Information Send to PDSS successfully", 2);
                            break;
                        case false:
                            $app.showAlert("Error in Sending", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    POCancelData: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Application/POCancel',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {

                    switch (jsonResult.success) {
                        case true:
                            $('#btnPOQSearch').click();
                            $app.showAlert("Cancelled successfully", 2);
                            break;
                        case false:
                            $app.showAlert("Error in Saving", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    P2PCancelData: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Application/P2PCancel',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $('#btnP2PSearch').click();
                            $app.showAlert("Cancelled successfully", 2);
                            break;
                        case false:
                            $app.showAlert("Error in Saving", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    P2PDownloadPdf: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'GET',
                url: window.location.origin + '/Application/GetP2PDoc',
                data: { "PID": context.PID },
                success: function (data) {
                    $app.CheckSessionExpired(data);
                    window.location = window.location.origin + '/Application/GetP2PDoc'
                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    PayRDownloadPdf: function (context) {

        try {
            $(".overlay").show();
            $.ajax({
                type: 'GET',
                url: window.location.origin + '/Application/GetEsignPDF',
                data: { "PID": context.PID },
                success: function (data) {
                    window.location = window.location.origin + '/Application/GetEsignPDF'
                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    UpdateNonBOMPO: function (context) {

        try {
            $(".overlay").show();
            $.ajax({
                type: 'GET',
                url: window.location.origin + '/Purchase/GetUpdatePO',
                data: { "PONo": context.PO, "Empid": context.Empid, "PID": context.PID, "SapClient": context.SapClient },
                success: function (data) {
                    //window.location = window.location.origin + '/Purchase/GetUpdatePO'
                },
                complete: function () {

                    $('#btnPOQSearch').click();
                    $app.showAlert("PO updated successfully", 2);
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $app.showAlert("Error in update", 3);
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    SuperNoteInternetAutopost: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Application/ITServiceInternetSuperNotes',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $('#btnPRSearch').click();
                            $app.showAlert("Information Send to PDSS successfully", 2);
                            break;
                        case false:
                            $app.showAlert("Error in Sending", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    SalesNotifications: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Application/GetSalesNotifications',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $('#btnPRSearch').click();
                            $app.showAlert("Notifications successfully", 2);
                            break;
                        case false:
                            $app.showAlert("Error in Notifications", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    TNSPayCancelData: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Application/TNSPayCancelData',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $('#btnPRSearch').click();
                            $app.showAlert("Cancelled successfully", 2);
                            break;
                        case false:
                            $app.showAlert("Error in Saving", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    PayRCancelData: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Payment/PayRCancel',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $('#btnPRSearch').click();
                            $app.showAlert("Cancelled successfully", 2);
                            break;
                        case false:
                            $app.showAlert("Error in Saving", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    ExpenseDownloadPdf: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'GET',
                url: window.location.origin + '/Application/GetExpenseDoc',
                data: { "PID": context.PID },
                success: function (data) {
                    $app.CheckSessionExpired(data);
                    window.location = window.location.origin + '/Application/GetExpenseDoc'
                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    ExpenseCancelData: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Application/ExpenseCancel',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $('#btnEIRSearch').click();
                            $app.showAlert("Cancelled successfully", 2);
                            break;
                        case false:
                            $app.showAlert("Error in Saving", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    ExpenseApproverRemove: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Application/ExpenseApproverRemoveData',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $('#MaterialExpenseMaster').click();
                            $app.showAlert("Removed successfully", 2);
                            break;
                        case false:
                            $app.showAlert("Error in Saving", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    UpdateAckPO: function (PONo, Ack) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Application/UpdateAckPO',
                data: JSON.stringify({ "PONo": PONo, "Ack": Ack }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.Status) {
                        case true:
                            $app.showAlert("Acknowledge send to Buyer", 2);
                            break;
                        case false:
                            $app.showAlert("Acknowledge can't send to Buyer", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    VendorMappingRemove: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Application/VendorMappingRemove',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $('#VendorMapping').click();
                            $app.showAlert("Removed successfully", 2);
                            break;
                        case false:
                            $app.showAlert("Error in Saving", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    AODApproverRemove: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Application/AODApproverRemoveData',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $app.showAlert("Removed successfully", 2);
                            break;
                        case false:
                            $app.showAlert("Error in Saving", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    ExpenseIssueAutopost: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Application/GetUpdateEIAutoPost',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $('#btnPRSearch').click();
                            $app.showAlert("Posted successfully", 2);
                            break;
                        case false:
                            $app.showAlert("Error in Posting", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    ExpenseIssueMaterialHand: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Application/GetUpdateEIMaterialHan',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $('#btnPRSearch').click();
                            $app.showAlert("Handling successfully", 2);
                            break;
                        case false:
                            $app.showAlert("Error in Handling", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    VMFDownloadPdf: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'GET',
                url: window.location.origin + '/Application/GetVMFQueryReport',
                data: { "PID": context.PID },
                success: function (data) {
                    $app.CheckSessionExpired(data);
                    window.location = window.location.origin + '/Application/GetVMFQueryReport'
                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    PRCancelData: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Purchase/PRCancel',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $('#btnPRSearch').click();
                            $app.showAlert("Cancelled successfully", 2);
                            break;
                        case false:
                            $app.showAlert("Error in Saving", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    ImportMRFData: function (datat1, Empid, PID) {


        $.ajax({
            url: window.location.origin + '/Application/ImportReplaceData',
            data: JSON.stringify({ tbl: datat1, Empid: Empid, PID: PID }),
            dataType: "json",
            contentType: "application/json",
            type: "POST",
            async: false,
            success: function (jsonResult) {
                $app.CheckSessionExpired(jsonResult);

                if (strType == "CD") {
                    var results = jsonResult.result;
                    // $APPmasterGrid.DocGenGird(results[0]);

                    switch (jsonResult.Status) {
                        case true:
                            var gridObject = [];

                            var results = JSON.parse(jsonResult.result);

                            break;
                        case false:
                            $app.showAlert("Error in Saving", 4);
                            break;
                    }
                }

            },
            complete: function () {
                if (tblName == "AttachedDocument") {
                    $('.deleteButton').remove();
                }
            }

        });
    },
    FoodCancelData: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Application/FoodCancelData',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $('#btnPRSearch').click();
                            $app.showAlert("Cancelled successfully", 2);
                            break;
                        case false:
                            $app.showAlert("Error in Saving", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    AODCancelData: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Application/AODCancel',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $('#btnPRSearch').click();
                            $app.showAlert("Cancelled successfully", 2);
                            break;
                        case false:
                            $app.showAlert("Error in Saving", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    VMFCancelData: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Application/VMFCancelData',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $('#btnPRSearch').click();
                            $app.showAlert("Cancelled successfully", 2);
                            break;
                        case false:
                            $app.showAlert("Error in Saving", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    PriceInfoAutopost: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Application/GetUpdateMMAutoPost',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $('#btnPRSearch').click();
                            $app.showAlert("Posted successfully", 2);
                            break;
                        case false:
                            $app.showAlert("Error in Posting", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },

    InfoRecodeAutopost: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Master/GetPurchaseInfo',
                data: JSON.stringify({ "PID": context.PID, "TYPE": context.TYPE }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $('#btnPRSearch').click();
                            $app.showAlert("Posted successfully", 2);
                            break;
                        case false:
                            $app.showAlert("Error in Posting", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },

    PriceInfoCancelData: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Application/MMPriceInfoCancel',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $('#btnPriceInfoSearch').click();
                            $app.showAlert("Cancelled successfully", 2);
                            break;
                        case false:
                            $app.showAlert("Error in Saving", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    KaizenPORemove: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Application/KZPORemoveData',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $('#KaizenProcessOwner').click();
                            $app.showAlert("Removed successfully", 2);
                            break;
                        case false:
                            $app.showAlert("Error in Saving", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    KaizenHeadRemove: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Application/KZHeadRemoveData',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $('#KaizenHead').click();
                            $app.showAlert("Removed successfully", 2);
                            break;
                        case false:
                            $app.showAlert("Error in Saving", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    Esign: function () {
        $(".overlay").show();

        try {

            var eSign = new ActiveXObject("Com.Foxconn.Ca.Esign.PdfSigner");
            var success = eSign.SignByName2($masterGrid.strpdfId, $masterGrid.strposition, $masterGrid.strapprover, "FOXCONN CA");

            return success;

        }
        catch (e) {
            return false;


        }
    },
    EsignNew: function () {
        $(".overlay").show();


        $masterGrid.GetBrowser();


        try {

            if ($masterGrid.BrowserName == "IE") {

                var eSign = new ActiveXObject("Com.Foxconn.Ca.Esign.PdfSigner");

                var success = eSign.SignByName2($masterGrid.strpdfId, $masterGrid.strposition, $masterGrid.strapprover, "FOXCONN CA");

                if (success != "true") {
                    $masterGrid.CheckPDF = "0";
                    return "0";
                }
                else {
                    $masterGrid.CheckPDF = "1";
                    $masterGrid.eSignValidate = "SUCCESS";
                    $masterGrid.Re_GetUpdateEsign();
                    return "1";
                }
            }
            else {

                //scan QR code to do sign
                if ($masterGrid.eSignValidate == "") {
                    $('.overlay').hide();
                    signPdf();
                    return false;
                }
                if ($masterGrid.eSignValidate == "SUCCESS") {
                    $masterGrid.CheckPDF = "1";
                    $masterGrid.GetUpdateEsign();
                    return "1";
                }
                else {
                    $masterGrid.CheckPDF = "0";
                    $masterGrid.Approve();
                    return "0";
                }
            }

        }
        catch (e) {
            eSign = new XMLHttpRequest("Com.Foxconn.Ca.Esign.PdfSigner");
            // alert(eSign);
            if ($masterGrid.BrowserName == "IE") {
                var success = eSign.SignByName2($masterGrid.strpdfId, $masterGrid.strposition, $masterGrid.strapprover, "FOXCONN CA");
            }
            console.log(e.message);
            // err(e.message);
            $masterGrid.CheckPDF = "2";
            return "2";
        }
    },
    GetBrowser: function () {



        if ((navigator.userAgent.indexOf("Opera") || navigator.userAgent.indexOf('OPR')) != -1) {
            $masterGrid.BrowserName = "Opera";

        }
        else if (navigator.userAgent.indexOf("Chrome") != -1) {
            $masterGrid.BrowserName = "Chrome";
        }
        else if (navigator.userAgent.indexOf("Safari") != -1) {
            $masterGrid.BrowserName = "Safari";
        }
        else if (navigator.userAgent.indexOf("Firefox") != -1) {
            $masterGrid.BrowserName = "Firefox";
        }
        else if ((navigator.userAgent.indexOf("MSIE") != -1) || (!!document.documentMode == true)) {
            $masterGrid.BrowserName = "IE";
        }
        else {
            $masterGrid.BrowserName = "unknown";
        }
    },
    GetUpdateEsign: function () {



        $.ajax({
            url: window.location.origin + "/Application/GetUpdateSignPDFID",
            data: JSON.stringify({ strpdfId: $masterGrid.strpdfId, strPID: $masterGrid.SPID, AppName: "CHECK" }),
            dataType: "json",
            async: false,
            contentType: "application/json",
            type: "POST",

            success: function (jsonResult) {


                //$masterGrid.SPID = jsonResult.result;
                // alert(jsonResult.result)
                $masterGrid.Approve();

            },
            error: function (msg) {
            },
            complete: function () {


                //Re_GetUpdateEsign();

            }

        });

    },
    Re_GetUpdateEsign: function () {
        $.ajax({
            url: window.location.origin + "/Application/GetUpdateSignPDFID",
            data: JSON.stringify({ strpdfId: $masterGrid.strpdfId, strPID: $masterGrid.SPID, AppName: "CHECK" }),
            dataType: "json",
            contentType: "application/json",
            type: "POST",
            async: false,
            success: function (jsonResult) {


                //alert(jsonResult.result)


            },
            error: function (msg) { },
            complete: function () { }

        });

    },
    GetEsignDetailsNew: function () {


        var list = [];
        var Panel = this.tbl;

        if (Panel == 'BInbox') {

            $('#tblBInbox').find("input:checkbox:checked").each(function () {
                if ($(this).hasClass('Check')) {
                    BulkCollection = $(this).val().split('_');
                    if (list.indexOf(BulkCollection[0]) > -1 == false) {
                        list.push(BulkCollection[0]);
                    }
                    $app.AppId = BulkCollection[1];
                }

            });

        }
        else {
            list.push($masterGrid.SPID);
        }

        $.ajax({
            url: window.location.origin + "/Application/SignPDFID",
            data: JSON.stringify({ Ids: list, AppId: $app.AppId }),
            dataType: "json",
            async: false,
            contentType: "application/json",
            type: "POST",
            success: function (jsonResult) {


                switch (jsonResult.Status) {
                    case true:
                        var gridObject = [];
                        var results = JSON.parse(jsonResult.result);

                        if (results.length > 0) {

                            $masterGrid.strpdfId = results[0].EsignPDF;
                            $masterGrid.strposition = results[0].EsignTID;
                            $masterGrid.strapprover = results[0].EsignName;
                            $masterGrid.EsignNew();

                        }
                }

            },
            error: function (msg) {
                alert("Error-SignPDFID" + msg)

            },
            complete: function () {



            }

        });

    },
    GetEsignDetails: function () {

        var list = [];
        var Panel = this.tbl;

        if (Panel == 'BInbox') {

            $('#tblBInbox').find("input:checkbox:checked").each(function () {
                if ($(this).hasClass('Check')) {
                    BulkCollection = $(this).val().split('_');
                    if (list.indexOf(BulkCollection[0]) > -1 == false) {
                        list.push(BulkCollection[0]);
                    }
                    $app.AppId = BulkCollection[1];
                }

            });

        }
        else {
            list.push($masterGrid.SPID);
        }

        $masterGrid.strpdfId = '20191013-1e52-1e29-a65c-a071aa8ec77f';
        $masterGrid.strposition = "Sign1";
        $masterGrid.strapprover = "Muthiah V";
        $masterGrid.Esign();

        $.ajax({
            url: window.location.origin + "/Application/SignPDFID",
            data: JSON.stringify({ Ids: list, AppId: $app.AppId }),
            dataType: "json",
            contentType: "application/json",
            type: "POST",
            success: function (jsonResult) {


                var pdfId = document.getElementById($masterGrid.strpdfId).value;
                var position = $masterGrid.strposition;
                var approver = $masterGrid.strapprover;

                try {
                    var eSign = new ActiveXObject("Com.Foxconn.Ca.Esign.PdfSigner");
                    var success = eSign.SignByName2(pdfId, position, approver, "FOXCONN CA");
                    if (success != "true") {
                        //return "0";                           
                    }

                }
                catch (e) {
                    eSign = new XMLHttpRequest("Com.Foxconn.Ca.Esign.PdfSigner");
                    var success = eSign.SignByName2(pdfId, position, approver, "FOXCONN CA");
                    err(e.message);
                    return "1";
                }


                //var results = JSON.parse(jsonResult.result[0]);

                //$.each(results, function (index, data) {

                //    $masterGrid.strpdfId = data.pdfid;
                //    $masterGrid.strposition = data.position;
                //    $masterGrid.strapprover = data.approver;
                //    $masterGrid.Esign();
                //});

            },
            error: function (msg) {
            },
            complete: function () {
            }

        });

    },
    PayVendorRemove: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Payment/PayVendorRemoveData',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $('#ePayVendorMaster').click();
                            $app.showAlert("Removed successfully", 2);

                            break;
                        case false:
                            $app.showAlert("Error in Saving", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    HeaderDataUpdate: function (ID, Query) {

        $.ajax({
            url: window.location.origin + '/Application/HeaderDataUpdate',
            data: JSON.stringify({ "PID": ID, "strQuery": Query }),
            dataType: "json",
            contentType: "application/json",
            async: false,
            type: "POST",
            success: function (jsonResult) {

                $app.CheckSessionExpired(jsonResult);
            },
            complete: function () {

            },
            error: function () {
            }
        });
    },
    AODDownloadPdf: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'GET',
                url: window.location.origin + '/Application/GetAODDoc',
                data: { "PID": context.PID },
                success: function (data) {
                    $app.CheckSessionExpired(data);
                    window.location = window.location.origin + '/Application/GetAODDoc'
                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    RTVVendorRemove: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Application/RTVVendorRemoveData',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $('#RTVMaster').click();
                            $app.showAlert("Removed successfully", 2);

                            break;
                        case false:
                            $app.showAlert("Error in Saving", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    KZCancelData: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Application/KZCancelData',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $('#btnPRSearch').click();
                            $app.showAlert("Cancelled successfully", 2);
                            break;
                        case false:
                            $app.showAlert("Error in Saving", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    AppsHeaderUpdate: function (ID, Query) {

        $.ajax({
            url: window.location.origin + '/Application/AppsHeaderUpdate',
            data: JSON.stringify({ "PID": ID, "strQuery": Query }),
            dataType: "json",
            contentType: "application/json",
            async: false,
            type: "POST",
            success: function (jsonResult) {

                $app.CheckSessionExpired(jsonResult);
            },
            complete: function () {

            },
            error: function () {
            }
        });
    },
    VehicleCancelData: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Purchase/VehicleCancelData',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $('#btnPRSearch').click();
                            $app.showAlert("Cancelled successfully", 2);
                            break;
                        case false:
                            $app.showAlert("Error in Saving", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    ITServiceCancelData: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Application/ITServiceCancel',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $('#btnITSerSearch').click();
                            $app.showAlert("Cancelled successfully", 2);
                            break;
                        case false:
                            $app.showAlert("Error in Saving", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    DownloadData: function (context) {

        $.ajax({
            type: 'GET',
            url: window.location.origin + '/Master/DownloadDOC',
            data: { file: context.filename, PID: context.PID },
            success: function (data) {
                $app.CheckSessionExpired(data);

                window.location = window.location.origin + '/Master/DownloadDOC'
                //window.open('/Master/DownloadDOC', "_blank");

            },
            complete: function () {

            }
        });
    },
    ImportDoc: function (strType, strID, PID, APPID, DocfileData, tblName) {


        $.ajax({
            url: window.location.origin + '/workflow/ImportData',
            data: JSON.stringify({ xlImport: DocfileData, AppID: $app.getAppID(), PID: PID, Type: strType, ID: strID }),
            dataType: "json",
            contentType: "application/json",
            type: "POST",
            async: false,
            success: function (jsonResult) {
                $app.CheckSessionExpired(jsonResult);

                if (strType == "CD") {
                    var results = jsonResult.result;
                    // $APPmasterGrid.DocGenGird(results[0]);

                    switch (jsonResult.Status) {
                        case true:
                            var gridObject = [];

                            var results = JSON.parse(jsonResult.result);
                            //var results = jsonResult.result;  //jsonResult.result;  //JSON.parse(jsonResult.result);
                            if (results.length > 0) {
                                var columnsIn = results[0];
                                for (var key in columnsIn) {
                                    gridObject.push({
                                        'GridColHeader': key == 'PPID' ? 'Select All' : key,
                                        'GridcssClass': key == 'Action' ? 'DownDelete' : key.substr(key.length - 2) == 'ID' ? 'nodisp' : key == 'PID' ? 'selectColumn' : key == 'PPID' ? Panel == 'BInbox' ? 'selectCheck' : 'nodisp' : ''
                                    });
                                }
                                $masterGrid.gridObject = gridObject;
                                //$masterGrid.gridData = JSON.parse(jsonResult.result);
                                $masterGrid.gridData = results;
                                var modelContent = $masterGrid.createTable($masterGrid.gridObject, tblName);
                                $('#' + tblName).html('');
                                $('#' + tblName).html(modelContent);
                                $masterGrid.LoadMastergrid($masterGrid.gridObject);
                                $('#' + tblName).show();
                            } else {
                                $('#' + tblName).hide();
                                $('#' + tblName).html('');
                                $('#' + tblName).html('<i>No Records</i>');
                            }
                            break;
                        case false:
                            $app.showAlert("Error in Saving", 4);
                            break;
                    }
                }
                else {
                    //$("#btnPurchaseSubmit").hide()
                    if ($masterGrid.SPID != '') { $APPmasterGrid.UpdatePID($masterGrid.SPID) }
                }
            },
            complete: function () {
                if (tblName == "AttachedDocument") {
                    $('.deleteButton').remove();
                }
            }

        });
    },
    LoadHeaderData: function (context) {
        try {


            $('.HeaderData *').filter(':input').each(function () {

                if (this.id != '') {

                    if (this.id.indexOf("txt") >= 0) {
                        for (var key in context) {
                            if (this.id.replace("txt", "") == key.replace(" ", "")) {
                                $("#" + this.id).val(context[key]);
                                break;
                            }
                        }
                    }
                    else if (this.id.indexOf("rbtn") >= 0) {
                        for (var key in context) {
                            if (this.id.replace("rbtn", "") == context[key]) {
                                $("#" + this.id).prop('checked', true);
                                break;
                            }
                        }

                    } else if (this.id.indexOf("tdl") >= 0) {
                        for (var key in context) {
                            if (this.id.replace("txt", "") == key.replace(" ", "")) {
                                $("#" + this.id).val(context[key]);
                                //$("#" + this.id + " option:contains(" + context[key] + ")").attr('selected', 'selected');
                                if ($("#" + this.id).hasClass('S2Opt')) {
                                    // $("#" + this.id).select2();
                                    $("#" + this.id).change();
                                }
                                //console.log(context[key]);
                                break;
                            }
                        }
                    }

                    else if (this.id.indexOf("ddl") >= 0) {
                        for (var key in context) {
                            if (this.id.replace("ddl", "") == key.replace(" ", "")) {
                                $("#" + this.id).val(context[key]);
                                //$("#" + this.id + " option:contains(" + context[key] + ")").attr('selected', 'selected');
                                if ($("#" + this.id).hasClass('S2Opt')) {
                                    // $("#" + this.id).select2();
                                    $("#" + this.id).change();
                                }
                                //console.log(context[key]);
                                break;
                            }
                        }
                    }
                    else if (this.id.indexOf("dxt") >= 0) {
                        for (var key in context) {
                            if (this.id == key.replace(" ", "")) {
                                $("#" + this.id).val(context[key]);
                                //$("#" + this.id + " option:contains(" + context[key] + ")").attr('selected', 'selected');
                                if ($("#" + this.id).hasClass('S2Opt')) {
                                    // $("#" + this.id).select2();
                                    $("#" + this.id).change();
                                }
                                //console.log(context[key]);
                                break;
                            }
                        }
                    }
                    $('#' + this.id).prop("disabled", true)
                    if ($('#' + this.id).hasClass('DISPONLY')) {
                        $('.DISPONLY').show();
                    }

                }
            });


            $('.HeaderAssetData *').filter(':input').each(function () {

                if (this.id != '') {

                    if (this.id.indexOf("ddl") >= 0) {

                        for (var key in context) {
                            if (this.id.replace("ddl", "") == key.replace(" ", "")) {
                                $("#" + this.id).val(context[key]);
                                //$("#" + this.id + " option:contains(" + context[key] + ")").attr('selected', 'selected');
                                if ($("#" + this.id).hasClass('S2Opt')) {
                                    // $("#" + this.id).select2();
                                    $("#" + this.id).change();
                                }
                                //console.log(context[key]);
                                break;
                            }
                        }
                    }

                    if ($app.WFTask_Name != "Accounts Executive") {
                        $('#' + this.id).prop("disabled", true)
                    }
                }

            });

            $('.HeaderHandoverDate *').filter(':input').each(function () {

                if (this.id != '') {

                    if (this.id.indexOf("txt") >= 0) {
                        for (var key in context) {
                            if (this.id.replace("txt", "") == key.replace(" ", "")) {
                                $("#" + this.id).val(context[key].trim());
                                break;
                            }
                        }
                    }
                    else if (this.id.indexOf("rbtn") >= 0) {

                        for (var key in context) {

                            if (this.name == key) {


                                // console.log(this.name + "^^^^^^^^" + key.trim() + '*****' + context[key].trim());

                                $("input[name=" + key.trim() + "][value=" + context[key].trim() + "]").attr('checked', 'checked');
                                //if(context[key]=='YES')
                                //{
                                //    $("#" + this.id).prop('checked', true);
                                //  //  break;
                                //}
                            }
                            //if (this.id.replace("rbtn", "") == key + context[key]) {

                            //}
                        }

                    }
                    else {
                        for (var key in context) {
                            if (this.id.replace("ddl", "") == key.replace(" ", "")) {
                                $("#" + this.id).val(context[key]);
                                //$("#" + this.id + " option:contains(" + context[key] + ")").attr('selected', 'selected');
                                if ($("#" + this.id).hasClass('S2Opt')) {
                                    // $("#" + this.id).select2();
                                    $("#" + this.id).change();
                                }
                                //console.log(context[key]);
                                break;
                            }
                        }
                    }
                    $('#' + this.id).prop("disabled", true)
                    if ($('#' + this.id).hasClass('DISPONLY')) {
                        $('.DISPONLY').show();
                    }

                }
            });

            $('.input-group-append').hide();

            $('.EXITInterviewDetails *').filter(':input').each(function () {

                if (this.id != '') {

                    if (this.id.indexOf("txt") >= 0) {
                        for (var key in context) {
                            if (this.id.replace("txt", "") == key.replace(" ", "")) {
                                $("#" + this.id).val(context[key].trim());
                                break;
                            }
                        }
                    }
                }
            });

            //EditDisable
            $('#frmMasterPopup *').filter(':input').each(function () {

                if (this.id != '') {
                    if ($('#' + this.id).hasClass('EditDisable')) {
                        $('#' + this.id).prop("disabled", true);
                    }
                }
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
            $('.timepicker').timepicker({
                showInputs: false,
                timePickerIncrement: 05,
                showMeridian: false,
            });
            //$('.HeaderData').show();
        } catch (e) {
            console.log(e.message);

        }
    },
    CheckReply_WF: function (PID) {



        $.ajax({
            type: 'GET',
            url: window.location.origin + '/Workflow/CheckReply',
            data: { "PID": PID },
            async: false,
            success: function (data) {
                $app.CheckSessionExpired(data);
                var out1 = JSON.parse(data.result);
                $.each(out1, function (index, SiteMaster) {

                   
                    if (SiteMaster.Result == "QUERY") {
                        $("#btne-Reply").removeClass("nodisp");
                        $("#btne-Reply").addClass("btn btn-success");

                        $("#divCommands").removeClass("nodisp");

                        $("#btne-Approved").removeClass("btn btn-success");
                        $("#btne-Approved").addClass("nodisp");
                        $("#btne-Reject").removeClass("btn btn-success");
                        $("#btne-Reject").addClass("nodisp");
                        $("#btne-Query").removeClass("btn btn-success");
                        $("#btne-Query").addClass("nodisp");


                    }
                    else if (SiteMaster.ResponsibleID == "2") {

                        $("#divCommands").addClass("nodisp");

                        $("#btne-Approved").removeClass("btn btn-success");
                        $("#btne-Approved").addClass("nodisp");
                        $("#btne-Reject").removeClass("btn btn-success");
                        $("#btne-Reject").addClass("nodisp");
                        $("#btne-Reply").removeClass("btn btn-success");
                        $("#btne-Reply").addClass("nodisp");
                        $("#btne-Query").removeClass("btn btn-success");
                        $("#btne-Query").addClass("nodisp");


                    }
                    else if (SiteMaster.ResponsibleID == "3") {

                        $("#divCommands").removeClass("nodisp");
                        $("#btne-Reply").addClass("btn btn-success");
                        $("#btne-Reply").removeClass("nodisp");

                        $("#btne-Approved").removeClass("btn btn-success");
                        $("#btne-Approved").addClass("nodisp");
                        $("#btne-Reject").removeClass("btn btn-success");
                        $("#btne-Reject").addClass("nodisp");
                        $("#btne-Query").removeClass("btn btn-success");
                        $("#btne-Query").addClass("nodisp");


                    }
                    else {

                        $("#divCommands").removeClass("nodisp");

                        $("#btne-Reply").removeClass("btn btn-success");
                        $("#btne-Reply").addClass("nodisp");

                        $("#btne-Approved").removeClass("nodisp");
                        $("#btne-Approved").addClass("btn btn-success");
                        $("#btne-Reject").removeClass("nodisp");
                        $("#btne-Reject").addClass("btn btn-success");
                        $("#btne-Query").removeClass("nodisp");
                        $("#btne-Query").addClass("btn btn-success");

                    }
                });

            },
            error: function (xhr, ajaxOptions, thrownError) {

            },
            complete: function (msg) {



            }
        });



    },
    Approve: function () {
        $(".overlay").show();

        try {



            var list = [];
            var Panel = this.tbl;
            var data = [];
            var row = '';
            var err = 0;
            var Comments = "";
            var GLQuery = "";
            var listAsset = [];



            if (Panel == 'BInbox') {

                //if ($("#BInbox_txtIntReason").val().trim() == '') {
                //    $app.showAlert("Comments should not be empty", 4);
                //    $(".overlay").hide();
                //    return false;
                //}


                $('#tblBInbox').find("input:checkbox:checked").each(function () {
                    if ($(this).hasClass('Check')) {
                        BulkCollection = $(this).val().split('_');
                        if (list.indexOf(BulkCollection[0]) > -1 == false) {
                            list.push(BulkCollection[0]);
                        }
                        $app.AppId = BulkCollection[1];
                    }

                });
                if (list.length <= 0) {
                    $app.showAlert("Select atlest one PID", 4);
                    $(".overlay").hide();
                    return false;
                }

                Comments = $("#BInbox_txtIntReason").val();
            }
            else {

                //if ($("#shiftchangemaster_txtIntReason").val().trim() == '') {
                //    $app.showAlert("Comments should not be empty", 4);
                //    $(".overlay").hide();
                //    return false;
                //}

                list.push($masterGrid.SPID);
                Comments = $("#shiftchangemaster_txtIntReason").val();
            }



            if ($app.WFApp_Name == "ResignationHandOver") {
                var Result = $masterGrid.HanoverValidation();

                if (Result.toString() == "false") {
                    return false;
                }

            }
            if ($app.WFApp_Name == "PInfoCreate" || $app.WFApp_Name == "PInfoChange" || $app.WFApp_Name == "PInfoExtn") {

                $masterGrid.ImportDoc("CD", "0", $masterGrid.SPID, $app.AppId, null, "AttachedDocument");
                var RowsDateCheck = $("#tblMasterGirdGetUserHistoryListData").dataTable().fnGetNodes();

                setTimeout(function () {
                    //  $masterGrid.getEmpInfo($(RowsDateCheck[0]).find("td:nth-child(6)").html(), "Emp_Info", "REGDetails");

                }, 50);

            }


            if ($app.WFApp_Name == "Resignation") {
                var Result = $masterGrid.ResignationValidation();

                if (Result.toString() == "false") {
                    return false;
                }

            }

            if ($app.WFApp_Name == "Purchase Request") {
                debugger;
                if ($app.WFTask_Name == "BM Executive" || $app.WFTask_Name == "BM Manager" || $app.WFTask_Name == "Accounts Executive") {
                    if ($('#rbtnNon-BOM-Material').prop('checked') && ($app.WFTask_Name == "BM Executive" || $app.WFTask_Name == "BM Manager")) {
                        var RowsDateCheck = $("#tblMasterGirdGetUserHistoryListData").dataTable().fnGetNodes();
                        GLQuery = 'Material*';
                        for (i = 0; i < RowsDateCheck.length; i++) {
                            if ($(RowsDateCheck[i]).find(".GLCode").val().trim() == "") {
                                $app.showAlert("GL Code should not be Empty", 4);
                                $(RowsDateCheck[i]).find(".GLCode").focus();
                                err = 1;
                            } else {
                                GLQuery = GLQuery + $(RowsDateCheck[i]).find(".GLCode").val().trim() + '~' + $(RowsDateCheck[i]).find("td:nth-child(1)").html().trim() + '^';
                            }
                        }
                    }
                    else if ($('#rbtnNon-BOM-Asset').prop('checked') && $app.WFTask_Name == "Accounts Executive") {
                        debugger;
                        var RowsDateCheck = $("#tblMasterGirdAssetitems").dataTable().fnGetNodes();
                        //Divya / Ram
                        for (i = 0; i < RowsDateCheck.length; i++) {

                            if (($(RowsDateCheck[i]).find(".AssetNo_TB")).length > 0) {
                                if ($(RowsDateCheck[i]).find(".AssetNo_TB").val().trim() == "" || $(RowsDateCheck[i]).find(".AssetClass_TB").val().trim() == "") {
                                    $app.showAlert("Asset No & Asset Class should not be Empty", 4);
                                    $(RowsDateCheck[i]).find(".AssetNo_TB").focus();
                                    err = 1;
                                }
                                else {
                                    GLQuery = GLQuery + $(RowsDateCheck[i]).find(".AssetNo_TB").val().trim() + '_' + $(RowsDateCheck[i]).find(".AssetClass_TB").val().trim() + '_' + $(RowsDateCheck[i]).find(".SubNo_TB").val().trim() + "~" + $(RowsDateCheck[i]).find("td:nth-child(1)").html().trim() + '^';
                                }
                            }

                            else {
                                //var jsonData = {};
                                //if ($(RowsDateCheck[i]).find(".AssetNo_TB").val().trim() == "" || $(RowsDateCheck[i]).find(".AssetClass_TB").val().trim() == "") {
                                if ($(RowsDateCheck[i]).find(".WBSID_TB").val().trim() == "" || $(RowsDateCheck[i]).find(".GLCode_TB").val().trim() == "") {
                                    $app.showAlert("WBS ID  & GL Code should not be Empty", 4);
                                    $(RowsDateCheck[i]).find(".WBSID_TB").focus();
                                    err = 1;
                                } else {

                                    GLQuery = GLQuery + $(RowsDateCheck[i]).find(".WBSID_TB").val().trim() + '_' + "" + '_' +
                                    "" + '_' + $(RowsDateCheck[i]).find(".GLCode_TB").val().trim() + "~" + $(RowsDateCheck[i]).find("td:nth-child(1)").html().trim() + '^';

                                    //jsonData["RowID"] = $(RowsDateCheck[i]).find("td:nth-child(1)").html().trim();
                                    //jsonData["AssetNo"] = $(RowsDateCheck[i]).find(".AssetNo_TB").val().trim();
                                    //jsonData["AssetClass"] = $(RowsDateCheck[i]).find(".AssetClass_TB").val().trim();
                                    //listAsset.push(jsonData);
                                    //GLQuery = GLQuery + $(RowsDateCheck[i]).find(".WBSID_TB").val().trim() + '_' + $(RowsDateCheck[i]).find(".WBSID_TB").val().trim() + '_' + $(RowsDateCheck[i]).find(".SubNo_TB").val().trim() + "~" + $(RowsDateCheck[i]).find("td:nth-child(1)").html().trim() + '^';

                                }
                            }
                        }
                        GLQuery = 'Asset*' + $('#ddlIdleAsset').val() + '*' + $('#ddlSecondHandMC').val() + '*' + $('#ddlAssetType').val() + '*' + GLQuery;
                        //$('.GLCode').each(function ()
                        //{
                        //    console.log($(this).val());
                        //    $(this).parent().parent().find("td:nth-child(1)").html()
                        //});
                        $('.AReqrd').each(function () {

                            if ($('#' + this.id).val() == 0) {
                                $app.showAlert("Please Select  " + $('#' + this.id).parent().find('label').text().replace('**', '').trim(), 4);
                                $(this).focus();
                                err = 1;
                            }
                        });

                    }

                }
            }

            if ($app.WFApp_Name == "Kaizen Reward") {
                if ($app.WFTask_Name == "Process Owner" || $app.WFTask_Name == "Dept Head" || $app.WFTask_Name == "Co Ordinator-Gemba" || $app.WFTask_Name == "BM Cost Down" || $app.WFTask_Name == "BM Economical") {
                    var RowsDateCheck = $("#tblMasterGirdGetKaizenScoring").dataTable().fnGetNodes();
                    GLQuery = $app.WFApp_Name + '*';
                    if ($app.WFTask_Name == "BM Cost Down") {
                        $('.KReqrd').each(function () {

                            if ($('#txtUOM').val().trim() == "") {
                                $app.showAlert('Please Enter Approved Cost(For BC use only.)', 4);
                                $('#txtUOM').focus();
                                err = 1;
                                $(".overlay").hide();
                                return false;

                            }
                            else {
                                GLQuery = $app.WFApp_Name + '*' + $('#txtUOM').val() + '*';
                                $masterGrid.AppsHeaderUpdate($masterGrid.SPID, GLQuery);
                            }
                        });
                    }
                    GLQuery = "";
                    GLQuery = $app.WFApp_Name + '*';
                    for (i = 0; i < RowsDateCheck.length; i++) {

                        if ($(RowsDateCheck[i]).find(".ActualMarks_TB").val().trim() == "") {
                            if ($app.WFTask_Name == "Process Owner" && $(RowsDateCheck[i]).find("td:nth-child(4)").html().trim() != "Dept Head" &&
                                $(RowsDateCheck[i]).find("td:nth-child(4)").html().trim() != "Co Ordinator-Gemba" &&
                                $(RowsDateCheck[i]).find("td:nth-child(4)").html().trim() != "BM Cost Down" &&
                                $(RowsDateCheck[i]).find("td:nth-child(4)").html().trim() != "BM Economical") {
                                $app.showAlert($app.WFTask_Name + " ActualMarks should be given", 4);
                                $(RowsDateCheck[i]).find(".ActualMarks").focus();
                                err = 1;
                            }
                            if ($app.WFTask_Name == "Dept Head" &&
                                $(RowsDateCheck[i]).find("td:nth-child(4)").html().trim() != "Process Owner" &&
                                $(RowsDateCheck[i]).find("td:nth-child(4)").html().trim() != "Co Ordinator-Gemba" &&
                                $(RowsDateCheck[i]).find("td:nth-child(4)").html().trim() != "BM Cost Down" &&
                                $(RowsDateCheck[i]).find("td:nth-child(4)").html().trim() != "BM Economical") {
                                $app.showAlert($app.WFTask_Name + " ActualMarks should be given", 4);
                                $(RowsDateCheck[i]).find(".ActualMarks").focus();
                                err = 1;
                            }
                            if ($app.WFTask_Name == "Co Ordinator-Gemba" &&
                                $(RowsDateCheck[i]).find("td:nth-child(4)").html().trim() != "Process Owner" &&
                                $(RowsDateCheck[i]).find("td:nth-child(4)").html().trim() != "Dept Head" &&
                                $(RowsDateCheck[i]).find("td:nth-child(4)").html().trim() != "BM Cost Down" &&
                                $(RowsDateCheck[i]).find("td:nth-child(4)").html().trim() != "BM Economical") {
                                $app.showAlert($app.WFTask_Name + " ActualMarks should be given", 4);
                                $(RowsDateCheck[i]).find(".ActualMarks").focus();
                                err = 1;
                            }
                            if ($app.WFTask_Name == "BM Cost Down" && $(RowsDateCheck[i]).find("td:nth-child(4)").html().trim() == "BM Cost Down") {
                                $app.showAlert($app.WFTask_Name + " ActualMarks should be given", 4);
                                $(RowsDateCheck[i]).find(".ActualMarks").focus();
                                err = 1;
                            }
                            if ($app.WFTask_Name == "BM Economical" && $(RowsDateCheck[i]).find("td:nth-child(4)").html().trim() == "BM Economical") {
                                $app.showAlert($app.WFTask_Name + " ActualMarks should be given", 4);
                                $(RowsDateCheck[i]).find(".ActualMarks").focus();
                                err = 1;
                            }
                        } else {
                            GLQuery = GLQuery + $(RowsDateCheck[i]).find(".ActualMarks_TB").val().trim() + '~' + $(RowsDateCheck[i]).find("td:nth-child(1)").html().trim() + '^';
                        }
                    }
                }


            }

            if ($app.WFApp_Name == "VMF") {
                if ($app.WFTask_Name == "Accounts Executive") {

                    var RowsDateCheck = $("#tblMasterGirdGetUserHistoryListData").dataTable().fnGetNodes();
                    GLQuery = $app.WFApp_Name + ' Posting' + '*';
                    for (i = 0; i < RowsDateCheck.length; i++) {
                        if ($(RowsDateCheck[i]).find(".ReconcAccount_TB").val().trim() == "" || $(RowsDateCheck[i]).find(".Sortkey_TB").val().trim() == "" || $(RowsDateCheck[i]).find(".TaxCountryKey_TB").val().trim() == "" || $(RowsDateCheck[i]).find(".Taxtype1_TB").val().trim() == "" || $(RowsDateCheck[i]).find(".Taxtype2_TB").val().trim() == "" || $(RowsDateCheck[i]).find(".Taxcode_TB").val().trim() == "" || $(RowsDateCheck[i]).find(".SubjectTax_TB").val().trim() == "" || $(RowsDateCheck[i]).find(".Taxidnumber_TB").val().trim() == "") {
                            $app.showAlert("ReconcAccount & Sortkey & TaxCountryKey & Taxtype1 & Taxtype2 & Taxcode & SubjectTax & Taxidnumber should not be Empty", 4);
                            $(RowsDateCheck[i]).find(".ReconcAccount").focus();
                            err = 1;
                        } else {
                            GLQuery = GLQuery + $(RowsDateCheck[i]).find(".ReconcAccount_TB").val().trim() + '_' + $(RowsDateCheck[i]).find(".Sortkey_TB").val().trim() + '_' + $(RowsDateCheck[i]).find(".TaxCountryKey_TB").val().trim() + '_' + $(RowsDateCheck[i]).find(".Taxtype1_TB").val().trim() + '_' + $(RowsDateCheck[i]).find(".Taxtype2_TB").val().trim() + '_' + $(RowsDateCheck[i]).find(".Taxcode_TB").val().trim() + '_' + $(RowsDateCheck[i]).find(".SubjectTax_TB").val().trim() + '_' + $(RowsDateCheck[i]).find(".Taxidnumber_TB").val().trim() + "~" + $(RowsDateCheck[i]).find("td:nth-child(1)").html().trim() + '^';
                        }
                    }
                    if (err == 0) {
                        if (confirm('Are you sure ,do you want to Generate Vendor Code creation?')) {
                            $masterGrid.VMFAutopost({ PID: $masterGrid.SPID + '|' + GLQuery });
                        }
                    }
                }

            }

            if ($app.WFApp_Name == "Material Expense Issue" || $app.WFApp_Name == "Material Expense Return") {
                if ($app.WFTask_Name == "BM Executive") {

                    var RowsDateCheck = $("#tblMasterGirdGetUserHistoryListData").dataTable().fnGetNodes();
                    GLQuery = $app.WFApp_Name + '*';
                    for (i = 0; i < RowsDateCheck.length; i++) {
                        if ($(RowsDateCheck[i]).find(".GLCode").val().trim() == "") {
                            $app.showAlert("GL Code should not be Empty", 4);
                            $(RowsDateCheck[i]).find(".GLCode").focus();
                            err = 1;
                        } else {
                            GLQuery = GLQuery + $(RowsDateCheck[i]).find(".GLCode").val().trim() + '~' + $(RowsDateCheck[i]).find("td:nth-child(1)").html().trim() + '^';
                        }
                    }

                }
                if ($app.WFTask_Name == "Material Handler") {
                    var RowsDateCheck = $("#tblMasterGirdGetPostingData").dataTable().fnGetNodes();
                    GLQuery = $app.WFApp_Name + ' ' + $app.WFTask_Name + '*';
                    for (i = 0; i < RowsDateCheck.length; i++) {
                        if ($(RowsDateCheck[i]).find(".PostQty_TB").val().trim() == "") {
                            $app.showAlert("Handling Quantity should not be Empty", 4);
                            $(RowsDateCheck[i]).find(".PostQty").focus();
                            err = 1;
                        } else {
                            GLQuery = GLQuery + $(RowsDateCheck[i]).find(".PostQty_TB").val().trim() + '~' + $(RowsDateCheck[i]).find("td:nth-child(1)").html().trim() + '^';
                        }
                    }
                    if (err == 0) {
                        if (confirm('Are you sure, do you confirmed material and quantity?')) {
                            $masterGrid.ExpenseIssueMaterialHand({ PID: $masterGrid.SPID + '|' + GLQuery });
                        }
                    }
                }
                if ($app.WFTask_Name == "Posting") {
                    var RowsDateCheck = $("#tblMasterGirdGetPostingData").dataTable().fnGetNodes();
                    GLQuery = $app.WFApp_Name + ' ' + $app.WFTask_Name + '*';
                    for (i = 0; i < RowsDateCheck.length; i++) {
                        if ($(RowsDateCheck[i]).find(".PostQty_TB").val().trim() == "") {
                            $app.showAlert("Posting Quantity should not be Empty", 4);
                            $(RowsDateCheck[i]).find(".PostQty").focus();
                            err = 1;
                        } else {
                            GLQuery = GLQuery + $(RowsDateCheck[i]).find(".PostQty_TB").val().trim() + '~' + $(RowsDateCheck[i]).find("td:nth-child(1)").html().trim() + '^';
                        }
                    }
                    if (err == 0) {
                        if (confirm('Are you sure, do you want to Posting?')) {
                            $masterGrid.ExpenseIssueAutopost({ PID: $masterGrid.SPID + '|' + GLQuery });
                        }
                    }

                }
            }

            if ($app.WFApp_Name == "PInfoExtn" || $app.WFApp_Name == "PInfoCreate" || $app.WFApp_Name == "PInfoChange" || $app.WFApp_Name == "PInfoExtn-AP" ) {

                if ($app.WFApp_Name == "PInfoExtn-AP" && $masterGrid.ApoverDetails[0].CTID == "1" && $masterGrid.ApoverDetails[0].CTaskName.toUpperCase().trim() == "BM EXECUTIVE") {

                    if (confirm('Are you sure, do you want to Posting?')) {
                        $masterGrid.InfoRecodeAutopost({ PID: $masterGrid.SPID, TYPE: "Extn" });
                    }

                }
                if ($app.WFApp_Name == "PInfoExtn" && $masterGrid.ApoverDetails[0].CTID == "2" && $masterGrid.ApoverDetails[0].CTaskName.toUpperCase().trim() == "BM EXECUTIVE") {

                    if (confirm('Are you sure, do you want to Posting?')) {
                        $masterGrid.InfoRecodeAutopost({ PID: $masterGrid.SPID, TYPE: "Extn" });
                    }

                }
                else if ($app.WFApp_Name == "PInfoChange" && $masterGrid.ApoverDetails[0].CTID == "7" && $masterGrid.ApoverDetails[0].CTaskName.toUpperCase().trim() == "BM EXECUTIVE") {

                    if (confirm('Are you sure, do you want to Posting?')) {
                        $masterGrid.InfoRecodeAutopost({ PID: $masterGrid.SPID, TYPE: "Change" });
                    }


                }
                else if ($app.WFApp_Name == "PInfoCreate" && $masterGrid.ApoverDetails[0].CTID == "7" && $masterGrid.ApoverDetails[0].CTaskName.toUpperCase().trim() == "BM EXECUTIVE") {

                    if (confirm('Are you sure, do you want to Posting?')) {
                        $masterGrid.InfoRecodeAutopost({ PID: $masterGrid.SPID, TYPE: "Create" });
                    }

                }
            }


            if ($app.WFApp_Name == "IT SERVICE - AD ACCOUNT") {
                if ($app.WFTask_Name == "System Admin") {

                    if (err == 0) {
                        if (confirm('Are you sure ,do you want to create AD Account?')) {
                            $masterGrid.ADAutomation({ PID: $masterGrid.SPID });
                        }
                    }
                }
                if ($app.WFTask_Name == "IT Admin") {

                    if (err == 0) {
                        var RowsDateCheck = $("#tblMasterGirdGetUserHistoryListData").dataTable().fnGetNodes();
                        GLQuery = $app.WFApp_Name + '*';
                        for (i = 0; i < RowsDateCheck.length; i++) {
                            if ($(RowsDateCheck[i]).find(".Password_TB").val() == "") {
                                $app.showAlert("Password should not be Empty", 4);
                                $(RowsDateCheck[i]).find(".Password_TB").focus();
                                err = 1;
                            } else {
                                GLQuery = GLQuery + $(RowsDateCheck[i]).find(".Password_TB").val() + '~' + $(RowsDateCheck[i]).find("td:nth-child(1)").html().trim() + '^';
                            }
                        }
                    }
                }

            }

            if ($app.WFApp_Name == "IT SERVICE - SUPER NOTES") {
                if ($app.WFTask_Name == "FIH-IT") {
                    if ($('#rbtnUcNotice2_chkA').prop('checked') || $('#rbtnUcNotice4_chkC').prop('checked')) {
                        if (err == 0) {
                            $masterGrid.SuperNoteAutopost({ PID: $masterGrid.SPID });
                        }
                    }
                    if ($('#rbtnUcNotice3_chkB').prop('checked')) {
                        if (err == 0) {
                            $masterGrid.SuperNoteInternetAutopost({ PID: $masterGrid.SPID });
                        }
                    }

                }

            }

            if ($app.WFApp_Name == "Material Price Info") {
                if ($app.WFTask_Name == "BC Posting") {
                    if (err == 0) {
                        if (confirm('Are you sure ,do you want to Posting?')) {
                            $masterGrid.PriceInfoAutopost({ PID: $masterGrid.SPID });
                        }
                    }
                }
            }

            if ($app.WFApp_Name == "QMS - EDCS") {
                if ($app.WFTask_Name == "External Provider") {

                    var Query = '';
                    var Col = '';
                    var ValueCol = '';
                    var ChkR = '1';
                    $('#VendorDiv *').filter(':input').each(function () {

                        if (this.id != '') {

                            if (this.id.indexOf("rbtn") >= 0) {

                                if ($("#" + this.id).prop("checked")) {
                                    ChkR = "2";

                                    if (Col == "") {
                                        Col = $("#" + this.id).attr("class");
                                        ValueCol = $(this).val() + ' | ' + $("#" + this.id).attr("class")
                                        Query = "[" + Col + "] = '" + ValueCol + "'"

                                    } else {
                                        Col = $("#" + this.id).attr("class");
                                        ValueCol = $(this).val() + ' | ' + $("#" + this.id).attr("class")
                                        Query = Query + ",[" + Col + "] = '" + ValueCol + "'"

                                    }
                                }
                            }
                            if (this.id.indexOf("txt") >= 0) {
                                if (Col == "") {
                                    Col = this.id.replace('txt', '').trim()
                                    ValueCol = $(this).val()
                                    Query = "[" + Col + "] = '" + ValueCol + "'"

                                } else {
                                    Col = this.id.replace('txt', '').trim()
                                    ValueCol = $(this).val()
                                    Query = Query + ",[" + Col + "] = '" + ValueCol + "'"
                                }
                            }
                        }
                    });
                    if (ChkR == "1") {
                        $app.showAlert("Select any one of External Provider's Idea", 4);
                        $(".overlay").hide();
                        err = 1;
                        return false;
                    }

                    Query = "update GetEDCSHeader set " + Query + " where Pid =" + $masterGrid.SPID + "";
                    $masterGrid.Query = Query;
                    $masterGrid.HeaderDataUpdate($masterGrid.SPID, $masterGrid.Query);

                }
                if ($app.WFTask_Name == "Warehouse") {
                    if ($('#rbtnReceived').prop('checked')) {
                        GLQuery = $app.WFApp_Name + ' Warehouse*';
                        var strCheck = "";
                        if ($("#rbtnReceived").prop("checked")) {
                            strCheck = $("#rbtnReceived").val()
                        }
                        GLQuery = GLQuery + '_' + strCheck + '~' + $('#txtPID').val() + '^';

                    }
                    else {
                        $app.showAlert("Please Select Physically Material Received Status", 4);
                        $(".overlay").hide();
                        err = 1;
                        return false;
                    }
                }

                if ($app.WFTask_Name == "Posting") {

                    if ($('#txtPostingNo').val() == '' || $('#txtPostingNo').val() == null) {
                        $app.showAlert("Please Enter Posting No", 4);
                        $(".overlay").hide();
                        err = 1;
                        return false;
                    }

                    if (err == 0) {
                        GLQuery = $app.WFApp_Name + ' Posting*';
                        GLQuery = GLQuery + '_' + $('#txtPostingNo').val() + '~' + $('#txtPID').val() + '^';
                    }

                }

            }

            if ($app.WFApp_Name == "SCM SERVICE - P2P TRANSFER") {

                if ($app.WFTask_Name == "Posting") {
                    var RowsDateCheck = $("#tblMasterGirdGetP2PPostingData").dataTable().fnGetNodes();
                    GLQuery = $app.WFApp_Name + ' ' + $app.WFTask_Name + '*';
                    for (i = 0; i < RowsDateCheck.length; i++) {
                        if ($(RowsDateCheck[i]).find(".PostQty_TB").val().trim() == "") {
                            $app.showAlert("Posting Quantity should not be Empty", 4);
                            $(RowsDateCheck[i]).find(".PostQty").focus();
                            err = 1;
                        } else {
                            GLQuery = GLQuery + $(RowsDateCheck[i]).find(".PostQty_TB").val().trim() + '~' + $(RowsDateCheck[i]).find("td:nth-child(1)").html().trim() + '^';
                        }
                    }
                    if (err == 0) {
                        if (confirm('Are you sure, do you want to Posting?')) {
                            $masterGrid.P2PAutopost({ PID: $masterGrid.SPID + '|' + GLQuery });
                        }
                    }

                }
            }

            if ($app.WFApp_Name == "Payment Request") {

                if ($app.WFTask_Name == "Accounts Executive") {
                    if ($('#rbtnReceived').prop('checked')) {
                        if ($('#txtPostingNo').val() == '' || $('#txtPostingNo').val() == null) {
                            $app.showAlert("Please enter the Posting No", 4);
                            $(".overlay").hide();
                            err = 1;
                            return false;
                        }
                        else {

                            GLQuery = $app.WFApp_Name + ' Accounts*';
                            var strCheck = "";
                            if ($("#rbtnReceived").prop("checked")) {
                                strCheck = $("#rbtnReceived").val()
                            }
                            GLQuery = GLQuery + '_' + strCheck + '_' + $('#txtPostingNo').val() + '~' + $('#txtPID').val() + '^';
                        }
                    }
                    else {
                        $app.showAlert("Please Select Physically Document Received Status", 4);
                        $(".overlay").hide();
                        err = 1;
                        return false;
                    }
                }

            }

            if ($app.WFApp_Name == "AOD") {

                if ($app.WFTask_Name == "DCC") {

                    if ($('#txtDCCNo').val() == '' || $('#txtDCCNo').val() == null) {
                        $app.showAlert("Please enter the DCC No", 4);
                        $(".overlay").hide();
                        err = 1;
                        return false;
                    }
                    else {

                        GLQuery = $app.WFApp_Name + ' DCC*';

                        GLQuery = GLQuery + '_' + $('#txtDCCNo').val() + '~' + $('#txtPID').val() + '^';
                    }

                }

            }


            if ($app.WFApp_Name == "PM SERVICE - INTERNAL SALES") {

                if ($app.WFTask_Name == "PurchasePayment") {
                    var RowsDateCheck = $("#tblMasterGirdGetUserHistoryListData").dataTable().fnGetNodes();

                    GLQuery = $app.WFApp_Name + '*';
                    for (i = 0; i < RowsDateCheck.length; i++) {
                        if ($(RowsDateCheck[i]).find(".BankTransactionID_TB").val() == $(RowsDateCheck[i]).find("td:nth-child(2)").html()) {
                            $app.showAlert("Don't mentioned PID No ,Please mention bank Transaction/UTR No", 4);
                            $(RowsDateCheck[i]).find(".BankTransactionID").focus();
                            err = 1;
                        }
                        if ($(RowsDateCheck[i]).find(".BankTransactionID_TB").val() == "" || $(RowsDateCheck[i]).find(".ContactNo_TB").val() == "") {
                            $app.showAlert("BankTransactionID and ContactNo should not be Empty", 4);
                            $(RowsDateCheck[i]).find(".BankTransactionID").focus();
                            err = 1;
                        } else {
                            GLQuery = GLQuery + '_' + $(RowsDateCheck[i]).find(".BankTransactionID_TB").val() + '_' + $(RowsDateCheck[i]).find(".ContactNo_TB").val() + '~' + $masterGrid.SPID + '^';
                        }
                    }
                }
                if ($app.WFTask_Name == "Warehouse") {
                    if (err == 0) {
                        if (confirm('Are you sure ,from warehouse is ready for dispatch?')) {
                            $masterGrid.SalesNotifications({ PID: $masterGrid.SPID });
                        }
                    }
                }

                if ($app.WFTask_Name == "DeliveryControl") {
                    var RowsDateCheck = $("#tblMasterGirdGetUserHistoryListData").dataTable().fnGetNodes();

                    GLQuery = $app.WFApp_Name + ' DN*';
                    for (i = 0; i < RowsDateCheck.length; i++) {
                        if ($(RowsDateCheck[i]).find(".DeliveryControl_TB").val() == "") {
                            $app.showAlert("Please give the DN", 4);
                            $(RowsDateCheck[i]).find(".DeliveryControl_TB").focus();
                            err = 1;
                        } else {
                            GLQuery = GLQuery + '_' + $(RowsDateCheck[i]).find(".DeliveryControl_TB").val() + '~' + $masterGrid.SPID + '^';
                        }
                    }
                }
            }

            if ($app.WFApp_Name == "Manpower Request") {

                if ($app.WFTask_Name == "TOS Admin") {
                    var RowsDateCheck = $("#tblMasterGirdtblGetReplacementData").dataTable().fnGetNodes();

                    GLQuery = $app.WFApp_Name + '*';
                    for (i = 0; i < RowsDateCheck.length; i++) {
                        if ($(RowsDateCheck[i]).find(".NoticePeriod_TB").val() == "") {
                            $app.showAlert("NoticePeriod should not be Empty", 4);
                            $(RowsDateCheck[i]).find(".NoticePeriod").focus();
                            err = 1;
                        } else {
                            GLQuery = GLQuery + $(RowsDateCheck[i]).find(".NoticePeriod_TB").val() + '~' + $masterGrid.SPID + '^';
                        }
                    }
                }

            }

            if ($app.WFApp_Name == "Purchase Order" && $masterGrid.eSignValidate != "SUCCESS") {

                //console.log($masterGrid.eSignValidate + "1M");
                //if ($masterGrid.eSignValidate == "") {
                //    $('.overlay').hide();
                //    signlogin();
                //    return false;
                //}
                //console.log($masterGrid.eSignValidate + "2M");
                //$masterGrid.CheckPDF = '';
                //$masterGrid.GetEsignDetailsNew();

                $masterGrid.eSignValidate = '';
                $masterGrid.CheckPDF = '';
                $masterGrid.GetEsignDetailsNew();
            }
            if ($app.WFApp_Name == "Purchase Order") {
                if ($masterGrid.CheckPDF == "") {
                    //$app.showAlert("Scanning QR code for your esign approval !..", 3);
                    err = 1;
                    $(".overlay").hide();
                    return false;
                }
                if ($masterGrid.CheckPDF == "0") {
                    $app.showAlert("CA e-sign not attached properly ! .Try re-approve", 4);
                    err = 1;
                    $(".overlay").hide();
                    return false;
                }
                else if (typeof $masterGrid.CheckPDF == "undefined" || $masterGrid.CheckPDF == "2") {
                    $app.showAlert("CA e-sign not attached properly ! .Try re-approve", 4);
                    $(".overlay").hide();
                    err = 1;
                    return false;
                }
                if ($masterGrid.CheckPDF == "1") {
                    $masterGrid.eSignValidate = '';
                    $masterGrid.CheckPDF = '';
                }

            }
            if (err == 1) {
                $('.overlay').hide();
                return false;
            }

            //Update Value
            if ($app.WFApp_Name == "Purchase Request") {
                if ($app.WFTask_Name == "BM Executive" || $app.WFTask_Name == "BM Manager") {
                    if ($('#rbtnNon-BOM-Material').prop('checked')) {
                        var RowsDateCheck = $("#tblMasterGirdGetUserHistoryListData").dataTable().fnGetNodes();
                        for (i = 0; i < RowsDateCheck.length; i++) {
                            $(RowsDateCheck[i]).find(".GLCode").focus();
                        }
                    }
                }
            }

            if ($app.WFApp_Name == "Kaizen Reward") {
                if ($app.WFTask_Name == "Co Ordinator-Gemba" || $app.WFTask_Name == "Process Owner" || $app.WFTask_Name == "Dept Head" ||
                    $app.WFTask_Name == "BM Cost Down" || $app.WFTask_Name == "BM Economical") {
                    var RowsDateCheck = $("#tblMasterGirdGetKaizenScoring").dataTable().fnGetNodes();
                    for (i = 0; i < RowsDateCheck.length; i++) {
                        $(RowsDateCheck[i]).find(".ActualMarks").focus();
                    }

                }
            }

            if ($app.WFApp_Name == "VMF") {
                if ($app.WFTask_Name == "Accounts Executive") {
                    var RowsDateCheck = $("#tblMasterGirdGetUserHistoryListData").dataTable().fnGetNodes();
                    for (i = 0; i < RowsDateCheck.length; i++) {
                        $(RowsDateCheck[i]).find(".ReconcAccount").focus();
                    }

                }
            }

            if ($app.WFApp_Name == "Material Expense Issue" || $app.WFApp_Name == "Material Expense Return") {
                if ($app.WFTask_Name == "BM Executive") {
                    var RowsDateCheck = $("#tblMasterGirdGetUserHistoryListData").dataTable().fnGetNodes();
                    for (i = 0; i < RowsDateCheck.length; i++) {
                        $(RowsDateCheck[i]).find(".GLCode").focus();
                    }
                }
                if ($app.WFTask_Name == "Material Handler") {
                    var RowsDateCheck = $("#tblMasterGirdGetPostingData").dataTable().fnGetNodes();
                    for (i = 0; i < RowsDateCheck.length; i++) {
                        $(RowsDateCheck[i]).find(".PostQty").focus();
                    }
                }
                if ($app.WFTask_Name == "Posting") {
                    var RowsDateCheck = $("#tblMasterGirdGetPostingData").dataTable().fnGetNodes();
                    for (i = 0; i < RowsDateCheck.length; i++) {
                        $(RowsDateCheck[i]).find(".PostQty").focus();
                    }
                }
            }

            if ($app.WFApp_Name == "IT SERVICE - AD ACCOUNT") {
                if ($app.WFTask_Name == "IT Admin") {
                    var RowsDateCheck = $("#tblMasterGirdGetUserHistoryListData").dataTable().fnGetNodes();
                    for (i = 0; i < RowsDateCheck.length; i++) {
                        $(RowsDateCheck[i]).find(".Password").focus();
                    }
                }
            }
            if ($app.WFApp_Name == "PM SERVICE - INTERNAL SALES") {
                if ($app.WFTask_Name == "FinancialChecker") {
                    var RowsDateCheck = $("#tblMasterGirdGetUserHistoryListData").dataTable().fnGetNodes();
                    for (i = 0; i < RowsDateCheck.length; i++) {
                        $(RowsDateCheck[i]).find(".PayRefNo").focus();
                    }

                }
            }





            $app.AppId = $app.WFAppId;


            $.ajax({
                url: window.location.origin + "/Workflow/Approve",
                data: JSON.stringify({ Approve: "APPROVE", Comments: Comments, Ids: list, userId: GLQuery, AppId: $app.AppId, ReplyID: 0 }),  //ePrData: listAsset
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);

                    if ($app.MenuId == "ResignationHandOverReqForm") {


                        if ($masterGrid.ISHanover = 1) {

                            $masterGrid.UpdateHandover($masterGrid.SPID, $masterGrid.Query);

                        }

                    }

                    if ($app.MenuId == "ResignationFormReqForm") {
                        if ($masterGrid.ApoverDetails[0].CTaskName.toUpperCase() == "HR_ADMIN_HEAD") {
                            if ($masterGrid.ISHanover = 1) {

                                $masterGrid.UpdateHandover($masterGrid.SPID, $masterGrid.Query);

                            }
                        }
                    }

                    $app.showAlert("Approved Successfully", 2);
                    $masterGrid.SPID = '';

                },
                error: function (msg) {
                },
                complete: function () {



                    if ($app.ChinaWF == "FINISHED" || $app.ChinaWF == "TODO") {
                        window.top.close();
                    } else {



                        //$app.hideProgressModel();                    
                        $('.SideBarDisp').addClass('content-wrapper');
                        $('.content-wrapper').removeClass('SideBarDisp');
                        $('.main-sidebar').show();
                        $('#WorkFlow').click();
                        $('#Inbox').click();

                        setTimeout(function () {


                            $("#ddlInboxApplication").val($app.WFAppId);
                            $("#txtInboxfromdate").val($app.Fromdt);
                            $("#txtInboxtodate").val($app.Todt);

                            $("#ddlBInboxApplication").val($app.WFAppId);
                            $("#txtBInboxfromdate").val($app.Fromdt);
                            $("#txtBInboxtodate").val($app.Todt);

                            $('#dvTitle').html('<h4>' + 'To DoTasks - ' + $app.WFTitle + '</h4>');
                            $('.btnGobtn_WF').click();
                            $('.WFSingle').click();
                            $(".overlay").hide();

                        }, 300);
                    }
                    // $('#btn' + $app.fileName.replace("#P_", "")).click();
                }

            });
        } catch (e) {


        }
    },
    Reject: function () {
        $(".overlay").show();
        try {



            var list = [];
            var Panel = this.tbl;




            var Comments = "";
            if (Panel == 'BInbox') {
                $('#tblBInbox').find("input:checkbox:checked").each(function () {

                    //BulkCollection = $(this).val().split('_');

                    //list.push($(this).val());

                    if ($(this).hasClass('Check')) {
                        BulkCollection = $(this).val().split('_');
                        if (list.indexOf(BulkCollection[0]) > -1 == false) {
                            list.push(BulkCollection[0]);
                        }
                        $app.AppId = BulkCollection[1];
                    }

                });
                Comments = $("#BInbox_txtIntReason").val();

                if ($("#BInbox_txtIntReason").val().trim() == '') {
                    $app.showAlert("Comments should not be empty", 4);
                    $(".overlay").hide();
                    return false;
                }


            }
            else {

                list.push($masterGrid.SPID);
                Comments = $("#shiftchangemaster_txtIntReason").val();


                if ($("#shiftchangemaster_txtIntReason").val().trim() == '') {
                    $app.showAlert("Comments should not be empty", 4);
                    $(".overlay").hide();
                    return false;
                }
            }

            if ($app.WFApp_Name == "VMF") {
                if ($app.WFTask_Name == "Accounts Manager" || $app.WFTask_Name == "Finance Manager" || $app.WFTask_Name == "Finance Head") {
                    $app.showAlert("Since vendor code already created in SAP," + $app.WFTask_Name + " should not be Reject", 4);
                    $(".overlay").hide();
                    return false;
                }
            }
            $app.AppId = $app.WFAppId;
            $.ajax({
                url: window.location.origin + "/Workflow/Approve",
                data: JSON.stringify({ Approve: "REJECT", Comments: Comments, Ids: list, userId: 1, AppId: $app.AppId, ReplyID: 0 }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    $app.showAlert("Rejected Successfully", 4);
                    $masterGrid.SPID = '';
                },
                error: function (msg) {
                },
                complete: function () {
                    //$app.hideProgressModel();
                    if ($app.ChinaWF == "FINISHED" || $app.ChinaWF == "TODO") {
                        window.top.close();
                    } else {
                        $('.SideBarDisp').addClass('content-wrapper');
                        $('.content-wrapper').removeClass('SideBarDisp');
                        $('.main-sidebar').show();
                        $('#WorkFlow').click();
                        $('#Inbox').click();
                        $(".overlay").hide();

                        setTimeout(function () {


                            $("#ddlInboxApplication").val($app.WFAppId);
                            $("#txtInboxfromdate").val($app.Fromdt);
                            $("#txtInboxtodate").val($app.Todt);

                            $("#ddlBInboxApplication").val($app.WFAppId);
                            $("#txtBInboxfromdate").val($app.Fromdt);
                            $("#txtBInboxtodate").val($app.Todt);

                            $('#dvTitle').html('<h4>' + 'To DoTasks - ' + $app.WFTitle + '</h4>');
                            $('.btnGobtn_WF').click();
                            $('.WFSingle').click();
                            $(".overlay").hide();

                        }, 300);
                    }
                }

            });
        } catch (e) {


        }
    },
    Reply: function () {
        var GLQuery = "";
        var err = 0;

        if ($("#shiftchangemaster_txtIntReason").val().trim() == '') {
            $app.showAlert("Comments should not be empty", 4);
            $(".overlay").hide();
            err = 1;
            return false;
        }

        if ($app.WFApp_Name == "Purchase Request") {
            if ($app.WFTask_Name == "BM Executive" || $app.WFTask_Name == "BM Manager" || $app.WFTask_Name == "Accounts Executive") {
                if ($('#rbtnNon-BOM-Material').prop('checked')) {
                    if ($app.WFTask_Name == "BM Executive" || $app.WFTask_Name == "BM Manager") {
                        var RowsDateCheck = $("#tblMasterGirdGetUserHistoryListData").dataTable().fnGetNodes();
                        for (i = 0; i < RowsDateCheck.length; i++) {
                            if ($(RowsDateCheck[i]).find(".GLCode").val().trim() == "") {
                                $app.showAlert("GL Code should not be Empty", 4);
                                $(RowsDateCheck[i]).find(".GLCode").focus();
                                err = 1;
                            } else {
                                GLQuery = GLQuery + $(RowsDateCheck[i]).find(".GLCode").val().trim() + '~' + $(RowsDateCheck[i]).find("td:nth-child(1)").html().trim() + '^';
                            }
                        }
                    }
                }
                else if ($('#rbtnNon-BOM-Asset').prop('checked')) {
                    if ($app.WFTask_Name == "Accounts Executive") {
                        var RowsDateCheck = $("#tblMasterGirdAssetitems").dataTable().fnGetNodes();
                        for (i = 0; i < RowsDateCheck.length; i++) {
                            if ($(RowsDateCheck[i]).find(".AssetNo_TB").val().trim() == "" || $(RowsDateCheck[i]).find(".AssetClass_TB").val().trim() == "") {
                                $app.showAlert("Asset No  & Asset Class should not be Empty", 4);
                                $(RowsDateCheck[i]).find(".AssetNo_TB").focus();
                                err = 1;
                            } else {
                                GLQuery = GLQuery + $(RowsDateCheck[i]).find(".AssetNo_TB").val().trim() + '_' + $(RowsDateCheck[i]).find(".AssetClass_TB").val().trim() + '_' + $(RowsDateCheck[i]).find(".SubNo_TB").val().trim() + "~" + $(RowsDateCheck[i]).find("td:nth-child(1)").html().trim() + '^';
                            }
                        }
                        GLQuery = 'Asset*' + $('#ddlIdleAsset').val() + '*' + $('#ddlSecondHandMC').val() + '*' + $('#ddlAssetType').val() + '*' + GLQuery;
                        $('.AReqrd').each(function () {

                            if ($('#' + this.id).val() == 0) {
                                $app.showAlert("Please Select  " + $('#' + this.id).parent().find('label').text().replace('**', '').trim(), 4);
                                $(this).focus();
                                err = 1;
                            }
                        });
                    }

                }
            }
        }

        if ($app.WFApp_Name == "Material Expense Issue" || $app.WFApp_Name == "Material Expense Return") {
            if ($app.WFTask_Name == "BM Executive") {
                var RowsDateCheck = $("#tblMasterGirdGetUserHistoryListData").dataTable().fnGetNodes();
                GLQuery = $app.WFApp_Name + '*';
                for (i = 0; i < RowsDateCheck.length; i++) {
                    if ($(RowsDateCheck[i]).find(".GLCode").val().trim() == "") {
                        $app.showAlert("GL Code should not be Empty", 4);
                        $(RowsDateCheck[i]).find(".GLCode").focus();
                        err = 1;
                    } else {
                        GLQuery = GLQuery + $(RowsDateCheck[i]).find(".GLCode").val().trim() + '~' + $(RowsDateCheck[i]).find("td:nth-child(1)").html().trim() + '^';
                    }
                }

            }
        }

        if ($app.WFApp_Name == "PM SERVICE - INTERNAL SALES") {

            if ($app.WFTask_Name == "PurchasePayment") {
                var RowsDateCheck = $("#tblMasterGirdGetUserHistoryListData").dataTable().fnGetNodes();

                GLQuery = $app.WFApp_Name + '*';
                for (i = 0; i < RowsDateCheck.length; i++) {
                    if ($(RowsDateCheck[i]).find(".BankTransactionID_TB").val() == $(RowsDateCheck[i]).find("td:nth-child(2)").html()) {
                        $app.showAlert("Don't mentioned PID No ,Please mention bank Transaction/UTR No", 4);
                        $(RowsDateCheck[i]).find(".BankTransactionID").focus();
                        err = 1;
                    }
                    if ($(RowsDateCheck[i]).find(".BankTransactionID_TB").val() == "" || $(RowsDateCheck[i]).find(".ContactNo_TB").val() == "") {
                        $app.showAlert("Please mention bank Transaction/UTR No and ContactNo should not be Empty", 4);
                        $(RowsDateCheck[i]).find(".BankTransactionID").focus();
                        err = 1;
                    } else {
                        GLQuery = GLQuery + '_' + $(RowsDateCheck[i]).find(".BankTransactionID_TB").val() + '_' + $(RowsDateCheck[i]).find(".ContactNo_TB").val() + '~' + $masterGrid.SPID + '^';
                    }
                }
            }
            if ($app.WFTask_Name == "Warehouse") {
                if (err == 0) {
                    if (confirm('Are you sure ,from warehouse is ready for dispatch?')) {
                        $masterGrid.SalesNotifications({ PID: $masterGrid.SPID });
                    }
                }
            }

            if ($app.WFTask_Name == "DeliveryControl") {
                var RowsDateCheck = $("#tblMasterGirdGetUserHistoryListData").dataTable().fnGetNodes();

                GLQuery = $app.WFApp_Name + ' DN*';
                for (i = 0; i < RowsDateCheck.length; i++) {
                    if ($(RowsDateCheck[i]).find(".DeliveryControl_TB").val() == "") {
                        $app.showAlert("Please give the DN", 4);
                        $(RowsDateCheck[i]).find(".DeliveryControl_TB").focus();
                        err = 1;
                    } else {
                        GLQuery = GLQuery + '_' + $(RowsDateCheck[i]).find(".DeliveryControl_TB").val() + '~' + $masterGrid.SPID + '^';
                    }
                }
            }
        }

        if ($app.WFApp_Name == "Kaizen Reward") {

            if ($app.WFTask_Name == "Process Owner" || $app.WFTask_Name == "Dept Head" || $app.WFTask_Name == "Co Ordinator-Gemba" || $app.WFTask_Name == "BM Cost Down" || $app.WFTask_Name == "BM Economical") {
                var RowsDateCheck = $("#tblMasterGirdGetKaizenScoring").dataTable().fnGetNodes();
                GLQuery = $app.WFApp_Name + '*';
                if ($app.WFTask_Name == "BM Cost Down") {
                    $('.KReqrd').each(function () {

                        if ($('#txtUOM').val().trim() == "") {
                            $app.showAlert('Please Enter Approved Cost(For BC use only.)', 4);
                            $('#txtUOM').focus();
                            err = 1;
                            $(".overlay").hide();
                            return false;

                        }
                        else {
                            GLQuery = $app.WFApp_Name + '*' + $('#txtUOM').val() + '*';
                            $masterGrid.AppsHeaderUpdate($masterGrid.SPID, GLQuery);
                        }
                    });
                }
                GLQuery = "";
                GLQuery = $app.WFApp_Name + '*';
                for (i = 0; i < RowsDateCheck.length; i++) {

                    if ($(RowsDateCheck[i]).find(".ActualMarks_TB").val().trim() == "") {
                        if ($app.WFTask_Name == "Process Owner" && $(RowsDateCheck[i]).find("td:nth-child(4)").html().trim() != "Dept Head" &&
                            $(RowsDateCheck[i]).find("td:nth-child(4)").html().trim() != "Co Ordinator-Gemba" &&
                            $(RowsDateCheck[i]).find("td:nth-child(4)").html().trim() != "BM Cost Down" &&
                            $(RowsDateCheck[i]).find("td:nth-child(4)").html().trim() != "BM Economical") {
                            $app.showAlert($app.WFTask_Name + " ActualMarks should be given", 4);
                            $(RowsDateCheck[i]).find(".ActualMarks").focus();
                            err = 1;
                        }
                        if ($app.WFTask_Name == "Dept Head" &&
                            $(RowsDateCheck[i]).find("td:nth-child(4)").html().trim() != "Process Owner" &&
                            $(RowsDateCheck[i]).find("td:nth-child(4)").html().trim() != "Co Ordinator-Gemba" &&
                            $(RowsDateCheck[i]).find("td:nth-child(4)").html().trim() != "BM Cost Down" &&
                            $(RowsDateCheck[i]).find("td:nth-child(4)").html().trim() != "BM Economical") {
                            $app.showAlert($app.WFTask_Name + " ActualMarks should be given", 4);
                            $(RowsDateCheck[i]).find(".ActualMarks").focus();
                            err = 1;
                        }
                        if ($app.WFTask_Name == "Co Ordinator-Gemba" &&
                            $(RowsDateCheck[i]).find("td:nth-child(4)").html().trim() != "Process Owner" &&
                            $(RowsDateCheck[i]).find("td:nth-child(4)").html().trim() != "Dept Head" &&
                            $(RowsDateCheck[i]).find("td:nth-child(4)").html().trim() != "BM Cost Down" &&
                            $(RowsDateCheck[i]).find("td:nth-child(4)").html().trim() != "BM Economical") {
                            $app.showAlert($app.WFTask_Name + " ActualMarks should be given", 4);
                            $(RowsDateCheck[i]).find(".ActualMarks").focus();
                            err = 1;
                        }
                        if ($app.WFTask_Name == "BM Cost Down" && $(RowsDateCheck[i]).find("td:nth-child(4)").html().trim() == "BM Cost Down") {
                            $app.showAlert($app.WFTask_Name + " ActualMarks should be given", 4);
                            $(RowsDateCheck[i]).find(".ActualMarks").focus();
                            err = 1;
                        }
                        if ($app.WFTask_Name == "BM Economical" && $(RowsDateCheck[i]).find("td:nth-child(4)").html().trim() == "BM Economical") {
                            $app.showAlert($app.WFTask_Name + " ActualMarks should be given", 4);
                            $(RowsDateCheck[i]).find(".ActualMarks").focus();
                            err = 1;
                        }
                    } else {
                        GLQuery = GLQuery + $(RowsDateCheck[i]).find(".ActualMarks_TB").val().trim() + '~' + $(RowsDateCheck[i]).find("td:nth-child(1)").html().trim() + '^';
                    }
                }
            }


        }


        if (err == 1) {
            return false;
        }

        $(".overlay").show();
        try {


            var Panel = this.tbl;
            var list = [];
            if (Panel == 'BInbox') {

                $('#tblBInbox').find("input:checkbox:checked").each(function () {
                    list.push($(this).val());
                });
            }
            else {

                list.push($masterGrid.SPID);
            }

            $app.AppId = $app.WFAppId;

            $.ajax({
                url: window.location.origin + "/Workflow/Approve",
                data: JSON.stringify({ Approve: "REPLY", Comments: $("#shiftchangemaster_txtIntReason").val(), Ids: list, userId: GLQuery, AppId: $app.AppId, ReplyID: $("#shiftchangemaster_sltQueryTo").val() }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    $app.showAlert("Reply Successfully", 2);
                    $masterGrid.SPID = '';
                },
                error: function (msg) {
                },
                complete: function () {
                    //$app.hideProgressModel();
                    if ($app.ChinaWF == "FINISHED" || $app.ChinaWF == "TODO") {
                        window.top.close();
                    } else {
                        $('.SideBarDisp').addClass('content-wrapper');
                        $('.content-wrapper').removeClass('SideBarDisp');
                        $('.main-sidebar').show();
                        $('#WorkFlow').click();
                        $('#Inbox').click();
                        $(".overlay").hide();
                        setTimeout(function () {


                            $("#ddlInboxApplication").val($app.WFAppId);
                            $("#txtInboxfromdate").val($app.Fromdt);
                            $("#txtInboxtodate").val($app.Todt);

                            $("#ddlBInboxApplication").val($app.WFAppId);
                            $("#txtBInboxfromdate").val($app.Fromdt);
                            $("#txtBInboxtodate").val($app.Todt);

                            $('#dvTitle').html('<h4>' + 'To DoTasks - ' + $app.WFTitle + '</h4>');
                            $('.btnGobtn_WF').click();
                            $('.WFSingle').click();
                            $(".overlay").hide();

                        }, 300);
                    }
                }

            });
        } catch (e) {


        }
    },
    Query: function () {

        var err = 0;


        if ($("#shiftchangemaster_txtIntReason").val().trim() == '') {
            $app.showAlert("Comments should not be empty", 4);
            $(".overlay").hide();
            err = 1;
            return false;
        }


        if ($app.WFApp_Name == "Purchase Request") {
            if ($app.WFTask_Name == "BM Executive" || $app.WFTask_Name == "BM Manager") {
                if ($('#rbtnNon-BOM-Material').prop('checked')) {
                    var RowsDateCheck = $("#tblMasterGirdGetUserHistoryListData").dataTable().fnGetNodes();
                    for (i = 0; i < RowsDateCheck.length; i++) {
                        if ($(RowsDateCheck[i]).find(".GLCode").val().trim() != "") {
                            $app.showAlert("GL Code should be Empty", 4);
                            $(RowsDateCheck[i]).find(".GLCode").focus();
                            err = 1;
                        }
                    }
                }
            }
        }

        if ($app.WFApp_Name == "Material Expense Issue" || $app.WFApp_Name == "Material Expense Return") {
            if ($app.WFTask_Name == "BM Executive") {

                var RowsDateCheck = $("#tblMasterGirdGetUserHistoryListData").dataTable().fnGetNodes();
                for (i = 0; i < RowsDateCheck.length; i++) {
                    if ($(RowsDateCheck[i]).find(".GLCode").val().trim() != "") {
                        $app.showAlert("GL Code should be Empty", 4);
                        $(RowsDateCheck[i]).find(".GLCode").focus();
                        err = 1;
                    }
                }

            }
        }

        if (err == 1) {
            $('.overlay').hide();
            return false;
        }


        try {
            $common.loadReplyID({ id: 'shiftchangemaster_sltQueryTo' });

            $('#btne-SendQuery').removeClass('nodisp');
            $('#btne-SendQuery').addClass('btn btn-success');
            $('#btne-Query').removeClass('btn btn-success');
            $('#btne-Query').addClass('nodisp');

            $('#btne-Approved').removeClass('btn btn-success');
            $('#btne-Approved').addClass('nodisp');

            $('#btne-Reject').removeClass('btn btn-success');
            $('#btne-Reject').addClass('nodisp');


            $('#CSQueryTo').removeClass('nodisp');
            //$('#CSQueryTo').addClass('btn btn-success');




        } catch (e) {


        }
    },
    SendQuery: function () {

        if ($("#shiftchangemaster_sltQueryTo").val() == '0') {

            $app.showAlert("Please select QueryTo ", 4);
            $(".overlay").hide();
            err = 1;
            return false;
        }

        $(".overlay").show();
        try {


            var Panel = this.tbl;
            var list = [];
            if (Panel == 'BInbox') {

                $('#tblBInbox').find("input:checkbox:checked").each(function () {
                    list.push($(this).val());
                });
            }
            else {

                list.push($masterGrid.SPID);
            }


            if ($("#shiftchangemaster_txtIntReason").val().trim() == '') {
                $app.showAlert("Comments should not be empty", 4);
                $(".overlay").hide();
                return false;
            }
            $app.AppId = $app.WFAppId;

            $.ajax({
                url: window.location.origin + "/Workflow/Approve",
                data: JSON.stringify({ Approve: "QUERY", Comments: $("#shiftchangemaster_txtIntReason").val(), Ids: list, userId: 1, AppId: $app.AppId, ReplyID: $("#shiftchangemaster_sltQueryTo").val() }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    $app.showAlert("Query Sent Successfully", 2);
                    $masterGrid.SPID = '';
                },
                error: function (msg) {
                },
                complete: function () {
                    //$app.hideProgressModel();

                    if ($app.ChinaWF == "FINISHED" || $app.ChinaWF == "TODO") {
                        window.top.close();
                    } else {

                        $('.SideBarDisp').addClass('content-wrapper');
                        $('.content-wrapper').removeClass('SideBarDisp');
                        $('.main-sidebar').show();
                        $('#WorkFlow').click();
                        $('#Inbox').click();
                        $(".overlay").hide();

                        setTimeout(function () {


                            $("#ddlInboxApplication").val($app.WFAppId);
                            $("#txtInboxfromdate").val($app.Fromdt);
                            $("#txtInboxtodate").val($app.Todt);

                            $("#ddlBInboxApplication").val($app.WFAppId);
                            $("#txtBInboxfromdate").val($app.Fromdt);
                            $("#txtBInboxtodate").val($app.Todt);

                            $('#dvTitle').html('<h4>' + 'To DoTasks - ' + $app.WFTitle + '</h4>');
                            $('.btnGobtn_WF').click();
                            $('.WFSingle').click();
                            $(".overlay").hide();

                        }, 300);
                    }
                }

            });
        } catch (e) {


        }
    },
    VMFAutopost: function (context) {
        try {
            $(".overlay").show();
            $.ajax({
                type: 'POST',
                url: window.location.origin + '/Application/GetUpdateVMFPost',
                data: JSON.stringify({ "PID": context.PID }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $('#btnPRSearch').click();
                            $app.showAlert("Vendor Code Created successfully", 2);
                            break;
                        case false:
                            $app.showAlert("Error in Vendor Code Creation", 4);
                            break;
                    }

                },
                complete: function () {
                    $(".overlay").hide();
                },
                error: function (xhr, errorType, exception) {
                    $(".overlay").hide();
                }
            });

        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    GetToken: function () {

        try {

            $.ajax({
                url: window.location.origin + "/Application/IProud_GetToken",
                data: null,
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                async: false,
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    $masterGrid.SMSToken = jsonResult.result;
                },
                error: function (msg) {
                },
                complete: function () {

                }

            });
        } catch (e) {


        }
    },
    GenSMS: function (UserID, IProudMsg) {
        $masterGrid.GetToken();

        var err = 0;
        $.ajax({
            url: 'http://iproud.fihmb.com/openapi/v1/Message/Publish',
            data: JSON.stringify({
                "Language": "en-US",
                "Type": "Text",
                "ImageUrl": '',
                "Title": "RSMIPL Shift Change Approval Notice",
                "Content": IProudMsg,
                "IsPushNow": "true",
                "Members": [UserID]
            }),
            dataType: "json",
            contentType: "application/json",
            type: "POST",
            success: function (data, status) {
                return console.log("The returned data", data);
            },
            beforeSend: function (xhr, settings) {
                xhr.setRequestHeader('Authorization', 'Bearer ' + $masterGrid.SMSToken);
            },
            error: function (jqXHR, textStatus, errorThrown) {

                console.log(errorThrown);
                $(".overlay").hide();
            },
            complete: function () {

            }

        });

        //
        //var err = 0;
        //$.ajax({
        //    url: 'http://iproud.fihmb.com/openapi/v1/Message/Publish',
        //    data: JSON.stringify({
        //        "Language":"en-US", 
        //        "Type":"Text",
        //        "ImageUrl": 'https://hrmstos.rsmipl.com/admin-lte/img/fih_logo.png',
        //        "Title": "RSMIPL Shift Change Approval Notice",
        //        "Content": 'Approval for this PID - ' + $masterGrid.SPID + ' has been initiated successfully By RSMIPL INDIA',
        //        "IsPushNow":"true", 
        //        "Members": [UserID]
        //    }),
        //    dataType: "json",
        //    contentType: "application/json",
        //    type: "POST",
        //    success: function(data, status) {
        //        return console.log("The returned data", data);
        //    },
        //    beforeSend: function (xhr, settings) {
        //        xhr.setRequestHeader('Authorization', 'Bearer ' + $masterGrid.SMSToken);
        //    },
        //    error: function (jqXHR, textStatus, errorThrown) {
        //        
        //        console.log(errorThrown);
        //        $(".overlay").hide();
        //    },
        //    complete: function () {

        //    }

        //});



    },
    HideProcess: function () {
        if ($app.PreTabName == "inbox" || $app.PreTabName == "binbox") {
            $('.ApproverUC').show();
            $('#btnBack').hide();
            $('#btnInboxBack').show();
        }
        else {
            $('.ApproverUC').hide();
            $('#btnBack').show();
            $('#btnInboxBack').hide();
        }
        //if ($app.AppId == "32") {
        //    $('#P_ShiftChangeMaster .Reqrd').each(function () { $(this).removeClass('Reqrd'); });
        //}

        $(".overlay").show();
        $('#RequestPage').hide();
        $('#RequestPage').remove();
        $('.BulkProcess').hide();
        $('.ReqSingle').click();

        $('#ApprovePage').show();
        $('.EmpInfo').hide();
        $masterGrid.WFGetHistory();
    },
    RegDownloadData: function (context) {


        //$masterGrid.GetResForm1(context.Empid);

        $.ajax({
            type: 'GET',
            url: window.location.origin + '/Master/RegDownloadDOC',
            data: { file: context.filename, PID: context.PID },
            success: function (data) {
                $app.CheckSessionExpired(data);

                window.location = window.location.origin + '/Master/RegDownloadDOC'
                //window.open('/Master/DownloadDOC', "_blank");

            },
            complete: function () {

            }
        });
    },
    RegDownloadForm: function (context) {


        $masterGrid.GetResForm1(context.Empid);
        //
        //$.ajax({
        //    type: 'GET',
        //    url: window.location.origin + '/Master/RegDownloadDOC',
        //    data: { file: context.filename, PID: context.PID },
        //    success: function (data) {
        //        $app.CheckSessionExpired(data);

        //        window.location = window.location.origin + '/Master/RegDownloadDOC'
        //        window.open('/Master/DownloadDOC', "_blank");

        //    },
        //    complete: function () {

        //    }
        //});
    },
    GetApproverDetails: function (list) {
        try {
            $(".overlay").show();
            setTimeout(function () {
            $.ajax({
                url: window.location.origin + '/workflow/PIDDetails',
                data: JSON.stringify({ PID: list }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                async: false,
                success: function (jsonResult) {
                    $masterGrid.ApoverDetails = JSON.parse(jsonResult.result.Data.result);
                },
                complete: function () {

                }

            });
            }, 20);
        } catch (e) {
            console.log(e.message);
            $(".overlay").hide();

        }
    },
    UpdateHandover: function (ID, Query) {

        $.ajax({
            url: window.location.origin + '/Workflow/HandoverUpdate',
            data: JSON.stringify({ "PID": ID, "strQuery": Query }),
            dataType: "json",
            contentType: "application/json",
            async: false,
            type: "POST",
            success: function (jsonResult) {

                $app.CheckSessionExpired(jsonResult);
            },
            complete: function () {

            },
            error: function () {
            }
        });
    },
    GetHandover: function (ID) {
        $.ajax({
            url: window.location.origin + '/Workflow/HandoverData',
            data: JSON.stringify({ "PID": ID }),
            dataType: "json",
            contentType: "application/json",
            async: false,
            type: "POST",
            success: function (jsonResult) {
                $app.CheckSessionExpired(jsonResult);

                var results_Data1 = JSON.parse(jsonResult.result[0]);
                $masterGrid.LoadHeaderData(results_Data1[0]);


                //$.each(results, function (index, data) {
                //    

                //    console.log(data);

                //});


            },
            complete: function () {

            },
            error: function () {
            }
        });
    },
    getEmpInfo: function GetEmpInfo(EmpID, id, CType) {


        var LeaveName = [];
        var row = "";


        if (CType != "") {

            $.ajax({
                type: 'GET',
                url: window.location.origin + '/Application/GetUserInformation',
                data: { "Empid": EmpID, "Type": CType },
                async: false,
                success: function (jsonResult) {





                    if ($app.WFSingle == "No") {

                        if (CType.indexOf("Validate") > -1) {

                            var ISValid = JSON.parse(jsonResult.result[0]);



                            if (ISValid[0].Employee == "false") {
                                $app.showAlert("please enter valid employee id.", 4);
                                $("#RequestPage").hide();
                                $(".btn btn-success submit").hide();
                                return false;
                            }
                            else if (ISValid[0].Employee == "AlREADY") {

                                $app.showAlert("This user already applied.", 4);
                                $("#RequestPage").hide();
                                $(".btn btn-success submit").hide();
                                return false;
                            }
                            else if (ISValid[0].Employee.indexOf("Apply-") > -1) {

                                if (ISValid[0].Employee.indexOf("EmpResignation") > -1) {
                                    if (ISValid[0].Employee.indexOf("-Inprocess") > -1) {
                                        $app.showAlert("Resignation form approval is work in progress", 4);
                                    }
                                    else {
                                        $app.showAlert("Resignation form yet to Apply.", 4);
                                    }

                                }
                                else if (ISValid[0].Employee.indexOf("ResignationHandOver") > -1) {
                                    if (ISValid[0].Employee.indexOf("-Inprocess") > -1) {
                                        $app.showAlert("Resignation HandOver form approval is work in progress", 4);
                                    }
                                    else {
                                        $app.showAlert("Resignation HandOver form yet to Apply.", 4);
                                    }

                                }
                                //$app.showAlert("First Apply " + ISValid[0].Employee.replace("Apply-","") + " ", 4);
                                $("#RequestPage").hide();
                                $(".btn btn-success submit").hide();
                                return false;

                            }
                            else {
                                $("#RequestPage").show();
                                $(".btn btn-success submit").show();
                            }
                        }
                    }


                    //Information about Employee
                    var info = JSON.parse(jsonResult.result[0]);



                    $.each(info, function (index, Master) {


                        for (var key in Master) {

                            if (CType == "EMP" || CType == "REG" || CType == "REGExit" || CType == "REGHand" || CType == "REGDetails" || CType == "REGExitDetails") {

                                if (CType == "REGDetails" && key == "Notice Period Days") {
                                    $masterGrid.Not_Day = Master[key];
                                }

                                row = row + "<div class='form-group col-md-3 col-md-offset-3'><label>" + key + "<label></label></label><div id =" + key + ">" + Master[key] + "</div></div>";


                            }
                            if (CType == "Exit" || CType == "WORKING_DEPT" || CType == "IT_DEPT" || CType == "GENERAL_ADMIN" || CType == "BU" || CType == "FINANCE" || CType == "HR_ADMIN" || CType == "INTERNAL_SECURITY" || CType == "HR_WAGE_ADMIN" || CType == "HR") {

                                row = row + "<div class='form-group col-md-3 col-md-offset-3'><label class='control-label'>" + key.replace(/\_/g, ' ') + " <label style='color:red'>*</label></label>";

                                var strID = key.trim();



                                var valData = Master[key];

                                var valNew = valData.split(',');


                                for (i = 0; i < valNew.length; i++) {

                                    var strID1 = valNew[i].replace(/\s/g, '');


                                    row = row + "<div class='text-left' id='dvstr" + strID1 + "'>";
                                    row = row + "<input id='rbtn" + strID1 + "' type='radio' class='Category' name='" + key + "'  value='" + valNew[i] + "'>";
                                    row = row + "<label for=" + key + ">" + valNew[i] + "</label>";
                                    row = row + "</div>";
                                }
                                row = row + "</div>";

                            }

                        }

                    });

                    if (CType == "REG") {

                        row = row + "<div class='form-group col-md-3 col-md-offset-3'>";
                        row = row + "<label>PerfferredLastWorking date.<label style='color:red'>*</label></label>";
                        row = row + "<div class='input-group'>";
                        row = row + "<input id='txtPerfferredLastWorkingRDate' autocomplete='off' type='text'  class='form-control daterangepicker_Single Reqrd' data-inputmask=''alias': 'dd/mm/yyyy'' data-mask=''>";
                        row = row + "<div class='input-group-append'>";
                        row = row + "<span class='input-group-text'><i class='fa fa-calendar'></i></span>";
                        row = row + "</div>";
                        row = row + "</div>";
                        row = row + "</div>";


                        row = row + "<div class='form-group col-md-3 col-md-offset-3'>";
                        row = row + "<label>Reason for Resignation<label style='color: red'>*</label></label>";
                        row = row + "<select id='ddlRegReason' class='form-control S2Opt Reqrd'></select>";
                        row = row + "</div>";

                        row = row + "<div class='form-group col-md-3 col-md-offset-3 nodisp'>";
                        row = row + "<label>Reason for Resignation<label style='color:red'>*</label></label>";
                        row = row + "<div class='input-group'>";
                        row = row + "<textarea id='txtReason' placeholder='Enter the Reason'   class='form-control' rows='3'> </textarea>";
                        row = row + "</div>";
                        row = row + "</div>";


                    }
                    if (CType == "REGExit") {

                        row = row + "<div class='form-group col-md-3 col-md-offset-3'>";
                        row = row + "<label>Personal phone No <label style='color:red'>*</label></label>";
                        row = row + "<div class='input-group'>";
                        row = row + "<input class='form-control Reqrd' id='txtPersonalphoneNo'  onchange='return $validator.CheckMobilNo(this.id);'   maxlength='10' type='text' placeholder='phone No'>";
                        row = row + "</div>";
                        row = row + "</div>";

                        row = row + "<div class='form-group col-md-3 col-md-offset-3'>";
                        row = row + "<label>Contact Address After Resignation  <label style='color:red'>*</label></label>";
                        row = row + "<div class='input-group'>";
                        row = row + "<textarea id='txtContactAddressAfterResignation' placeholder='Enter the Contact Address'  class='form-control Reqrd' rows='3'> </textarea>";
                        row = row + "</div>";
                        row = row + "</div>";

                    }

                    if (CType == "Exit") {

                        row = row + "<div class='form-group col-md-3 col-md-offset-3'>";
                        row = row + "<label>Others</label>";
                        row = row + "<div class='input-group'>";
                        row = row + "<textarea id='txtOthers' placeholder='Enter the Others'  class='form-control' rows='3'> </textarea>";
                        row = row + "</div>";
                        row = row + "</div>";

                    }
                    if (CType == "IT_DEPT") {

                        row = row + "<div class='form-group col-md-3 col-md-offset-3'>";
                        row = row + "<label>Others</label>";
                        row = row + "<div class='input-group'>";
                        row = row + "<textarea id='txtOthers' placeholder='Enter the Others'  class='form-control Reqrd' rows='3'> </textarea>";
                        row = row + "</div>";
                        row = row + "</div>";
                    }
                    else if (CType == "HR_EXIT_Interview") {

                        row = row + "<div class='form-group col-md-3 col-md-offset-3'>";
                        row = row + "<label>Reason for Resignation <label style='color:red'>*</label></label>";
                        row = row + "<div class='input-group'>";
                        row = row + "<input class='form-control Reqrd' id='txtReason_for_Resignation' type='text'  placeholder='Reason for Resignation'>";
                        row = row + "</div>";
                        row = row + "</div>";

                        row = row + "<div class='form-group col-md-3 col-md-offset-3'>";
                        row = row + "<label>Present CTC <label style='color:red'>*</label></label>";
                        row = row + "<div class='input-group'>";
                        row = row + "<input class='form-control Reqrd' id='txtPresent_CTC' type='text'  placeholder='Present CTC'>";
                        row = row + "</div>";
                        row = row + "</div>";

                        row = row + "<div class='form-group col-md-3 col-md-offset-3'>";
                        row = row + "<label>Offer Company<label style='color:red'>*</label></label>";
                        row = row + "<div class='input-group'>";
                        row = row + "<input class='form-control Reqrd' id='txtOffer_Company' type='text'  placeholder='Offer Company'>";
                        row = row + "</div>";
                        row = row + "</div>";

                        row = row + "<div class='form-group col-md-3 col-md-offset-3'>";
                        row = row + "<label>Hike %<label style='color:red'>*</label></label>";
                        row = row + "<div class='input-group'>";
                        row = row + "<input class='form-control Reqrd' id='txtHike_Percentage' type='text'  placeholder='Hike %'>";
                        row = row + "</div>";
                        row = row + "</div>";

                        row = row + "<div class='form-group col-md-3 col-md-offset-3'>";
                        row = row + "<label>Previous Company<label style='color:red'>*</label></label>";
                        row = row + "<div class='input-group'>";
                        row = row + "<input class='form-control Reqrd' id='txtPrevious_Company' type='text'  placeholder='Previous Company'>";
                        row = row + "</div>";
                        row = row + "</div>";

                        row = row + "<div class='form-group col-md-3 col-md-offset-3'>";
                        row = row + "<label>Overall Experience<label style='color:red'>*</label></label>";
                        row = row + "<div class='input-group'>";
                        row = row + "<input class='form-control Reqrd' id='txtOverall_Experience' type='text'  placeholder='Overall Experience'>";
                        row = row + "</div>";
                        row = row + "</div>";

                        row = row + "<div class='form-group col-md-3 col-md-offset-3'>";
                        row = row + "<label>Contact No<label style='color:red'>*</label></label>";
                        row = row + "<div class='input-group'>";
                        row = row + "<input class='form-control Reqrd' id='txtContact_No' type='text' onchange='return $validator.CheckMobilNo(this.id);'  maxlength='10' placeholder='Contact No'>";
                        row = row + "</div>";
                        row = row + "</div>";



                        row = row + "<div class='form-group col-md-3 col-md-offset-3'>";
                        row = row + "<label>Remarks<label style='color:red'>*</label></label>";
                        row = row + "<div class='input-group'>";
                        row = row + "<textarea id='txtRemarks' placeholder='Remarks' class='form-control Reqrd' rows='3'> </textarea>";
                        row = row + "</div>";
                        row = row + "</div>";

                    }

                    //if (CType == "INTERNAL_SECURITY") {

                    //    row = row + "<div class='form-group col-md-3 col-md-offset-3'>";
                    //    row = row + "<label>Remark </label>";
                    //    row = row + "<div class='input-group'>";
                    //    row = row + "<textarea id='txtInternalSecurityRemark' placeholder='Enter the Remark'  class='form-control Reqrd' rows='3'> </textarea>";
                    //    row = row + "</div>";
                    //    row = row + "</div>";
                    //}

                    $("#" + id).html(row);



                },
                error: function (xhr, ajaxOptions, thrownError) {
                },
                complete: function () {

                    // alert($masterGrid.Not_Day);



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



                }
            });
        }
        else {
            if (id == "HR-AdminDetailsInfo") {



                row = row + "<div class='form-group col-md-3 col-md-offset-3'>";
                row = row + "<label>Notice period applicable<label style='color: red'>*</label></label>";
                row = row + "<select id='ddlNoticePeriodApplicable' class='form-control S2Opt Reqrd'><option value='0'>--Select--</option><option value='1'>YES</option><option value='2'>NO</option> </select>";
                row = row + "</div>";

                row = row + "<div class='form-group col-md-3 col-md-offset-3'>";
                row = row + "<label>Total days <label style='color:red'>*</label></label>";
                row = row + "<div class='input-group'>";
                row = row + "<input class='form-control Reqrd' id='txtTotalDays'  onkeypress='return $validator.IsNumeric(event, this.id);' maxlength='2' type='text' placeholder='Total Days'>";
                row = row + "</div>";
                row = row + "</div>";


                row = row + "<div class='form-group col-md-3 col-md-offset-3'>";
                row = row + "<label>EarnLeave as on day<label style='color:red'>*</label></label>";
                row = row + "<div class='input-group'>";
                row = row + "<input id='txtEarnLeave_as_on_day' type='text' autocomplete='off'  class='form-control daterangepicker_Single Reqrd' data-inputmask=''alias': 'dd/mm/yyyy'' data-mask=''>";
                row = row + "<div class='input-group-append'>";
                row = row + "<span class='input-group-text'><i class='fa fa-calendar'></i></span>";
                row = row + "</div>";
                row = row + "</div>";
                row = row + "</div>";

                row = row + "<div class='form-group col-md-3 col-md-offset-3'>";
                row = row + "<label>No.of.working days notice periord <label style='color:red'>*</label></label>";
                row = row + "<div class='input-group'>";
                row = row + "<input class='form-control Reqrd' id='txtNo_of_working_days' type='text' onkeypress='return $validator.IsNumeric(event, this.id);' maxlength='2' placeholder='No.of.working days notice periord'>";
                row = row + "</div>";
                row = row + "</div>";

                row = row + "<div class='form-group col-md-3 col-md-offset-3'>";
                row = row + "<label>Earned leave adjustment days<label style='color:red'>*</label></label>";
                row = row + "<div class='input-group'>";
                row = row + "<input class='form-control Reqrd' id='txtEarned_leave_adjustment' type='text' onkeypress='return $validator.IsNumeric(event, this.id);' maxlength='2' placeholder='Earned leave adjustment days'>";
                row = row + "</div>";
                row = row + "</div>";

                row = row + "<div class='form-group col-md-3 col-md-offset-3'>";
                row = row + "<label>Need to pay for day<label style='color:red'>*</label></label>";
                row = row + "<div class='input-group'>";
                row = row + "<input class='form-control Reqrd' id='txtNeed_to_pay'  type='text' onkeypress='return $validator.IsNumeric(event, this.id);' maxlength='2' placeholder='Need to pay for day'>";
                row = row + "</div>";
                row = row + "</div>";

            }





            //if (id == "DeactivationStatusInfo") {

            //    row = row + "<div class='form-group col-md-3 col-md-offset-3'>";
            //    row = row + "<label>Remark </label>";
            //    row = row + "<div class='input-group'>";
            //    row = row + "<textarea id='txtDeactivation_Remark' placeholder='Enter the Remark'  class='form-control Reqrd' rows='3'> </textarea>";
            //    row = row + "</div>";
            //    row = row + "</div>";

            //}

            $("#" + id).html(row);
        }



    },
    getEmpPhoto: function (value, ID) {


        $.ajax({
            type: 'GET',
            url: window.location.origin + '/Master/GetEmpPhoto',
            data: { "employeeid": value },
            async: false,
            success: function (jsonResult) {

                // var Picvalue = '@Request.RequestContext.HttpContext.Session["EmpPhoto"]';
                //$('#imgEmpPhoto').attr("src", jsonResult.result[0]);

                //<img src='~/admin-lte/img/user2-160x160.jpg' id='imgEmpPhoto' class='img-circle elevation-2' alt='User Image'>
                // $('#' + ID).html("ghfhgfhfghfg");




                $('#' + ID).html("<div class='user-panel'><div class='image'><img src=" + jsonResult.result[0] + " id='imgEmpPhoto' class='img-circle elevation-1' alt='User Image'> </div></div>");

            }
        })
    },
    GetResForm: function (EmpID) {



        $.ajax({
            url: window.location.origin + "/Master/GetEmployeeResgnation_Form",
            data: JSON.stringify({ userId: EmpID }),
            dataType: "json",
            contentType: "application/json",
            type: "GET",
            success: function (jsonResult) {
                //$app.CheckSessionExpired(jsonResult);

                // var results = JSON.parse(jsonResult.result[0]);
                // $masterGrid.GenResForm(jsonResult);

                window.location = window.location.origin + '/Master/GetEmployeeResgnation_Form'

                //switch (jsonResult.Status) {
                //    case true:
                //        var gridObject = [];
                //        var gridObjectData = [];
                //        var results = JSON.parse(jsonResult.result[0]);  //JSON.parse(jsonResult.result);
                //        var results_Data = JSON.parse(jsonResult.result[1]);




                //}
            },
            error: function (jqXHR, textStatus, errorThrown) {

                console.log(errorThrown);
                $(".overlay").hide();
            },
            complete: function () {
            }
        });


    },
    GetResForm1: function (EmpID) {



        $.ajax({
            type: 'GET',
            url: window.location.origin + '/Master/GetEmployeeResgnation_Form',
            data: { "userId": EmpID },
            success: function (data) {
                //$app.CheckSessionExpired(jsonResult);

                // var results = JSON.parse(jsonResult.result[0]);
                // $masterGrid.GenResForm(jsonResult);

                window.location = window.location.origin + '/Master/GetEmployeeResgnation_Form'

                //switch (jsonResult.Status) {
                //    case true:
                //        var gridObject = [];
                //        var gridObjectData = [];
                //        var results = JSON.parse(jsonResult.result[0]);  //JSON.parse(jsonResult.result);
                //        var results_Data = JSON.parse(jsonResult.result[1]);
                //}
            },
            error: function (jqXHR, textStatus, errorThrown) {

                console.log(errorThrown);
                $(".overlay").hide();
            },
            complete: function () {
            }
        });


    },
    GenResForm: function (context) {


        var results = JSON.parse(context.result[0])
        var results1 = JSON.parse(context.result[1])

        if (results.length > 0) {

            var columnsIn = results[0];

            var strResult = "<thead class='thead-dark'>";
            var loop = 1;
            for (var key in columnsIn) {

                if (loop == 1) {

                    strResult = strResult + "<tr>";

                }
                strResult = strResult + "<th scope='col'>" + key + "</th>";
                strResult = strResult + "<td >" + columnsIn[key] + "</td>";

                if (loop == 4) {
                    strResult = strResult + "</tr>";
                    loop = 0;
                }

                loop++;

            }
            strResult = strResult + " </thead>";


            //var loop = 1;
            //strResult = strResult + "<tbody>";
            //for (var key in columnsIn) {
            //    if (loop == 1) {
            //        strResult = strResult + "<tr>";
            //        if (loop == 4) {
            //            strResult = strResult + "</tr>";
            //            loop = 1;
            //        }
            //    }
            //    strResult = strResult + "<td >" + columnsIn[key] + "</td>";
            //    loop++;
            //}

            //strResult = strResult + " </tbody>";

        }

        $("#Grid").html(strResult);



    },
    HanoverValidation: function HanoverValidation() {



        var Error = 0;
        var Query = '';
        var Col = '';
        var ValueCol = '';

        if ($masterGrid.ApoverDetails[0].CTaskName.toUpperCase() == "WORKING_DEPT" || $masterGrid.ApoverDetails[0].CTaskName.toUpperCase() == " HEADOFDEPID") {
            $masterGrid.ApoverDetails[0].CTaskName = "WORKING_DEPT";
            $masterGrid.ISHanover = 1;

        }
        else if ($masterGrid.ApoverDetails[0].CTaskName.toUpperCase() == "IT_DEPT") {

            $masterGrid.ISHanover = 1;

            $("#DeactivationStatusInfo :input").each(function () {

                if (this.id.indexOf("txt") >= 0) {

                    if (Col == "") {
                        Col = this.id.replace('txt', '').trim()
                        ValueCol = $(this).val();
                        Query = "[" + Col + "] = '" + ValueCol + "'"

                    } else {
                        Col = this.id.replace('txt', '').trim()
                        ValueCol = $(this).val();
                        Query = Query + ",[" + Col + "] = '" + ValueCol + "'"
                    }
                }

            });

            if (Error > 0) {

                $app.showAlert("Please select IT- Department all Details ", 4);
                $('.overlay').hide();
                return false;
            }

        }
        else if ($masterGrid.ApoverDetails[0].CTaskName.toUpperCase() == "GENERAL_ADMIN") {

            $masterGrid.ISHanover = 1;

        }
        else if ($masterGrid.ApoverDetails[0].CTaskName.toUpperCase() == "BU") {

            $masterGrid.ISHanover = 1;

        }
        else if ($masterGrid.ApoverDetails[0].CTaskName.toUpperCase() == "FINANCE") {

            $masterGrid.ISHanover = 1;

        }
        else if ($masterGrid.ApoverDetails[0].CTaskName.toUpperCase() == "HR_ADMIN") {

            $masterGrid.ISHanover = 1;

        }
        else if ($masterGrid.ApoverDetails[0].CTaskName.toUpperCase() == "INTERNAL_SECURITY") {

            $masterGrid.ISHanover = 1;

        }
        else if ($masterGrid.ApoverDetails[0].CTaskName.toUpperCase() == "HR_WAGE_ADMIN") {

            $masterGrid.ISHanover = 1;

        }
        else if ($masterGrid.ApoverDetails[0].CTaskName.toUpperCase() == "HR") {

            $masterGrid.ISHanover = 1;

        }

        if ($masterGrid.ISHanover == 1) {
            $("#" + $masterGrid.ApoverDetails[0].CTaskName.toUpperCase() + "_INFO :input").each(function () {

                if (this.id != '') {

                    if (this.id.indexOf("rbtn") >= 0) {

                        if (Col.indexOf(this.name) < 0) {

                            var strcont = 0;
                            $("input[name='" + this.name + "']").each(function () {
                                if ($(this).prop("checked")) {
                                    strcont++;

                                    if (Col == "") {
                                        Col = this.name
                                        ValueCol = $(this).val()
                                        Query = "[" + Col + "] = '" + ValueCol + "'"

                                    } else {
                                        Col = this.name
                                        ValueCol = $(this).val();
                                        Query = Query + ",[" + Col + "] = '" + ValueCol + "'"

                                    }
                                }

                            });

                            if (strcont == 0) {
                                Error++;
                                strcont = 0;
                            }
                        }

                    }
                    if (this.id.indexOf("txt") >= 0) {

                        if (Col == "") {
                            Col = this.id.replace('txt', '').trim()
                            ValueCol = $(this).val();
                            Query = "[" + Col + "] = '" + ValueCol + "'"

                        } else {
                            Col = this.id.replace('txt', '').trim()
                            ValueCol = $(this).val();
                            Query = Query + ",[" + Col + "] = '" + ValueCol + "'"
                        }
                    }
                }
            });


            if (Error > 0) {


                $app.showAlert("Please select " + $masterGrid.ApoverDetails[0].CTaskName.toUpperCase() + " all Details ", 4);
                $('.overlay').hide();
                return false;
            }
            else {


                Query = "update EmpResignationHandOver set " + Query + " where Pid =" + $masterGrid.SPID + "";
                $masterGrid.Query = Query;
                return true;
            }
        }
        else {


            Query = "update EmpResignationHandOver set " + Query + " where Pid =" + $masterGrid.SPID + "";
            $masterGrid.Query = Query;
            return true;
        }


        //if (parseInt($masterGrid.ApoverDetails[0].CTID) == 13) {

        //     $("#InternalSecurityInfo :input").each(function () {


        //         if (this.id != '') {

        //             if (this.id.indexOf("rbtn") >= 0) {

        //                 if (Col.indexOf(this.name) < 0) {

        //                     var strcont = 0;
        //                     $("input[name='" + this.name + "']").each(function () {

        //                         if ($(this).prop("checked")) {

        //                             strcont++;

        //                             if (Col == "") {
        //                                 Col = this.name
        //                                 ValueCol = $(this).val()
        //                                 Query = "[" + Col + "] = '" + ValueCol + "'"

        //                             } else {
        //                                 Col = this.name
        //                                 ValueCol = $(this).val();
        //                                 Query = Query + ",[" + Col + "] = '" + ValueCol + "'"

        //                             }
        //                         }

        //                     });

        //                     if (strcont == 0) {
        //                         Error++;
        //                         strcont = 0;
        //                     }
        //                 }

        //             }
        //             if (this.id.indexOf("txt") >= 0) {

        //                 if (Col == "") {
        //                     Col = this.id.replace('txt', '').trim()
        //                     ValueCol = $(this).val();
        //                     Query = "[" + Col + "] = '" + ValueCol + "'"

        //                 } else {
        //                     Col = this.id.replace('txt', '').trim()
        //                     ValueCol = $(this).val();
        //                     Query = Query + ",[" + Col + "] = '" + ValueCol + "'"
        //                 }
        //             }
        //         }
        //     });

        //     if (Error > 0) {


        //         $app.showAlert("Please select Internal Security Info all Details ", 4);
        //         $('.overlay').hide();
        //         return false;
        //     }

        // }





    },
    ResignationValidation: function ResignationValidation() {

        var Error = 0;
        var Query = '';
        var Col = '';
        var ValueCol = '';

        if ($masterGrid.ApoverDetails[0].CTaskName.toUpperCase() == "HR_ADMIN_HEAD") {

            $masterGrid.ISHanover = 1;

            $("#HR_EXIT_Interview_Details_INFO :input").each(function () {


                if (this.id.indexOf("txt") >= 0) {

                    if (Col == "") {
                        Col = this.id.replace('txt', '').trim()
                        ValueCol = $(this).val();
                        Query = "[" + Col + "] = '" + ValueCol + "'"

                    } else {
                        Col = this.id.replace('txt', '').trim()
                        ValueCol = $(this).val();
                        Query = Query + ",[" + Col + "] = '" + ValueCol + "'"
                    }
                }



            });
            Query = "update workflow.dbo.EmpResignation set " + Query + " where Pid =" + $masterGrid.SPID + "";
            Query = Query.replace('Hike_Percentage', 'Hike').trim()
            $masterGrid.Query = Query;
            return true;


        }
        else {
            return true;
        }






    },
    GetResignation: function (ID) {
        $.ajax({
            url: window.location.origin + '/Workflow/ResignationData',
            data: JSON.stringify({ "PID": ID }),
            dataType: "json",
            contentType: "application/json",
            async: false,
            type: "POST",
            success: function (jsonResult) {
                $app.CheckSessionExpired(jsonResult);

                var results_Data1 = JSON.parse(jsonResult.result[0]);
                $masterGrid.LoadHeaderData(results_Data1[0]);


                //$.each(results, function (index, data) {
                //    

                //    console.log(data);

                //});


            },
            complete: function () {

            },
            error: function () {
            }
        });
    },
    CommonDownloadForm: function (context) {

        alert(context.Empid);
        //$masterGrid.GetResForm1(context.Empid);
        //
        //$.ajax({
        //    type: 'GET',
        //    url: window.location.origin + '/Master/RegDownloadDOC',
        //    data: { file: context.filename, PID: context.PID },
        //    success: function (data) {
        //        $app.CheckSessionExpired(data);

        //        window.location = window.location.origin + '/Master/RegDownloadDOC'
        //        window.open('/Master/DownloadDOC', "_blank");

        //    },
        //    complete: function () {

        //    }
        //});
    },

    SSO: function () {
        // $app.showAlert(window.location.href.indexOf('iProud'), 4);  //Iproud
    var str = window.location.href;
    var res1 = str.split("#");
    var res = res1[1].split("/");    

    if (window.location.href.indexOf('SSO') >= 0 && ($masterGrid.ClkIcon != res[0])) 
    {
        $.ajax({

            type: 'GET',
            url: window.location.origin + "/Home/UserInfo",
            data: { "Url": window.location.href },
            async: false,
            success: function (data) {
                if (data.result != "Access denied") {
                    $('[id*="Empid"]').val(data.result);
                } else {
                    $app.showAlert('Access denied', 4);
                    $('.wrapper').html('');
                    setTimeout(function () {
                        window.close();
                    }, 3000);
                }
                $masterGrid.ClkIcon = res[0];
                // $app.showAlert(data.result, 4);  //Iproud
            },
            error: function (xhr, ajaxOptions, thrownError) {
                $app.showAlert('Error ', 4);
            },
            complete: function () {
                  
            }
        });

        //hide Panel
        $('#accordion .Cpanel').each(function () {
            if ($(this).attr('href') != "#" + res[1]) {
                $($(this).attr('href')).parent().hide();                  
            }
            else {
                $($(this).attr('href')).parent().show();
            }
        });
        $('.Emp').hide();
        $('#logout').hide();
        $('.dropdown').hide();  //Iproud
        $('#home').remove();  //Iproud
        $('.OMISUI').remove();  //Iproud            
        //$app.showAlert('Access denied12', 4);
        $('.content-header').hide();
        setTimeout(function () {
            $('#' + res[1]).parent().find('.Cpanel').click(); //Iproud
            $('#btn' + res[1].replace('P_', '')).click();  //Iproud          

        }, 100);

    }
}


}