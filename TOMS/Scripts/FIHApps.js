$FIHApps = {
    gridObject: '',
    gridData: '',
    gridColKey: '',
    gridColValue: 0,
    tbl: '',
    gridData1: '',
    CheckLimitation: '',

    createTable: function (context, tblName) {
        
        if ($app.MenuId == "profile") {
            if ($FIHApps.tbl == "") {
                $FIHApps.tbl = "1";

            } else if ($FIHApps.tbl == "1") {
                $FIHApps.tbl = "2";

            } else if ($FIHApps.tbl == "2") {
                $FIHApps.tbl = "3";

            } else if ($FIHApps.tbl == "3") {
                $FIHApps.tbl = "4";
            }
            else if ($FIHApps.tbl == "4") {
                $FIHApps.tbl = "5";
            }



        } else {
            $FIHApps.tbl = tblName;
            // $app.MenuId = "";
        }

        var grid = '<table id="tblMasterGird' + $FIHApps.tbl + '" class="table table-responsive table-striped table-hover table-condensed userTablehand dataTable no-footer" style="width: 100% !important;color: black;overflow-x: auto;overflow-y: hidden;">'
        grid = grid + '<thead><tr>'
        for (var cnt = 0; cnt < context.length; cnt++) {
            if (cnt == 0) {
                $FIHApps.gridColKey = context[cnt].GridColHeader;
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
    createFIHApps: function () {

        
        $FIHApps.FIHAppsObject();
        var modelContent = $FIHApps.createTable($FIHApps.gridObject);
        $('#dvTable').html('');
        $('#dvTable').html(modelContent);
        //$('#lblselectedmenuTitle').text($app.MenuName);
        //$('#MPtitle').html('<h2>' + $('#' + $app.MenuId).html() + '</h2>');
        $FIHApps.LoadFIHApps($FIHApps.gridObject);
    },
    FIHAppsObject: function () {



        $.ajax({
            url: window.location.origin + '/Application/GetGridDetail',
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
                        $FIHApps.gridObject = jsonResult.result[0];
                        $FIHApps.gridData = JSON.parse(jsonResult.result[1]);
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
    loadApplicationList: function (dropControl) {

        
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/Application/GetApplicationList",
            contentType: "application/json; charset=utf-8",
            data: null,
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);

                var out = JSON.parse(msg.result);

                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out, function (index, result) {
                    $('#' + dropControl.id).append($("<option></option>").val(result.id).html(result.Application));



                });
            },
            error: function (msg) {
            }
        });

    },
    loadePRTypeList: function (dropControl) {

        
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/FIHApplication/GetePRTypeList",
            contentType: "application/json; charset=utf-8",
            data: null,
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);

                var out = JSON.parse(msg.result);

                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out, function (index, result) {
                    $('#' + dropControl.id).append($("<option></option>").val(result.id).html(result.Application));



                });
            },
            error: function (msg) {
            }
        });

    },
    loadSiteList: function (dropControl) {

        
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/Application/GetSiteList",
            contentType: "application/json; charset=utf-8",
            data: null,
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);

                var out = JSON.parse(msg.result);

                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out, function (index, result) {
                    $('#' + dropControl.id).append($("<option></option>").val(result.SiteID).html(result.Name));



                });
            },
            error: function (msg) {
            }
        });

    },
    LoadFIHApps: function (context) {
        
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
                                    $FIHApps.EditMasterData(oData);

                                    return false;
                                });
                                //c.button();
                                //c.on('click', function () {
                                //    if (confirm('Are you sure ,do you want to delete?')) {
                                //        //  $FIHApps.DeleteMasterData({ Id: oData.id });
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
        var dtClientList = $('#tblMasterGird' + $FIHApps.tbl).DataTable({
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
            "aaData": $FIHApps.gridData,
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
            //        data: $FIHApps.gridData,
            //        dataType: "json",
            //        success: function (jsonResult) {
            //            $app.clearSession(jsonResult);
            //           $app.CheckSessionExpired(jsonResult);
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
                $('#tblMasterGird' + $FIHApps.tbl + ' tfoot th').each(function () {
                    var title = $(this).text();
                    if (title != "Action") {
                        if (title == "Select All") {
                            $(this).html('<input type="checkbox" class="CheckAll" style="width: 100%;font-size: x-small"/>');
                        }
                        else if (title.indexOf("Date") > -1) {
                            $(this).html('<input type="text" class="From Date daterangepicker_Single" style="width: 70%;font-size: x-small" /><input type="text" class="To Date daterangepicker_Single" style="width: 70%;font-size: x-small" /><button class="btnSearch ' + col + '"><i class="icon fa fa-filter" aria-hidden="true"></i></button>');
                        } else {
                            $(this).html('<input type="text" style="width: 100%;font-size: x-small" placeholder="Search ' + title + '" />');
                        }
                    } else {
                        $(this).html('');
                    }

                    col++;
                });



                // DataTable
                var table = $('#tblMasterGird' + $FIHApps.tbl).DataTable();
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
                var r = $('#tblMasterGird' + $FIHApps.tbl + ' tfoot tr');
                r.find('th').each(function () {
                    $(this).css('padding', 8);
                });
                $('#tblMasterGird' + $FIHApps.tbl + ' thead').append(r);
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

                    var table = $('#tblMasterGird' + $FIHApps.tbl).DataTable();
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




                    //$("#tblMasterGird").dataTable.ext.search.push(function (settings, data, dataIndex) {
                    //    

                    //    var DateField = new Date(data[$(this).attr('class').replace('btnSearch', '').trim()]);
                    //                if (DateField >= StDt && EndDt <= DateField) {
                    //                    return true;                               
                    //                }
                    //                else {
                    //                    return false;
                    //                }


                    //    });

                    //$('#tblMasterGird').each(function () {
                    //    dt = $(this).dataTable();
                    //    dt.fnDraw();
                    //})
                    //if ($(this).parent().find('.From').val() != "" && $(this).parent().find('.To').val() != "") {
                    //    var RowsDateCheck = $("#tblMasterGird").dataTable().fnGetNodes();
                    //    var StDt = new Date($(this).parent().find('.From').val());
                    //    var EndDt = new Date($(this).parent().find('.To').val());

                    //    for (i = 0; i < RowsDateCheck.length; i++) {
                    //        var DateField = new Date($(RowsDateCheck[i]).find("td:nth-child(" + $(this).attr('class').replace('btnSearch', '').trim() + ")").html().trim());
                    //        if (DateField >= StDt && EndDt <= DateField) {

                    //        }
                    //        else {
                    //            $(RowsDateCheck[i]).closest('tr').remove();
                    //        }
                    //    }
                    //}
                    //else {
                    //    $app.showAlert('Should Not be empty From and To Search', 'danger');
                    //}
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
            data: { "cshtmlPage": $app.fileName },
            async: false,
            success: function (data) {
                $app.CheckSessionExpired(data);
                $('#dvpopuprender').html('');
                $('#dvpopuprender').html(data);
                $('#lblPopupmenuTitle').text("Add / Edit " + $app.fileName);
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
                $FIHApps.gridColValue = 0; //New Record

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
    CreateLevel: function (Context) {

        var ISalreadyRow = 0;

        $('#ID_ConTbl .row').each(function () {
            ISalreadyRow++;
        });

        var strRow = "";
        

        if (Context.strCount != 0) {

            for (var i = 0; i <= Context.strCount - 1; i++) {


                if (i == 0) {

                    strRow = strRow + '<div class="row" id="Genrow_' + i + '">';

                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp botbor">';
                    strRow = strRow + '<label class="fnt17">Name <label style="color:red">*</label></label>';
                    strRow = strRow + '<input class="form-control ApprovalLevel " id="txtApprovalLevel_' + i + '" type="text" placeholder="Approval Name">';
                    strRow = strRow + ' </div>';


                    strRow = strRow + '<div class="nodisp" id="CSLimitation_' + i + '">';
                    strRow = strRow + '<label class="fnt17">Limitation Day count <label style="color:red">*</label></label>';
                    strRow = strRow + '<input class="form-control DayCount " onkeypress="return $validator.IsNumeric(event, this.id);" id="App_DayCount' + i + '" type="text" placeholder="Limitation Day count">';
                    strRow = strRow + ' </div>';


                    strRow = strRow + '<div class="form-group col-sm-12 col-md-1 resp left_right_2padding w100p botbor">';
                    strRow = strRow + '<label>Employer <label style="color:red">*</label></label>';
                    strRow = strRow + '<div class="centerdiv"><input class="form-check-input IsActive" onchange="return $FIHApps.LevelCheckBox(event, this.id);" id="chk_IsActive_' + i + '" type="checkbox" ></div>';
                    strRow = strRow + '</div>';

                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding botbor">';
                    strRow = strRow + '<label>Approval ID <label style="color:red">*</label></label>';
                    strRow = strRow + '<span class="nodisp" id="CSApproverID_' + i + '" >';
                    strRow = strRow + '<input class="form-control ApproverID nodisp"  id="txtApproverID_' + i + '"  readonly="readonly" type="text" value="">';
                    strRow = strRow + '</span>';

                    strRow = strRow + '<span  id="CSEmployerID_' + i + '" >';
                    strRow = strRow + $FIHApps.CreateEmployer(i);
                    strRow = strRow + '</span>';

                    strRow = strRow + '</div>';

                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding botbor">';
                    strRow = strRow + '<label>Deputy<label style="color:red">*</label></label>';
                    strRow = strRow + '<input class="form-control Deputy"  id="txtDeputyID_' + i + '" readonly="readonly"  type="text" value="">';
                    strRow = strRow + '</div>';
                    strRow = strRow + '</div>';

                }
                else {
                    strRow = strRow + '<div class="row" id="Genrow_' + i + '">';

                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp ">';
                    strRow = strRow + '<input class="form-control ApprovalLevel " id="txtApprovalLevel_' + i + '" type="text" placeholder="Approval Name">';
                    strRow = strRow + ' </div>';


                    strRow = strRow + '<div class="nodisp" id="CSLimitation_' + i + '">';
                    strRow = strRow + '<input class="form-control DayCount " onkeypress="return $validator.IsNumeric(event, this.id);" id="App_DayCount' + i + '" type="text" placeholder="Limitation Day count">';
                    strRow = strRow + ' </div>';


                    strRow = strRow + '<div class="form-group col-sm-12 col-md-1 resp left_right_2padding w100p">';
                    strRow = strRow + '<div class="centerdiv"><input class="form-check-input IsActive" onchange="return $FIHApps.LevelCheckBox(event, this.id);" id="chk_IsActive_' + i + '" type="checkbox" ></div>';
                    strRow = strRow + '</div>';

                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding">';
                    strRow = strRow + '<span class="nodisp" id="CSApproverID_' + i + '" >';
                    strRow = strRow + '<input class="form-control ApproverID"  id="txtApproverID_' + i + '" readonly="readonly" type="text" value="">';
                    strRow = strRow + '</span>';
                    strRow = strRow + '<span  id="CSEmployerID_' + i + '" >';
                    strRow = strRow + $FIHApps.CreateEmployer(i);
                    strRow = strRow + '</span>';
                    strRow = strRow + '</div>';

                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding">';
                    strRow = strRow + '<input class="form-control Deputy"  id="txtDeputyID_' + i + '"  readonly="readonly" type="text" value="">';
                    strRow = strRow + '</div>';

                    strRow = strRow + '</div>';
                }


            }
            //CreateLevelstrID: 'dvrow'
            $("#" + Context.ID + "").html('');
            $("#" + Context.ID + "").html(strRow);

            //$("#" + Context.ID + "").append(strRow);
        }
        else {
            $("#" + Context.ID + "").html('');
        }

    },
    GenEditLevel: function (Context) {

        var strRow = "";
        

        if (Context.length != 0) {

            for (var i = 0; i <= Context.length - 1; i++) {


                if (i == 0) {

                    strRow = strRow + '<div class="row" id="Genrow_' + i + '">';

                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp botbor">';
                    strRow = strRow + '<label class="fnt17">Name <label style="color:red">*</label></label>';
                    strRow = strRow + '<input class="form-control ApprovalLevel " id="txtApprovalLevel_' + i + '" type="text" placeholder="Approval Name"  value="' + Context[i].ApprovalName + '">';
                    strRow = strRow + ' </div>';

                    if (CheckLimitation == true) {

                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp botbor"  id="CSLimitation_' + i + '">';
                        strRow = strRow + '<label class="fnt17">Limitation Day count <label style="color:red">*</label></label>';
                        strRow = strRow + '<input class="form-control DayCount " onkeypress="return $validator.IsNumeric(event, this.id);" id="App_DayCount' + i + '" type="text" placeholder="Limitation Day count" value="' + Context[i].DayCount + '" >';
                        strRow = strRow + ' </div>';
                    }
                    else {
                        strRow = strRow + '<div class="nodisp" id="CSLimitation_' + i + '">';
                        strRow = strRow + '<label class="fnt17">Limitation Day count <label style="color:red">*</label></label>';
                        strRow = strRow + '<input class="form-control DayCount " onkeypress="return $validator.IsNumeric(event, this.id);" id="App_DayCount' + i + '" type="text" placeholder="Limitation Day count" value="' + Context[i].DayCount + '">';
                        strRow = strRow + ' </div>';
                    }

                    if (Context[i].Active) {

                        strRow = strRow + '<div class="form-group col-sm-12 col-md-1 resp left_right_2padding w100p botbor">';
                        strRow = strRow + '<label>Employer <label style="color:red">*</label></label>';
                        strRow = strRow + '<div class="centerdiv"><input class="form-check-input IsActive" checked="checked" onchange="return $FIHApps.LevelCheckBox(event, this.id);" id="chk_IsActive_' + i + '" type="checkbox" ></div>';
                        strRow = strRow + '</div>';

                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding botbor">';
                        strRow = strRow + '<label>Approval ID <label style="color:red">*</label></label>';
                        strRow = strRow + '<span class="" id="CSApproverID_' + i + '" >';
                        strRow = strRow + '<input class="form-control ApproverID nodisp"  id="txtApproverID_' + i + '" type="text" value="' + Context[i].EmP_ID + '">';
                        strRow = strRow + '</span>';
                        strRow = strRow + '<span class="nodisp"  id="CSEmployerID_' + i + '" >';
                        strRow = strRow + $FIHApps.Editmployer(i, Context[i].EmP_ID);
                        strRow = strRow + '</span>';


                        strRow = strRow + '</div>';

                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding botbor">';
                        strRow = strRow + '<label>Deputy<label style="color:red">*</label></label>';
                        strRow = strRow + '<input class="form-control Deputy"  id="txtDeputyID_' + i + '" type="text" value="' + Context[i].Deputy + '">';
                        strRow = strRow + '</div>';
                        strRow = strRow + '</div>';
                    }
                    else {
                        strRow = strRow + '<div class="form-group col-sm-12 col-md-1 resp left_right_2padding w100p botbor">';
                        strRow = strRow + '<label>Employer <label style="color:red">*</label></label>';
                        strRow = strRow + '<div class="centerdiv"><input class="form-check-input IsActive" onchange="return $FIHApps.LevelCheckBox(event, this.id);" id="chk_IsActive_' + i + '" type="checkbox" ></div>';
                        strRow = strRow + '</div>';


                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding botbor">';
                        strRow = strRow + '<label>Approval ID <label style="color:red">*</label></label>';
                        strRow = strRow + '<span class="nodisp" id="CSApproverID_' + i + '" >';
                        strRow = strRow + '<input class="form-control ApproverID nodisp"  id="txtApproverID_' + i + '"  readonly="readonly" type="text" value="' + Context[i].ApprovalLevel + '">';
                        strRow = strRow + '</span>';
                        strRow = strRow + '<span  id="CSEmployerID_' + i + '" >';
                        strRow = strRow + $FIHApps.Editmployer(i, Context[i].EmP_ID);
                        strRow = strRow + '</span>';


                        strRow = strRow + '</div>';

                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding botbor">';
                        strRow = strRow + '<label>Deputy<label style="color:red">*</label></label>';
                        strRow = strRow + '<input class="form-control Deputy"  id="txtDeputyID_' + i + '" readonly="readonly"  type="text" value="' + Context[i].Deputy + '">';
                        strRow = strRow + '</div>';
                        strRow = strRow + '</div>';
                    }




                }
                else {
                    strRow = strRow + '<div class="row" id="Genrow_' + i + '">';

                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp ">';
                    strRow = strRow + '<input class="form-control ApprovalLevel " id="txtApprovalLevel_' + i + '" type="text" placeholder="Approval Name" value="' + Context[i].ApprovalName + '">';
                    strRow = strRow + ' </div>';

                    if (CheckLimitation == true) {

                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp botbor" id="CSLimitation_' + i + '">';
                        strRow = strRow + '<input class="form-control DayCount " onkeypress="return $validator.IsNumeric(event, this.id);" id="App_DayCount' + i + '" type="text" placeholder="Limitation Day count" value="' + Context[i].DayCount + '">';
                        strRow = strRow + ' </div>';
                    }
                    else {
                        strRow = strRow + '<div class="nodisp" id="CSLimitation_' + i + '">';
                        strRow = strRow + '<input class="form-control DayCount " onkeypress="return $validator.IsNumeric(event, this.id);" id="App_DayCount' + i + '" type="text" placeholder="Limitation Day count" value="' + Context[i].DayCount + '">';
                        strRow = strRow + ' </div>';
                    }

                    if (Context[i].Active) {

                        strRow = strRow + '<div class="form-group col-sm-12 col-md-1 resp left_right_2padding w100p">';
                        strRow = strRow + '<div class="centerdiv"><input class="form-check-input IsActive" checked="checked" onchange="return $FIHApps.LevelCheckBox(event, this.id);" id="chk_IsActive_' + i + '" type="checkbox" ></div>';
                        strRow = strRow + '</div>';


                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding">';
                        strRow = strRow + '<span class="" id="CSApproverID_' + i + '" >';
                        strRow = strRow + '<input class="form-control ApproverID"  id="txtApproverID_' + i + '"  type="text" value="' + Context[i].EmP_ID + '">';
                        strRow = strRow + '</span>';
                        strRow = strRow + '<span class="nodisp" id="CSEmployerID_' + i + '" >';
                        strRow = strRow + $FIHApps.Editmployer(i, Context[i].EmP_ID);
                        strRow = strRow + '</span>';
                        strRow = strRow + '</div>';


                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding">';
                        strRow = strRow + '<input class="form-control Deputy"  id="txtDeputyID_' + i + '"   type="text" value="' + Context[i].Deputy + '">';
                        strRow = strRow + '</div>';

                        strRow = strRow + '</div>';
                    }
                    else {
                        strRow = strRow + '<div class="form-group col-sm-12 col-md-1 resp left_right_2padding w100p">';
                        strRow = strRow + '<div class="centerdiv"><input class="form-check-input IsActive" onchange="return $FIHApps.LevelCheckBox(event, this.id);" id="chk_IsActive_' + i + '" type="checkbox" ></div>';
                        strRow = strRow + '</div>';


                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding">';
                        strRow = strRow + '<span class="nodisp" id="CSApproverID_' + i + '" >';
                        strRow = strRow + '<input class="form-control ApproverID"  id="txtApproverID_' + i + '" readonly="readonly" type="text" value="">';
                        strRow = strRow + '</span>';
                        strRow = strRow + '<span  id="CSEmployerID_' + i + '" >';
                        strRow = strRow + $FIHApps.Editmployer(i, Context[i].EmP_ID);
                        strRow = strRow + '</span>';
                        strRow = strRow + '</div>';

                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding">';
                        strRow = strRow + '<input class="form-control Deputy"  id="txtDeputyID_' + i + '"  readonly="readonly" type="text" value="' + Context[i].Deputy + '">';
                        strRow = strRow + '</div>';

                        strRow = strRow + '</div>';

                    }




                }


            }
            $("#ID_ConTbl").html('');
            $("#ID_ConTbl").html(strRow);

            //$("#" + Context.ID + "").append(strRow);
        }
        else {
            $("#ID_ConTbl").html('');
        }

    },
    GenEditLevelold: function (Context) {

        var strRow = "";
        

        if (Context.length != 0) {

            for (var i = 0; i <= Context.length - 1; i++) {


                if (i == 0) {

                    strRow = strRow + '<div class="row" id="Genrow_' + i + '">';

                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp botbor">';
                    strRow = strRow + '<label class="fnt17">Name<label style="color:red">*</label></label>';
                    strRow = strRow + '<input class="form-control Reqrd ApprovalLevel " value="' + Context[i].ApprovalName + '"  id="txtApprovalLevel_' + i + '" type="text" placeholder="Approval Name">';
                    strRow = strRow + ' </div>';

                    strRow = strRow + '<div class="nodisp" id="CSLimitation_' + i + '">';
                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp botbor">';
                    strRow = strRow + '<label class="fnt17">Limitation Day count<label style="color:red">*</label></label>';
                    strRow = strRow + '<input class="form-control Reqrd DayCount "  value="' + Context[i].DayCount + '"  onkeypress="return $validator.IsNumeric(event, this.id);" id="App_DayCount' + i + '" type="text" placeholder="Limitation Day count">';
                    strRow = strRow + ' </div>';
                    strRow = strRow + ' </div>';

                    if (Context[i].Active) {

                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding w100p botbor">';
                        strRow = strRow + '<label>Employer<label style="color:red">*</label></label>';
                        strRow = strRow + '<div class="centerdiv Reqrd"><input class="form-check-input IsActive" checked="checked" onchange="return $FIHApps.LevelCheckBox(event, this.id);" id="chk_IsActive_' + i + '" type="checkbox" ></div>';
                        strRow = strRow + '</div>';


                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding botbor">';
                        strRow = strRow + '<label>Approval ID<label style="color:red">*</label></label>';

                        strRow = strRow + '<span class="nodisp" id="CSApproverID_' + i + '" >';
                        strRow = strRow + '<input class="form-control Reqrd ApproverID" value="' + Context[i].EmP_ID + '"  id="txtApproverID_' + i + '" type="text" value="">';
                        strRow = strRow + '</span>';

                        strRow = strRow + '<span  id="CSEmployerID_' + i + '" >';
                        strRow = strRow + $FIHApps.Editmployer(i, Context[i].EmP_ID);
                        strRow = strRow + '</span>';


                        strRow = strRow + '</div>';



                    }
                    else {
                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding w100p botbor">';
                        strRow = strRow + '<label>Employer<label style="color:red">*</label></label>';
                        strRow = strRow + '<div class="centerdiv Reqrd"> <input class="form-check-input IsActive"   onchange="return $FIHApps.LevelCheckBox(event, this.id);" id="chk_IsActive_' + i + '" type="checkbox" ></div>';
                        strRow = strRow + '</div>';


                    }

                    if (Context[i].Active) {

                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding botbor">';
                        strRow = strRow + '<label>Deputy<label style="color:red">*</label></label>';
                        strRow = strRow + '<input class="form-control Deputy"  id="txtDeputyID_' + i + '"   type="text" value="' + Context[i].Deputy + '" >';
                        strRow = strRow + '</div>';

                    }
                    else {
                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding botbor">';
                        strRow = strRow + '<label>Deputy<label style="color:red">*</label></label>';
                        strRow = strRow + '<input class="form-control Deputy"  id="txtDeputyID_' + i + '" readonly="readonly"  type="text" value="' + Context[i].Deputy + '" >';
                        strRow = strRow + '</div>';
                    }

                    strRow = strRow + '</div>';



                }
                else {

                    strRow = strRow + '<div class="row" id="Genrow_' + i + '">';

                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp botbor">';
                    strRow = strRow + '<input class="form-control Reqrd ApprovalLevel " value="' + Context[i].ApprovalName + '"  id="txtApprovalLevel_' + i + '" type="text" placeholder="Approval Name">';
                    strRow = strRow + ' </div>';

                    strRow = strRow + '<div class="nodisp" id="CSLimitation_' + i + '">';
                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp botbor">';
                    strRow = strRow + '<input class="form-control Reqrd DayCount "  value="' + Context[i].DayCount + '"  onkeypress="return $validator.IsNumeric(event, this.id);" id="App_DayCount' + i + '" type="text" placeholder="Approval Day Count">';
                    strRow = strRow + ' </div>';
                    strRow = strRow + ' </div>';

                    if (Context[i].Active) {

                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding w100p botbor">';
                        strRow = strRow + '<div class="centerdiv Reqrd"><input class="form-check-input IsActive" checked="checked" onchange="return $FIHApps.LevelCheckBox(event, this.id);" id="chk_IsActive_' + i + '" type="checkbox" ></div>';
                        strRow = strRow + '</div>';

                        strRow = strRow + '<span class="nodisp" id="CSApproverID_' + i + '" >';
                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding botbor">';
                        strRow = strRow + '<input class="form-control ApproverID" value="' + Context[i].EmP_ID + '"  id="txtApproverID_' + i + '"  type="text" value="">';
                        strRow = strRow + '</div>';
                        strRow = strRow + '</span>';

                        strRow = strRow + '<span  id="CSEmployerID_' + i + '" >';
                        strRow = strRow + $FIHApps.Editmployer(i, Context[i].EmP_ID);
                        strRow = strRow + '</span>';

                        strRow = strRow + '</div>';



                    }
                    else {
                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding w100p botbor">';
                        strRow = strRow + '<div class="centerdiv Reqrd"><input class="form-check-input IsActive"   onchange="return $FIHApps.LevelCheckBox(event, this.id);" id="chk_IsActive_' + i + '" type="checkbox" ></div>';
                        strRow = strRow + '</div>';



                    }

                    if (Context[i].Active) {

                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding botbor">';
                        strRow = strRow + '<input class="form-control Deputy"  id="txtDeputyID_' + i + '"  type="text" value="' + Context[i].Deputy + '" >';
                        strRow = strRow + '</div>';
                    }
                    else {
                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding botbor">';
                        strRow = strRow + '<input class="form-control Deputy"  id="txtDeputyID_' + i + '" readonly="readonly"  type="text" value="' + Context[i].Deputy + '" >';
                        strRow = strRow + '</div>';
                    }

                    strRow = strRow + '</div>';


                }


            }

            $("#ID_ConTbl").html('');
            $("#ID_ConTbl").html(strRow);

            //$("#" + Context.ID + "").append(strRow);
        }
        else {
            $("#ID_ConTbl").html('');
        }


    },
    CreateEmployer: function (ID) {

        var strRow = "";
        strRow = strRow + "<select id='ddlTypeEmployer_" + ID + "' onchange='$FIHApps.LevelddlCheck(" + ID + ");' class='form-control ddlTypeEmployer'>";
        strRow = strRow + "<option  value='Select' >Select</option>";
        strRow = strRow + "<option  value='Incharge' >Incharge</option>";
        strRow = strRow + "<option  value='Head of Dep'>Head of Dep</option>";
        strRow = strRow + "</select>";
        return strRow;

    },
    Editmployer: function (ID, Selectvalue) {

        

        var strRow = "";
        if (Selectvalue == "Incharge") {
            strRow = strRow + "<select id='ddlTypeEmployer_" + ID + "' onchange='$FIHApps.LevelddlCheck(" + ID + ");' class='form-control ddlTypeEmployer'>";
            strRow = strRow + "<option  value='Select' >Select</option>";
            strRow = strRow + "<option selected='selected' value='Incharge' >Incharge</option>";
            strRow = strRow + "<option  value='Head of Dep'>Head of Dep</option>";
            strRow = strRow + "</select>";
        }
        else {
            strRow = strRow + "<select id='ddlTypeEmployer_" + ID + "' onchange='$FIHApps.LevelddlCheck(" + ID + ");' class='form-control ddlTypeEmployer'>";
            strRow = strRow + "<option  value='Select' >Select</option>";
            strRow = strRow + "<option  value='Incharge' >Incharge</option>";
            strRow = strRow + "<option  selected='selected' value='Head of Dep'>Head of Dep</option>";
            strRow = strRow + "</select>";
        }
        return strRow;


    },
    LevelddlCheck: function (ID) {
        

        if ($("#ddlTypeEmployer_" + ID).val() != "Select") {

            $("#txtApprovalLevel_" + ID).val($("#ddlTypeEmployer_" + ID).val());
            $("#txtApprovalLevel_" + ID).attr('readonly', true);
        }
        else {
            $("#txtApprovalLevel_" + ID).val('');
            $("#txtApprovalLevel_" + ID).attr('readonly', false);
        }


    },
    LevelCheckBox: function (e, ID) {

        

        var strID = ID.replace("chk_IsActive_", " ").trim();

        if ($("#" + ID).prop('checked')) {
            $("#txtApproverID_" + strID).attr('readonly', false);
            $("#txtDeputyID_" + strID).attr('readonly', false);
            $("#CSApproverID_" + strID).removeClass('nodisp');
            $("#CSEmployerID_" + strID).addClass('nodisp');


        }
        else {

            $("#txtApproverID_" + strID).attr('readonly', true);
            $("#txtDeputyID_" + strID).attr('readonly', true);
            $("#txtApproverID_" + strID).val('');
            $("#txtDeputyID_" + strID).val('');
            $("#CSApproverID_" + strID).addClass('nodisp');
            $("#CSEmployerID_" + strID).removeClass('nodisp');

            $("#txtApprovalLevel_" + strID).val('');
            $("#txtApprovalLevel_" + strID).attr('readonly', false);
            $("#ddlTypeEmployer_" + strID).val("Select");
        }
    },
    LimitationLevelCheckBox: function (e, ID) {

        

        var strCount = $("#ApprovalLevelCount").val();

        if ($("#" + ID).prop('checked')) {

            for (var i = 0; i <= strCount - 1; i++) {

                $("#CSLimitation_" + i).removeClass('nodisp');
                $("#CSLimitation_" + i).addClass('form-group col-sm-12 col-md-2 resp botbor');
            }



        }
        else {

            for (var i = 0; i <= strCount - 1; i++) {

                $("#CSLimitation_" + i).removeClass('form-group col-sm-12 col-md-2 resp botbor');
                $("#CSLimitation_" + i).addClass('nodisp');
            }
        }
    },
    GenGird: function (Context) {

        var strRow = "";
        



        if (Context.length != 0) {

            for (var i = 0; i <= Context.length - 1; i++) {


                if (i == 0) {
                    strRow = strRow + '<div class="box-body table-responsive left25padding>';
                    strRow = strRow + '<table class="table table-hover>';
                    strRow = strRow + '<div class="row" id="Genrow_' + i + '">';

                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp botbor">';
                    strRow = strRow + '<th class="fnt17">Code</th>';
                    strRow = strRow + '<div> ' + Context[i].Code + ' </div>';
                    strRow = strRow + ' </div>';

                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp botbor">';
                    strRow = strRow + '<th class="fnt17">Shiftdate</th>';
                    strRow = strRow + '<div> ' + Context[i].shiftdate + '</div>';
                    strRow = strRow + ' </div>';

                    $("#shiftchangemaster_sltFromshift").val(Context[i].Code);

                }
                else {
                    strRow = strRow + '<div class="row" id="Genrow_' + i + '">';
                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp botbor">';
                    strRow = strRow + '<div> ' + Context[i].Code + ' </div>';
                    strRow = strRow + ' </div>';

                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp botbor">';
                    strRow = strRow + '<div> ' + Context[i].shiftdate + '</div>';
                    strRow = strRow + ' </div>';


                }


            }
            strRow = strRow + '</table>';
            strRow = strRow + '</div>';
            $("#ConTbl").html('');
            $("#ConTbl").html(strRow);
        }
        else {
            $("#ConTbl").html('');
        }


    },
    save: function () {

        try {
            var err = 0;

            

            var jsonData = {};
            var data = [];

            // jsonData[$FIHApps.gridColKey] = $FIHApps.gridColValue; //Assign KEy Column value New or Exist record
            jsonData['App_Name'] = $('#ddlApplication').val();
            jsonData['DayCount'] = $('#DayCount').val();
            jsonData['Holiday'] = $('#Hoilday').prop('checked');
            jsonData['Site'] = $('#ddlSite').val();
            jsonData['ApprovalLevelCount'] = $('#ApprovalLevelCount').val();
            jsonData['Limitation'] = $('#limitation').prop('checked');
            jsonData['AppID'] = $app.AppId;
            jsonData['HistorySPName'] = $app.AppHistroySp;

            $('#ID_ConTbl .row').each(function () {

                var ApprovalLevel;

                if ($(this).find('.IsActive').prop('checked')) {
                    ApprovalLevel = {
                        Name: $(this).find('.ApprovalLevel').val(),
                        DayCount: $(this).find('.DayCount').val(),
                        Status: $(this).find('.IsActive').prop('checked'),
                        Id: ($(this).find('.ApproverID').val() != '' ? $(this).find('.ApproverID').val() : ' ') || ($(this).find('.ApproverID').val() != 'NULL' ? $(this).find('.ApproverID').val() : ' '),
                        Deputy: ($(this).find('.Deputy').val() != '' ? $(this).find('.Deputy').val() : ' ') || ($(this).find('.Deputy').val() != 'NULL' ? $(this).find('.Deputy').val() : ' ')

                    };
                }
                else {
                    ApprovalLevel = {
                        Name: ($(this).find('.ApprovalLevel').val() != '' ? $(this).find('.ApprovalLevel').val() : ' ') || ($(this).find('.ApprovalLevel').val() != 'NULL' ? $(this).find('.ApprovalLevel').val() : ' '),
                        DayCount: ($(this).find('.DayCount').val() != '' ? $(this).find('.DayCount').val() : ' ') || ($(this).find('.DayCount').val() != 'NULL' ? $(this).find('.DayCount').val() : ' '),
                        Status: $(this).find('.IsActive').prop('checked'),
                        Id: $(this).find('.ddlTypeEmployer').val(),
                        Deputy: ($(this).find('.Deputy').val() != '' ? $(this).find('.Deputy').val() : ' ') || ($(this).find('.Deputy').val() != 'NULL' ? $(this).find('.Deputy').val() : ' ')
                    };
                }





                data.push(ApprovalLevel);
            });
            jsonData['Level'] = data;






            $.ajax({
                url: window.location.origin + "/Application/SaveApplicationMaster",
                data: JSON.stringify({ dataValue: jsonData }),
                dataType: "json",
                contentType: "application/json",
                type: "POST",
                success: function (jsonResult) {
                    $app.CheckSessionExpired(jsonResult);
                    $app.clearSession(jsonResult);
                    switch (jsonResult.result) {
                        case true:

                            $app.showAlert("Record Saved Successfully", 2);

                            $FIHApps.createFIHApps();
                            break;
                        case false:
                            $app.showAlert("Error in Saving", 4);
                            break;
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
        
        $("#ddlApplication option:contains(" + context.App_Name + ")").attr('selected', 'selected');
        $('#DayCount').val(context.DayCount);
        $('#Hoilday').prop('checked', context.Holiday);
        $("#ddlSite option:contains(" + context.Site + ")").attr('selected', 'selected');
        $('#ApprovalLevelCount').val(context.ApprovalLevelCount);
        $('#limitation').prop('checked', context.Limitation);
        CheckLimitation = context.Limitation;
        $FIHApps.EditLevel(context);

        try {
            //  $FIHApps.AddInitialize();

            for (var key in context) {
                if ($FIHApps.gridColKey == key) {
                    $FIHApps.gridColValue = context[key];
                }
            }
            $('#frmMasterPopup *').filter(':input').each(function () {

                if (this.id != '') {

                    if (this.id.indexOf($app.MenuId.toLowerCase() + "_slt") >= 0) {
                        if (this.id.indexOf("IsActive") >= 0) {
                            $('#' + this.id).val(context.IsActive == true ? "1" : "0");
                            $("#" + this.id).parent("div").parent("div").removeClass("nodisp");
                        } else {
                            for (var key in context) {
                                if (this.id.replace($app.MenuId.toLowerCase() + "_slt", "") == key) {
                                    
                                    $("#" + this.id + " option:contains(" + context[key] + ")").attr('selected', 'selected');
                                    //console.log(context[key]);
                                    break;
                                }
                            }
                        }
                    }
                    else if (this.id.indexOf($app.MenuId.toLowerCase() + "_Mulslt") >= 0) {
                        for (var key in context) {
                            if (this.id.replace($app.MenuId.toLowerCase() + "_Mulslt", "") == key) {
                                $("#" + this.id).multiSelect('destroy');
                                $common.loadMultiSelect({ id: this.id });
                                $("#" + this.id).val(JSON.parse(context[key]));
                                $("#" + this.id).multiSelect("refresh");
                                break;
                            }
                        }
                    }
                    else if (this.id.indexOf($app.MenuId.toLowerCase() + "_txtInt") >= 0) {
                        for (var key in context) {
                            if (this.id.replace($app.MenuId.toLowerCase() + "_txtInt", "") == key) {
                                $("#" + this.id).val(context[key]);
                                break;
                            }
                        }
                    }
                    else if (this.id.indexOf($app.MenuId.toLowerCase() + "_txt") >= 0) {
                        for (var key in context) {
                            if (this.id.replace($app.MenuId.toLowerCase() + "_txt", "") == key) {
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
    EditLevel: function (Context) {
        
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/Master/GetLevelList",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify({ ID: Context.ID }),
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);


                var out1 = JSON.parse(msg.result);
                $FIHApps.GenEditLevel(out1);

                //$.each(out1, function (index, Master) {


                //});
            },
            error: function (msg) {
            }
        });
    },
    LoadGirg: function () {
        
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/Attendance/GetCurrentShift",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify({ FromDate: $("#shiftchangemaster_txtIntFromDate").val(), Todate: $("#shiftchangemaster_txtIntToDate").val() }),
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);
                $FIHApps.GenGird(out1);
            },
            error: function (msg) {
            }
        });
    },
    loadApporvelLevel: function () {

        
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/Workflow/GetApproverofList",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify({ AppID: $app.getAppID() }),
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);

                //$('#' + dropControl.id).html('');
                //$('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));

                var Apporver = "";
                var j = 0;
                TotalRow = out1.length;

                for (var i = 0; TotalRow > i; i++) {
                    j = i + 1;
                    Apporver = Apporver + "<div class='row'>";

                    Apporver = Apporver + "<div class='form-group col-sm-12 col-md-2 left_right_2padding'>";
                    Apporver = Apporver + "<label>" + out1[i].ApprovalName + " <label style='color:red'>*</label></label>";
                    Apporver = Apporver + out1[i].ddlselect;
                    Apporver = Apporver + "</div>";

                    if (TotalRow > j) {

                        Apporver = Apporver + "<div class='form-group col-sm-12 col-md-2 left_right_2padding'>";
                        Apporver = Apporver + "<label>" + out1[i].ApprovalName + " <label style='color:red'>*</label></label>";
                        Apporver = Apporver + out1[i].ddlselect;
                        Apporver = Apporver + "</div>";

                    }
                    else {
                        Apporver = Apporver + "<div class='form-group col-sm-12 col-md-2 left_right_2padding'>";
                        Apporver = Apporver + "</div>";
                    }

                    Apporver = Apporver + "</div>";


                }

                //$.each(out1, function (index, ApprovalMaster) {

                //    Apporver = Apporver + "<div class='row'>";

                //    Apporver = Apporver + "<div class='form-group col-sm-12 col-md-2 left_right_2padding'>";
                //    Apporver = Apporver + "<label>" + ApprovalMaster.ApprovalName + " <label style='color:red'>*</label></label>";
                //    Apporver = Apporver + ApprovalMaster.ddlselect;
                //    Apporver = Apporver + "</div>";

                //    if (TotalRow > index) {

                //        index++;                       
                //        Apporver = Apporver + "<div class='form-group col-sm-12 col-md-2 left_right_2padding'>";
                //        Apporver = Apporver + "<label>" + ApprovalMaster.ApprovalName + " <label style='color:red'>*</label></label>";
                //        Apporver = Apporver + ApprovalMaster.ddlselect;
                //        Apporver = Apporver + "</div>";

                //    }
                //    else
                //    {
                //        Apporver = Apporver + "<div class='row'>";
                //        Apporver = Apporver + "<div class='form-group col-sm-12 col-md-2 left_right_2padding'>";

                //        Apporver = Apporver + "</div>";
                //    }


                // Apporver = Apporver + "</div>";

                //});
                $('#Con_ApporvelLevel').html(Apporver);

            },
            error: function (msg) {
            }
        });
    },
    CheckApporvelIncharge: function () {

        
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/Workflow/CheckApprover",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify({ AppID: $app.getAppID() }),
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);

                $.each(out1, function (index, SiteMaster) {

                    if (SiteMaster.InchargeID == 1) {
                        $("#divInchargeID").removeClass("nodisp");                       
                    }
                    else {
                        $("#divInchargeID").removeClass("");
                        $("#divInchargeID").addClass("nodisp");
                    }
                    if (SiteMaster.HeadofdepID == 1) {

                        $("#divHeadofdepID").removeClass("nodisp");
                    }
                    else {
                        $("#divHeadofdepID").removeClass("");
                        $("#divHeadofdepID").addClass("nodisp");
                    }


                });

            },
            error: function (msg) {
            }
        });
    },

}