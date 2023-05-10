$FormMasterGrid = {

    gridObject: '',
    gridData: '',
    gridColKey: '',
    gridColValue: 0,
    tbl: '',
    gridData1: '',
    //renderViews
    createTable: function (context, tblName) {
        
        if ($app.MenuId == "profile") {
            if ($FormMasterGrid.tbl == "") {
                $FormMasterGrid.tbl = "1";

            } else if ($FormMasterGrid.tbl == "1") {
                $FormMasterGrid.tbl = "2";

            } else if ($FormMasterGrid.tbl == "2") {
                $FormMasterGrid.tbl = "3";

            } else if ($FormMasterGrid.tbl == "3") {
                $FormMasterGrid.tbl = "4";
            }
            else if ($FormMasterGrid.tbl == "4") {
                $FormMasterGrid.tbl = "5";
            }



        } else {
            $FormMasterGrid.tbl = tblName;
            //$app.MenuId = "";
        }

        var grid = '<table id="tblMasterGird' + $FormMasterGrid.tbl + '" class="table table-responsive table-striped table-hover table-condensed userTablehand dataTable no-footer" style="width: 100% !important;color: black;overflow-x: auto;overflow-y: hidden;">'
        grid = grid + '<thead><tr>'
        for (var cnt = 0; cnt < context.length; cnt++) {
            if (cnt == 0) {
                $FormMasterGrid.gridColKey = context[cnt].GridColHeader;
            }
            var Headertext = context[cnt].GridColHeader.toUpperCase() == "ISACTIVE" ? "Status" : context[cnt].GridColHeader;
            if (Headertext.length > 4 && $app.MenuId.indexOf("Excel_") < 0 && $app.MenuId.indexOf("MasterReport") < 0 && $app.MenuId.indexOf("MasterModifyHistory") < 0 && $app.MenuId.indexOf("profile") < 0) {
                if (Headertext.indexOf("Name") >= 0) {
                    Headertext = Headertext.replace("Name", " Name");
                }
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
    createFormMasterGrid: function () {

        $FormMasterGrid.FormMasterGridObject();
        var modelContent = $FormMasterGrid.createTable($FormMasterGrid.gridObject);
        $('#dvTable').html('');
        $('#dvTable').html(modelContent);
        //$('#lblselectedmenuTitle').text($app.MenuName);
        $('#MPtitle').html('<h2>' + $('#' + $app.MenuId).html() + '</h2>');
        $FormMasterGrid.LoadFormMasterGrid($FormMasterGrid.gridObject);
    },
    FormMasterGridObject: function () {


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
                        $FormMasterGrid.gridObject = jsonResult.result[0];
                        $FormMasterGrid.gridData = JSON.parse(jsonResult.result[1]);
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
    LoadFormMasterGrid: function (context) {
        
        var columnsValue = [];
        var columnDef = [];
        for (var cnt = 0; cnt < context.length; cnt++) {

            if (context[cnt].GridColHeader == "Action")
                columnsValue.push({ "data": null });
            else
                columnsValue.push({ "data": context[cnt].GridColHeader });
            if (context[cnt].GridcssClass == 'nodisp') {
                columnDef.push({ "aTargets": [cnt], "sClass": context[cnt].GridcssClass, "bSearchable": false }); //for id column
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
                                    $FormMasterGrid.EditMasterData(oData);
                                    return false;
                                });
                                //c.button();
                                //c.on('click', function () {
                                //    if (confirm('Are you sure ,do you want to delete?')) {
                                //        //  $FormMasterGrid.DeleteMasterData({ Id: oData.id });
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
        var dtClientList = $('#tblMasterGird' + $FormMasterGrid.tbl).DataTable({
            "autoWidth": false,
            "bJQueryUI": true,
            'bLengthChange': true,
            'pagingType': "full_numbers",
            'bFilter': false,
            'bPaginate': true,
            'sPaginationType': 'full',
            'sDom': 'lBfrtip',
            'bAutoWidth': false,
            columns: columnsValue,
            "aoColumnDefs": columnDef,
            "aLengthMenu": [[10, 25, 50, 100, -1], [10, 25, 50, 100, "All"]],
            "iDisplayLength": 10,
            "aaData": $FormMasterGrid.gridData,
            "buttons": [{
                text: ' Excel',
                extend: "excel",
                className: 'btn btn-primary pull-right icon fa fa-download',
                filename: 'Data'//$app.MenuName.trim()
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
            //        data: $FormMasterGrid.gridData,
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
                $('#tblMasterGird' + $FormMasterGrid.tbl + ' tfoot th').each(function () {
                    
                    var title = $(this).text();
                    if (title != "Action") {
                        if (title.indexOf("Date") > -1) {
                            $(this).html('<input type="date" class="From Date" style="width: 70%;font-size: x-small" /><input type="date" class="To Date" style="width: 70%;font-size: x-small" /><button class="btnSearch ' + col + '"><i class="icon fa fa-filter" aria-hidden="true"></i></button>');
                        } else {
                            $(this).html('<input type="text" style="width: 100%;font-size: x-small" placeholder="Search ' + title + '" />');
                        }
                    } else {
                        $(this).html('');
                    }

                    col++;
                });



                // DataTable
                var table = $('#tblMasterGird' + $FormMasterGrid.tbl).DataTable();
                // Apply the search
                table.columns().every(function () {
                    var that = this;
                    var Col = $(this.footer()).find('input').attr('class');
                    if (typeof Col == "undefined") {
                        Col = "";
                    }
                    if (Col.indexOf("Date") < 0) {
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
                var r = $('#tblMasterGird' + $FormMasterGrid.tbl + ' tfoot tr');
                r.find('th').each(function () {
                    $(this).css('padding', 8);
                });
                $('#tblMasterGird' + $FormMasterGrid.tbl + ' thead').append(r);
                $('#search_0').css('text-align', 'center');
                $('.actionColumn').removeClass('sorting');



                $(".btnSearch").on('click', function (event) {

                    var table = $('#tblMasterGird' + $FormMasterGrid.tbl).DataTable();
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
            },
            dom: "Bfrtip",
            "bDestroy": true,
            scroller: {
                loadingIndicator: true
            },



        });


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
                $FormMasterGrid.gridColValue = 0; //New Record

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
        $(".overlay").show();

        try {
            
            var err = 0;
            var formData = $("#P_ShiftChangeMaster");

            $($app.fileName + " .Reqrd").each(function () {

                if (this.id.indexOf($app.fileName.replace("#P_", "").toLowerCase() + "_slt") >= 0) {
                    if (document.getElementById(this.id).value == "0" && this.id.indexOf("IsActive") == -1) {
                        $app.showAlert("Please Select the " + $('#' + this.id).parent().find('label').text().replace('**', '').trim(), 4);
                        $(this).focus();
                        err = 1;

                    }
                }
                else if (this.id.indexOf($app.fileName.replace("#P_", "").toLowerCase() + "_Mulslt") >= 0) {
                    if ($('#' + this.id).val() == null) {
                        $app.showAlert("Please Select atleast one " + $('#' + this.id).parent().find('label').text().replace('**', '').trim(), 4);
                        $(this).focus();
                        err = 1;


                    }

                }
                else if (this.id.indexOf($app.fileName.replace("#P_", "").toLowerCase() + "_txt") >= 0) {
                    if ($('#' + this.id).val().trim() == "") {
                        $app.showAlert('Please Enter ' + $('#' + this.id).parent().parent().find('label').text().replace('**', '').trim(), 4);
                        $(this).focus();
                        err = 1;


                    }


                }
                else if (this.id.indexOf("_Appsel") >= 0) {
                    if ($('#' + this.id).val() == 0) {
                        $app.showAlert("Please Select atleast one " + $('#' + this.id).parent().find('label').text().replace('**', '').replace($('#' + this.id).parent().find('.step').text(), '').trim(), 4);
                        $(this).focus();
                        err = 1;

                    }
                }
                else if (document.getElementById(this.id).value.trim() == "") {
                    $app.showAlert('Please ' + $(this).attr('placeholder'), 4);
                    $(this).focus();
                    err = 1;

                }
            });

            if (err == 1) {
                $(".overlay").hide();
                return false;
            }




            var jsonData = {};

            $($app.fileName + ' *').filter(':input').each(function () {

                if (this.id != '') {
                    //if (this.id.indexOf($app.fileName.replace("#P_", "").toLowerCase() + "_slt") >= 0) {
                    //    if (this.id.indexOf("IsActive") >= 0) {
                    //        jsonData["IsActive"] = $('#' + this.id).val() == "1" ? true : false;
                    //    } else {
                    //        jsonData["str" + this.id.replace($app.fileName.replace("#P_", "").toLowerCase() + "_slt", "")] = $('#' + this.id).val();
                    //    }
                    //}
                    if (this.id.indexOf($app.fileName.replace("#P_", "").toLowerCase() + "_slt") >= 0) {
                        jsonData[this.id.replace($app.fileName.replace("#P_", "").toLowerCase() + "_slt", "")] = $('#' + this.id).val();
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


                jsonData['strEmpid'] = $('#Empid').val();
                jsonData['AppID'] = $app.AppId;
                jsonData['MenuId'] = $app.MenuId;
                jsonData['IP'] = $app.IP;
                jsonData['HistorySPName'] = $app.AppHistroySp;

            });
            

            var data = [];
            $($app.fileName + " .DivApporver *").filter('select').each(function () {

                

                if (this.id != '') {

                    if (this.name.indexOf("_Appsel") >= 0) {
                        data.push(this.name.replace("_Appsel", "") + ':' + $(this).val())
                    }
                }

            });
            jsonData['ApporverLevel'] = data;

            $.ajax({
                url: window.location.origin + "/Application/Save" + $app.fileName.replace("#P_", ""),
                data: JSON.stringify({ dataValue: jsonData, aprvLst: data, Empid: $('#Empid').val() }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {

                    $app.CheckSessionExpired(jsonResult);
                    switch (jsonResult.success) {
                        case true:
                            $masterGrid.SPID = jsonResult.result;
                            $app.showAlert('Shift Change  Request created successfully PID - ' + $masterGrid.SPID, 2);
                            break;
                        case false:
                            $app.showAlert("Error in Saving", 4);
                            break;
                    }
                },
                error: function (msg) {
                    $(".overlay").hide();
                },
                complete: function () {
                    //$app.hideProgressModel();
                    $('#ShiftChangeMaster').click();
                    setTimeout(function () {
                        $('.ReqSingle').click();
                    }, 100);
                    $(".overlay").hide();
                }

            });
        } catch (e) {


        }
    },
    EditMasterData: function (context) {
        try {
            $FormMasterGrid.AddInitialize();

            for (var key in context) {
                if ($FormMasterGrid.gridColKey == key) {
                    $FormMasterGrid.gridColValue = context[key];
                }
            }
            $('#frmMasterPopup *').filter(':input').each(function () {

                if (this.id != '') {

                    if (this.id.indexOf($app.fileName.replace("#P_", "").toLowerCase() + "_slt") >= 0) {
                        if (this.id.indexOf("IsActive") >= 0) {
                            $('#' + this.id).val(context.IsActive == true ? "1" : "0");
                            $("#" + this.id).parent("div").parent("div").removeClass("nodisp");
                        } else {
                            for (var key in context) {
                                if (this.id.replace($app.fileName.replace("#P_", "").toLowerCase() + "_slt", "") == key) {
                                    
                                    $("#" + this.id + " option:contains(" + context[key] + ")").attr('selected', 'selected');
                                    //console.log(context[key]);
                                    break;
                                }
                            }
                        }
                    }
                    else if (this.id.indexOf($app.fileName.replace("#P_", "").toLowerCase() + "_Mulslt") >= 0) {
                        for (var key in context) {
                            if (this.id.replace($app.fileName.replace("#P_", "").toLowerCase() + "_Mulslt", "") == key) {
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
                            if (this.id.replace($app.fileName.replace("#P_", "").toLowerCase() + "_txtInt", "") == key) {
                                $("#" + this.id).val(context[key]);
                                break;
                            }
                        }
                    }
                    else if (this.id.indexOf($app.fileName.replace("#P_", "").toLowerCase() + "_txt") >= 0) {
                        for (var key in context) {
                            if (this.id.replace($app.fileName.replace("#P_", "").toLowerCase() + "_txt", "") == key) {
                                $("#" + this.id).val(context[key]);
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
        } catch (e) {
            console.log(e.message);

        }
    },
    GetHelpDoc: function (UserID) {
        
        $(".overlay").show();
        $.ajax({
            url: window.location.origin + "/Attendance/GetHelpDocumentlist",
            data: JSON.stringify({
                UserID: UserID
            }),
            dataType: "json",
            contentType: "application/json",
            type: "POST",
            success: function (jsonResult) {
                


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
                                        'GridcssClass': key.indexOf('_TB') > 0 ? 'txtBoxColumn' : key == 'Action' ? 'Downonly' : key == 'ID' ? 'nodisp' : key == 'Select' ? 'selectColumn' : key == 'Empid' ? 'nodisp' : ''
                                    });
                                }
                                else {
                                    gridObject.push({
                                        'GridColHeader': key,
                                        'GridcssClass': key.indexOf('_TB') > 0 ? 'txtBoxColumn' : key == 'Action' ? 'Downonly' : key == 'ID' ? 'nodisp' : key == 'PID' ? 'nodisp' : key == 'Select' ? 'selectColumn' : key == 'EligibleAccess' ? 'nodisp' : ''
                                    });

                                }
                            }
                            $masterGrid.gridObject = gridObject;
                            $masterGrid.gridData = JSON.parse(jsonResult.result);
                            var modelContent = $masterGrid.createTable($masterGrid.gridObject, "tblHelpdoc");
                            $('#tblHelpdoc').html('');
                            $('#tblHelpdoc').html(modelContent);
                            $masterGrid.LoadMastergrid($masterGrid.gridObject);
                        } else {
                            $('#tblHelpdoc').html('');
                            $('#tblHelpdoc').html('<i>No Records</i>');
                        }
                        break;
                    case false:
                        $app.showAlert("Error in Saving", 4);
                        break;
                }
            },
            error: function (msg) {
                
            },
            complete: function () {
                if ($(window).width() < 600) {
                    $('.dataTables_filter').addClass('nodisp');
                } else {
                    $('.dataTables_filter').removeClass('nodisp');
                }
                $(".overlay").hide();
            }
        });
    }
}