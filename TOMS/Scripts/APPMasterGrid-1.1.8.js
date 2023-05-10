$APPmasterGrid = {
    gridObject: '',
    gridData: '',
    gridColKey: '',
    gridColValue: 0,
    tbl: '',
    gridData1: '',
    CheckLimitation: '',
    CheckSalaryGrade: '',
    MCont: 0,
    sortableItem: '',
    
    createTable: function (context, tblName) {
        
        if ($app.MenuId == "profile") {
            if ($APPmasterGrid.tbl == "") {
                $APPmasterGrid.tbl = "1";

            } else if ($APPmasterGrid.tbl == "1") {
                $APPmasterGrid.tbl = "2";

            } else if ($APPmasterGrid.tbl == "2") {
                $APPmasterGrid.tbl = "3";

            } else if ($APPmasterGrid.tbl == "3") {
                $APPmasterGrid.tbl = "4";
            }
            else if ($APPmasterGrid.tbl == "4") {
                $APPmasterGrid.tbl = "5";
            }



        } else {
            $APPmasterGrid.tbl = tblName;
            // $app.MenuId = "";
        }

        var grid = '<table id="tblMasterGird' + $APPmasterGrid.tbl + '" class="table table-responsive table-striped table-hover table-condensed userTablehand dataTable no-footer" style="width: 100% !important;color: black;overflow-x: auto;overflow-y: hidden;">'
        grid = grid + '<thead><tr>'
        for (var cnt = 0; cnt < context.length; cnt++) {
            if (cnt == 0) {
                $APPmasterGrid.gridColKey = context[cnt].GridColHeader;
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
    createAPPmasterGrid: function () {

        
        $APPmasterGrid.APPmasterGridObject();
        var modelContent = $APPmasterGrid.createTable($APPmasterGrid.gridObject);
        $('#dvTable').html('');
        $('#dvTable').html(modelContent);
        //$('#lblselectedmenuTitle').text($app.MenuName);
        //$('#MPtitle').html('<h2>' + $('#' + $app.MenuId).html() + '</h2>');
        $APPmasterGrid.LoadAPPmasterGrid($APPmasterGrid.gridObject);
    },
    APPmasterGridObject: function () {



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
                        $APPmasterGrid.gridObject = jsonResult.result[0];
                        $APPmasterGrid.gridData = JSON.parse(jsonResult.result[1]);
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
    GETEsignPDFID: function GETEsignPDFID(Appname, ID, XML, TempName) {
        $.ajax({
            url: window.location.origin + '/Application/GetEsignPDFID',
            data: JSON.stringify({ "AppName": Appname, "PID": ID, "XML": XML, "TempName": TempName }),
            //string AppName,string PID,string XML,string TempName
            dataType: "json",
            contentType: "application/json",
            async: false,
            type: "POST",
            success: function (jsonResult) {
                
                $app.CheckSessionExpired(jsonResult);
                switch (jsonResult.Status) {
                    case true:
                        $app.showAlert("Esign PDF generated", 4);
                        break;
                    case false:
                        $app.showAlert("Error in PDF generation", 4);
                        break;
                }
            },
            complete: function () {

            },
            error: function () {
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
            },
            complete: function (msg) {
                $('#' + dropControl.id).select2({
                    dropdownAutoWidth: true,
                    width: '100%'
                });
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
            },
            complete: function (msg) {
            $('#' + dropControl.id).select2({
                dropdownAutoWidth: true,
                width: '100%'
            });
        }
        });

    },
    LoadAPPmasterGrid: function (context) {
        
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
                                    $APPmasterGrid.EditMasterData(oData);

                                    return false;
                                });
                                //c.button();
                                //c.on('click', function () {
                                //    if (confirm('Are you sure ,do you want to delete?')) {
                                //        //  $APPmasterGrid.DeleteMasterData({ Id: oData.id });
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
        var dtClientList = $('#tblMasterGird' + $APPmasterGrid.tbl).DataTable({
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
            "aaData": $APPmasterGrid.gridData,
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
            //        data: $APPmasterGrid.gridData,
            //        dataType: "json",
            //        success: function (jsonResult) {
            //              $app.CheckSessionExpired(jsonResult);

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
                $('#tblMasterGird' + $APPmasterGrid.tbl + ' tfoot th').each(function () {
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
                var table = $('#tblMasterGird' + $APPmasterGrid.tbl).DataTable();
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
                var r = $('#tblMasterGird' + $APPmasterGrid.tbl + ' tfoot tr');
                r.find('th').each(function () {
                    $(this).css('padding', 8);
                });
                $('#tblMasterGird' + $APPmasterGrid.tbl + ' thead').append(r);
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

                    var table = $('#tblMasterGird' + $APPmasterGrid.tbl).DataTable();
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
                $APPmasterGrid.gridColValue = 0; //New Record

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
        //$('#ApprovalLevelCount').attr("disabled", false);
        if ($('#ApprovalLevelCount').val() <= 25) {
            $('#ApprovalLevelCount').attr("disabled", true);
        }
        else if ($('#ApprovalLevelCount').val() > 25) {
            $app.showAlert("Approval Count must be less than 25 or equal", 4);
            return false;
        }
        else {
            $('#ApprovalLevelCount').attr("disabled", false);
        }

        if (Context.strCount != 0) {

            for (var i = 0; i <= Context.strCount - 1; i++) {


                if (i == 0) {

                    strRow = strRow + '<div class="Hrow">';

                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp botbor">';
                    strRow = strRow + '<label class="fnt17">Name <label style="color:red">*</label></label>';
                    strRow = strRow + ' </div>';

                    strRow = strRow + '<div id="CSLimitation" class="nodisp form-group col-sm-12 col-md-2 resp botbor">';
                    strRow = strRow + '<label class=" fnt17">Limitation Day count <label style="color:red">*</label></label>';
                    strRow = strRow + ' </div>';

                    strRow = strRow + '<div class="form-group col-sm-12 col-md-1 resp left_right_2padding w100p botbor">';
                    strRow = strRow + '<label>Employer <label style="color:red">*</label></label>';
                    strRow = strRow + ' </div>';

                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding botbor">';
                    strRow = strRow + '<label>Approval ID <label style="color:red">*</label></label>';
                    strRow = strRow + ' </div>';


                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding botbor">';
                    strRow = strRow + '<label>Deputy<label style="color:red">*</label></label>';
                    strRow = strRow + ' </div>';

                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding botbor">';
                    strRow = strRow + '<label>Action<label style="color:red">*</label></label>';
                    strRow = strRow + ' </div>';

                    strRow = strRow + ' </div>';


                    strRow = strRow + '<div class="row rowMove" id="Genrow_' + i + '"> ';

                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp botbor">';

                    strRow = strRow + '<input class="form-control ApprovalLevel " id="txtApprovalLevel_' + i + '" type="text" placeholder="Approval Name">';
                    strRow = strRow + ' </div>';


                    strRow = strRow + '<div class="nodisp" id="CSLimitation_' + i + '">';

                    strRow = strRow + '<input class="form-control DayCount " onkeypress="return $validator.IsNumeric(event, this.id);" id="App_DayCount' + i + '" type="text" placeholder="Limitation Day count">';
                    strRow = strRow + ' </div>';


                    strRow = strRow + '<div class="form-group col-sm-12 col-md-1 resp left_right_2padding w100p botbor">';
                    strRow = strRow + '<div class="centerdiv"><input class="form-check-input IsActive" onchange="return $APPmasterGrid.LevelCheckBox(event, this.id);" id="chk_IsActive_' + i + '" type="checkbox" ></div>';
                    strRow = strRow + '</div>';

                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding botbor">';
                    strRow = strRow + '<span class="nodisp" id="CSApproverID_' + i + '" >';
                    strRow = strRow + '<input class="form-control ApproverID nodisp"  id="txtApproverID_' + i + '"  readonly="readonly" type="text" value="">';
                    strRow = strRow + '</span>';

                    strRow = strRow + '<span  id="CSEmployerID_' + i + '" >';
                    strRow = strRow + $APPmasterGrid.CreateEmployer(i);
                    strRow = strRow + '</span>';

                    strRow = strRow + '</div>';

                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding botbor">';

                    strRow = strRow + '<input class="form-control Deputy"  id="txtDeputyID_' + i + '" readonly="readonly"  type="text" value="">';
                    strRow = strRow + '</div>';

                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding botbor custom">';
                    strRow = strRow + '<button class="btnAdd" id="btnAdd_' + i + '"  onClick="return $APPmasterGrid.AddRow(event, ' + i + ');"  >Add</button>   <button class="btnRemove" onClick="return $APPmasterGrid.RemoveRow(event, ' + i + ');"  >Remove</button>';
                    strRow = strRow + '</div>';

                    strRow = strRow + '</div>';

                }
                else {
                    strRow = strRow + '<div class="row rowMove" id="Genrow_' + i + '"> ';

                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp ">';
                    strRow = strRow + '<input class="form-control ApprovalLevel " id="txtApprovalLevel_' + i + '" type="text" placeholder="Approval Name">';
                    strRow = strRow + ' </div>';


                    strRow = strRow + '<div class="nodisp" id="CSLimitation_' + i + '">';
                    strRow = strRow + '<input class="form-control DayCount " onkeypress="return $validator.IsNumeric(event, this.id);" id="App_DayCount' + i + '" type="text" placeholder="Limitation Day count">';
                    strRow = strRow + ' </div>';


                    strRow = strRow + '<div class="form-group col-sm-12 col-md-1 resp left_right_2padding w100p">';
                    strRow = strRow + '<div class="centerdiv"><input class="form-check-input IsActive" onchange="return $APPmasterGrid.LevelCheckBox(event, this.id);" id="chk_IsActive_' + i + '" type="checkbox" ></div>';
                    strRow = strRow + '</div>';

                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding">';
                    strRow = strRow + '<span class="nodisp" id="CSApproverID_' + i + '" >';
                    strRow = strRow + '<input class="form-control ApproverID"  id="txtApproverID_' + i + '" readonly="readonly" type="text" value="">';
                    strRow = strRow + '</span>';
                    strRow = strRow + '<span  id="CSEmployerID_' + i + '" >';
                    strRow = strRow + $APPmasterGrid.CreateEmployer(i);
                    strRow = strRow + '</span>';
                    strRow = strRow + '</div>';

                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding">';
                    strRow = strRow + '<input class="form-control Deputy"  id="txtDeputyID_' + i + '"  readonly="readonly" type="text" value="">';
                    strRow = strRow + '</div>';

                    strRow = strRow + '<div id="divAdd_' + i + '" class="form-group col-sm-12 col-md-2 resp left_right_2padding custom">';
                    strRow = strRow + '<button class="btnAdd" onClick="return $APPmasterGrid.AddRow(event, ' + i + ');" >Add</button>   <button class="btnRemove" onClick="return $APPmasterGrid.RemoveRow(event, ' + i + ');">Remove</button>';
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

        $('#ApprovalLevelCount').attr("disabled", true);
        var strRow = "";


        if (Context.length != 0) {

            for (var i = 0; i <= Context.length - 1; i++) {


                if (i == 0) {


                    strRow = strRow + '<div class="Hrow">';
                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp botbor">';
                    strRow = strRow + '<label class="fnt17">Name <label style="color:red">*</label></label>';
                    strRow = strRow + ' </div>';

                    if (CheckLimitation == true) {

                        strRow = strRow + '<div id="CSLimitation" class="form-group col-sm-12 col-md-2 resp botbor">';
                        strRow = strRow + '<label class=" fnt17">Limitation Day count <label style="color:red">*</label></label>';
                        strRow = strRow + ' </div>';
                    }
                    else {
                        strRow = strRow + '<div   id="CSLimitation"class="nodisp form-group col-sm-12 col-md-2 resp botbor">';
                        strRow = strRow + '<label class=" fnt17">Limitation Day count <label style="color:red">*</label></label>';
                        strRow = strRow + ' </div>';
                    }


                    strRow = strRow + '<div class="form-group col-sm-12 col-md-1 resp left_right_2padding w100p botbor">';
                    strRow = strRow + '<label>Employer <label style="color:red">*</label></label>';
                    strRow = strRow + ' </div>';

                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding botbor">';
                    strRow = strRow + '<label>Approval ID <label style="color:red">*</label></label>';
                    strRow = strRow + ' </div>';

                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding botbor">';
                    strRow = strRow + '<label>Deputy<label style="color:red">*</label></label>';
                    strRow = strRow + ' </div>';


                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding botbor">';
                    strRow = strRow + '<label>Action<label style="color:red">*</label></label>';
                    strRow = strRow + ' </div>';


                    strRow = strRow + ' </div>';


                    strRow = strRow + '<div class="row rowMove" id="Genrow_' + i + '"> ';


                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp botbor">';
                    // strRow = strRow + '<label class="fnt17">Name <label style="color:red">*</label></label>';
                    strRow = strRow + '<input class="form-control ApprovalLevel " id="txtApprovalLevel_' + i + '" type="text" placeholder="Approval Name"  value="' + Context[i].ApprovalName + '">';
                    strRow = strRow + ' </div>';

                    if (CheckLimitation == true) {

                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp botbor"  id="CSLimitation_' + i + '">';
                        //  strRow = strRow + '<label class="fnt17">Limitation Day count <label style="color:red">*</label></label>';
                        strRow = strRow + '<input class="form-control DayCount " onkeypress="return $validator.IsNumeric(event, this.id);" id="App_DayCount' + i + '" type="text" placeholder="Limitation Day count" value="' + Context[i].DayCount + '" >';
                        strRow = strRow + ' </div>';
                    }
                    else {
                        strRow = strRow + '<div class="nodisp" id="CSLimitation_' + i + '">';
                        //strRow = strRow + '<label class="fnt17">Limitation Day count <label style="color:red">*</label></label>';
                        strRow = strRow + '<input class="form-control DayCount " onkeypress="return $validator.IsNumeric(event, this.id);" id="App_DayCount' + i + '" type="text" placeholder="Limitation Day count" value="' + Context[i].DayCount + '">';
                        strRow = strRow + ' </div>';
                    }

                    if (Context[i].Active) {

                        strRow = strRow + '<div class="form-group col-sm-12 col-md-1 resp left_right_2padding w100p botbor">';
                        // strRow = strRow + '<label>Employer <label style="color:red">*</label></label>';
                        strRow = strRow + '<div class="centerdiv"><input class="form-check-input IsActive" checked="checked" onchange="return $APPmasterGrid.LevelCheckBox(event, this.id);" id="chk_IsActive_' + i + '" type="checkbox" ></div>';
                        strRow = strRow + '</div>';

                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding botbor">';
                        //strRow = strRow + '<label>Approval ID <label style="color:red">*</label></label>';
                        strRow = strRow + '<span class="" id="CSApproverID_' + i + '" >';
                        strRow = strRow + '<input class="form-control ApproverID nodisp"  id="txtApproverID_' + i + '" type="text" value="' + Context[i].EmP_ID + '">';
                        strRow = strRow + '</span>';
                        strRow = strRow + '<span class="nodisp"  id="CSEmployerID_' + i + '" >';
                        strRow = strRow + $APPmasterGrid.Editmployer(i, Context[i].EmP_ID);
                        strRow = strRow + '</span>';


                        strRow = strRow + '</div>';

                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding botbor">';
                        //strRow = strRow + '<label>Deputy<label style="color:red">*</label></label>';
                        strRow = strRow + '<input class="form-control Deputy"  id="txtDeputyID_' + i + '" type="text" value="' + Context[i].Deputy + '">';
                        strRow = strRow + '</div>';

                    }
                    else {
                        strRow = strRow + '<div class="form-group col-sm-12 col-md-1 resp left_right_2padding w100p botbor">';
                        // strRow = strRow + '<label>Employer <label style="color:red">*</label></label>';
                        strRow = strRow + '<div class="centerdiv"><input class="form-check-input IsActive" onchange="return $APPmasterGrid.LevelCheckBox(event, this.id);" id="chk_IsActive_' + i + '" type="checkbox" ></div>';
                        strRow = strRow + '</div>';


                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding botbor">';
                        //strRow = strRow + '<label>Approval ID <label style="color:red">*</label></label>';
                        strRow = strRow + '<span class="nodisp" id="CSApproverID_' + i + '" >';
                        strRow = strRow + '<input class="form-control ApproverID nodisp"  id="txtApproverID_' + i + '"  readonly="readonly" type="text" value="' + Context[i].ApprovalLevel + '">';
                        strRow = strRow + '</span>';
                        strRow = strRow + '<span  id="CSEmployerID_' + i + '" >';
                        strRow = strRow + $APPmasterGrid.Editmployer(i, Context[i].EmP_ID);
                        strRow = strRow + '</span>';


                        strRow = strRow + '</div>';

                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding botbor">';
                        //strRow = strRow + '<label>Deputy<label style="color:red">*</label></label>';
                        strRow = strRow + '<input class="form-control Deputy"  id="txtDeputyID_' + i + '" readonly="readonly"  type="text" value="' + Context[i].Deputy + '">';
                        strRow = strRow + '</div>';



                    }

                    strRow = strRow + '<div id="divAdd_' + i + '" class="form-group col-sm-12 col-md-2 resp left_right_2padding custom">';
                    strRow = strRow + '<button class="btnAdd"  id="btnAdd_' + i + '"  onClick="return $APPmasterGrid.AddRow(event, ' + i + ');">Add</button>   <button class="btnRemove" onClick="return $APPmasterGrid.RemoveRow(event, ' + i + ');">Remove</button>';
                    strRow = strRow + '</div>';

                    strRow = strRow + '</div>';


                }
                else {
                    strRow = strRow + '<div class="row rowMove" id="Genrow_' + i + '"> ';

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
                        strRow = strRow + '<div class="centerdiv"><input class="form-check-input IsActive" checked="checked" onchange="return $APPmasterGrid.LevelCheckBox(event, this.id);" id="chk_IsActive_' + i + '" type="checkbox" ></div>';
                        strRow = strRow + '</div>';


                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding">';
                        strRow = strRow + '<span class="" id="CSApproverID_' + i + '" >';
                        strRow = strRow + '<input class="form-control ApproverID"  id="txtApproverID_' + i + '"  type="text" value="' + Context[i].EmP_ID + '">';
                        strRow = strRow + '</span>';
                        strRow = strRow + '<span class="nodisp" id="CSEmployerID_' + i + '" >';
                        strRow = strRow + $APPmasterGrid.Editmployer(i, Context[i].EmP_ID);
                        strRow = strRow + '</span>';
                        strRow = strRow + '</div>';


                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding">';
                        strRow = strRow + '<input class="form-control Deputy"  id="txtDeputyID_' + i + '"   type="text" value="' + Context[i].Deputy + '">';
                        strRow = strRow + '</div>';

                    }
                    else {
                        strRow = strRow + '<div class="form-group col-sm-12 col-md-1 resp left_right_2padding w100p">';
                        strRow = strRow + '<div class="centerdiv"><input class="form-check-input IsActive" onchange="return $APPmasterGrid.LevelCheckBox(event, this.id);" id="chk_IsActive_' + i + '" type="checkbox" ></div>';
                        strRow = strRow + '</div>';


                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding">';
                        strRow = strRow + '<span class="nodisp" id="CSApproverID_' + i + '" >';
                        strRow = strRow + '<input class="form-control ApproverID"  id="txtApproverID_' + i + '" readonly="readonly" type="text" value="">';
                        strRow = strRow + '</span>';
                        strRow = strRow + '<span  id="CSEmployerID_' + i + '" >';
                        strRow = strRow + $APPmasterGrid.Editmployer(i, Context[i].EmP_ID);
                        strRow = strRow + '</span>';
                        strRow = strRow + '</div>';

                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding">';
                        strRow = strRow + '<input class="form-control Deputy"  id="txtDeputyID_' + i + '"  readonly="readonly" type="text" value="' + Context[i].Deputy + '">';
                        strRow = strRow + '</div>';



                    }


                    strRow = strRow + '<div id="divAdd_' + i + '" class="form-group col-sm-12 col-md-2 resp left_right_2padding custom">';
                    strRow = strRow + '<button class="btnAdd" id="btnAdd_' + i + '" onClick="return $APPmasterGrid.AddRow(event, ' + i + ');" >Add</button>   <button class="btnRemove" onClick="return $APPmasterGrid.RemoveRow(event, ' + i + ');">Remove</button>';
                    strRow = strRow + '</div>';

                    strRow = strRow + '</div>';
                }


            }
            $("#ID_ConTbl").html('');
            $("#ID_ConTbl").html(strRow);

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
                        strRow = strRow + '<div class="centerdiv Reqrd"><input class="form-check-input IsActive" checked="checked" onchange="return $APPmasterGrid.LevelCheckBox(event, this.id);" id="chk_IsActive_' + i + '" type="checkbox" ></div>';
                        strRow = strRow + '</div>';


                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding botbor">';
                        strRow = strRow + '<label>Approval ID<label style="color:red">*</label></label>';

                        strRow = strRow + '<span class="nodisp" id="CSApproverID_' + i + '" >';
                        strRow = strRow + '<input class="form-control Reqrd ApproverID" value="' + Context[i].EmP_ID + '"  id="txtApproverID_' + i + '" type="text" value="">';
                        strRow = strRow + '</span>';

                        strRow = strRow + '<span  id="CSEmployerID_' + i + '" >';
                        strRow = strRow + $APPmasterGrid.Editmployer(i, Context[i].EmP_ID);
                        strRow = strRow + '</span>';


                        strRow = strRow + '</div>';



                    }
                    else {
                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding w100p botbor">';
                        strRow = strRow + '<label>Employer<label style="color:red">*</label></label>';
                        strRow = strRow + '<div class="centerdiv Reqrd"> <input class="form-check-input IsActive"   onchange="return $APPmasterGrid.LevelCheckBox(event, this.id);" id="chk_IsActive_' + i + '" type="checkbox" ></div>';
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
                        strRow = strRow + '<div class="centerdiv Reqrd"><input class="form-check-input IsActive" checked="checked" onchange="return $APPmasterGrid.LevelCheckBox(event, this.id);" id="chk_IsActive_' + i + '" type="checkbox" ></div>';
                        strRow = strRow + '</div>';

                        strRow = strRow + '<span class="nodisp" id="CSApproverID_' + i + '" >';
                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding botbor">';
                        strRow = strRow + '<input class="form-control ApproverID" value="' + Context[i].EmP_ID + '"  id="txtApproverID_' + i + '"  type="text" value="">';
                        strRow = strRow + '</div>';
                        strRow = strRow + '</span>';

                        strRow = strRow + '<span  id="CSEmployerID_' + i + '" >';
                        strRow = strRow + $APPmasterGrid.Editmployer(i, Context[i].EmP_ID);
                        strRow = strRow + '</span>';

                        strRow = strRow + '</div>';



                    }
                    else {
                        strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp left_right_2padding w100p botbor">';
                        strRow = strRow + '<div class="centerdiv Reqrd"><input class="form-check-input IsActive"   onchange="return $APPmasterGrid.LevelCheckBox(event, this.id);" id="chk_IsActive_' + i + '" type="checkbox" ></div>';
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
        strRow = strRow + "<select id='ddlTypeEmployer_" + ID + "' onchange='$APPmasterGrid.LevelddlCheck(" + ID + ");' class='form-control ddlTypeEmployer'>";
        strRow = strRow + "<option  value='Select' >Select</option>";
        strRow = strRow + "<option  value='Incharge' >Incharge</option>";
        strRow = strRow + "<option  value='Head of Dep'>Head of Dep</option>";
        strRow = strRow + "</select>";
        return strRow;

    },
    Editmployer: function (ID, Selectvalue) {

        

        var strRow = "";
        if (Selectvalue == "Incharge") {
            strRow = strRow + "<select id='ddlTypeEmployer_" + ID + "' onchange='$APPmasterGrid.LevelddlCheck(" + ID + ");' class='form-control ddlTypeEmployer'>";
            strRow = strRow + "<option  value='Select' >Select</option>";
            strRow = strRow + "<option selected='selected' value='Incharge' >Incharge</option>";
            strRow = strRow + "<option  value='Head of Dep'>Head of Dep</option>";
            strRow = strRow + "</select>";
        }
        else {
            strRow = strRow + "<select id='ddlTypeEmployer_" + ID + "' onchange='$APPmasterGrid.LevelddlCheck(" + ID + ");' class='form-control ddlTypeEmployer'>";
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
            $("#txtApproverID_" + strID).removeClass('nodisp');
            $("#txtApproverID_" + strID).attr('readonly', false);
            $("#txtDeputyID_" + strID).attr('readonly', false);
            $("#CSApproverID_" + strID).removeClass('nodisp');
            $("#CSEmployerID_" + strID).addClass('nodisp');
            $("#txtApprovalLevel_" + strID).val('');
            $("#txtApprovalLevel_" + strID).attr('readonly', false);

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
                $("#CSLimitation").removeClass('nodisp');
            }



        }
        else {

            for (var i = 0; i <= strCount - 1; i++) {

                $("#CSLimitation_" + i).removeClass('form-group col-sm-12 col-md-2 resp botbor');
                $("#CSLimitation_" + i).addClass('nodisp');
                $("#CSLimitation").addClass('nodisp');
            }
        }
    },
    GenGird: function (Context) {

        var strRow = "";
        



        if (Context.length != 0) {
            strRow = strRow + '<div class="box-body table-responsive left25padding>';
            strRow = strRow + '<table class="table table-hover>';
            for (var i = 0; i <= Context.length - 1; i++) {

               
                if (i == 0) {
                   
                   
                    strRow = strRow + '<div class="row" id="Genrow_' + i + '">';

                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp botbor">';
                    strRow = strRow + '<th class="fnt17">Code</th>';
                    strRow = strRow + '<div> ' + Context[i].Code + ' </div>';
                    strRow = strRow + ' </div>';

                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp botbor">';
                    strRow = strRow + '<th class="fnt17">Shiftdate</th>';
                    strRow = strRow + '<div> ' + Context[i].shiftdate + '</div>';
                    strRow = strRow + ' </div> </div>';

                    $("#shiftchangemaster_sltFromshift").val(Context[i].Code);
                    $('#btnShiftChangeMaster').css('display', 'block');

                }
                else {
                    strRow = strRow + '<div class="row"  style="color: red;" id="Genrow_' + i + '">';
                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp botbor">';
                    strRow = strRow + '<div> ' + Context[i].Code + ' </div>';
                    strRow = strRow + ' </div>';

                    strRow = strRow + '<div class="form-group col-sm-12 col-md-2 resp botbor">';
                    strRow = strRow + '<div> ' + Context[i].shiftdate + '</div>';
                    strRow = strRow + ' </div> </div>';

                    $('#btnShiftChangeMaster').css('display', 'none');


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

            if ($APPmasterGrid.MCont > 0) {
                if (confirm('Are you sure ,do you want to Add All?')) {
                    $app.showAlert(" Added Successfully", 2);
                    //$("#" + context.id).multiSelect('select_all');
                }
                else {
                    $('#ID_ConTbl').html('');
                    $('#ID_ConTbl').html($APPmasterGrid.sortableItem);
                    $APPmasterGrid.MCont = 0;
                    $APPmasterGrid.sortableItem = '';
                    return false;
                }

            }
            var err = 0;

            if($('#ddlApplication').val()=="0")
                $($app.fileName + " .Reqrd").each(function () {
                        if ($('#' + this.id).val() == 0) {
                            $app.showAlert("Please Select " + $('#' + this.id).parent().find('label').text().replace('**', '').trim(), 4);
                            $(this).focus();
                            err = 1;
                            return false;
                        }
                    
                });

            if (err == 1) {
                return false;
            }

            

            var jsonData = {};
            var data = [];

            // jsonData[$APPmasterGrid.gridColKey] = $APPmasterGrid.gridColValue; //Assign KEy Column value New or Exist record
            jsonData['App_Name'] = $('#ddlApplication').val();
            jsonData['DayCount'] = $('#DayCount').val();
            jsonData['Holiday'] = $('#Hoilday').prop('checked');
            jsonData['Site'] = $('#ddlSite').val();
            jsonData['ApprovalLevelCount'] = $('#ApprovalLevelCount').val();
            jsonData['Limitation'] = $('#limitation').prop('checked');
            jsonData['AppID'] = $app.AppId;
            jsonData['HistorySPName'] = "";//$app.AppHistroySp;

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
                    switch (jsonResult.result) {
                        case true:

                            $app.showAlert("Record Saved Successfully", 2);

                            $APPmasterGrid.createAPPmasterGrid();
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
        
        $('#ddlApplication').val(context.ID);
            // option:contains(" + context.App_Name + ")").attr('selected', 'selected');
        $('#DayCount').val(context.DayCount);
        $('#Hoilday').prop('checked', context.Holiday);
        $("#ddlSite option:contains(" + context.Site + ")").attr('selected', 'selected');
        $('#ApprovalLevelCount').val(context.ApprovalLevelCount);
        $('#limitation').prop('checked', context.Limitation);
        CheckLimitation = context.Limitation;
        $APPmasterGrid.EditLevel(context);

        try {
            //  $APPmasterGrid.AddInitialize();

            for (var key in context) {
                if ($APPmasterGrid.gridColKey == key) {
                    $APPmasterGrid.gridColValue = context[key];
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
                $APPmasterGrid.GenEditLevel(out1);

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
            data: JSON.stringify({ FromDate: $("#shiftchangemaster_txtIntFromDate").val(), Todate: $("#shiftchangemaster_txtIntToDate").val(), Empid: $('#Empid').val() }),
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);
                $APPmasterGrid.GenGird(out1);
            },
            error: function (msg) {
            }
        });
    },
    loadApporvelLevel: function (context) {

        
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/Workflow/GetApproverofList",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify({ AppID: $app.getAppID(), Limitation: context, Empid: $('#Empid').val() }),
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                $($app.fileName + " .Con_ApporvelLevel").html('');
                var out1 = JSON.parse(msg.result);

                var Apporver = "";
                var j = 0;

                TotalRow = out1.length;
                Apporver = Apporver + "<div class='row'>";
                for (var i = 0; TotalRow > i; i++) {
                    j = i + 1;


                    Apporver = Apporver + "<div class='form-group col-sm-12 col-md-2 left_right_2padding ApporvelLevel' id=div" + out1[i].ApprovalName.replace(/ /g, "_") + "  >";
                    Apporver = Apporver + "<label><span class='step'>" + ($masterGrid.ApprovalNo + i + 1) + "</span>&nbsp;" + out1[i].ApprovalName + " <label style='color:red'>*</label></label>";
                    Apporver = Apporver + out1[i].ddlselect;
                    Apporver = Apporver + "</div>";

                    if (TotalRow > j) {
                        i++;
                        Apporver = Apporver + "<div class='form-group col-sm-12 col-md-2 left_right_2padding ApporvelLevel' id=div" + out1[i].ApprovalName.replace(/ /g, "_") + ">";
                        Apporver = Apporver + "<label><span class='step'>" + ($masterGrid.ApprovalNo + i + 1) + "</span>&nbsp;" + out1[i].ApprovalName + " <label style='color:red'>*</label></label>";
                        Apporver = Apporver + out1[i].ddlselect;
                        Apporver = Apporver + "</div>";

                    }
                    //else {
                    //    Apporver = Apporver + "<div class='form-group col-sm-12 col-md-2 left_right_2padding'>";
                    //    Apporver = Apporver + "</div>";
                    //}




                }
                Apporver = Apporver + "</div>";
                $($app.fileName + " .Con_ApporvelLevel").html("");
                $($app.fileName + " .Con_ApporvelLevel").html(Apporver);

                $("#divGS").addClass("nodisp");
                $("#divSecurity").addClass("nodisp");

            },
            error: function (msg) {
            }
        });
    },
    CheckApporvelIncharge: function (context) {

        

        $.ajax({
            type: 'POST',
            url: window.location.origin + "/Workflow/CheckApprover",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify({ AppID: $app.getAppID(), Empid: $('#Empid').val(), Limitation: context }),
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);

              //  $.each(out1, function (index, SiteMaster) {

                    if (out1.InchargeID == 1) {
                        $masterGrid.ApprovalNo = 1;
                        $("#divInchargeID").removeClass("nodisp");
                        $("#divInchargeID").addClass("form-group col-sm-12 col-md-2 left_right_2padding ApporvelLevel");
                        $('#divInchargeID  .step').text($masterGrid.ApprovalNo);

                    }
                    else if (out1.InchargeID == 0) {
                       
                        $("#divInchargeID").removeClass("form-group col-sm-12 col-md-2 left_right_2padding");
                        $("#divInchargeID").addClass("nodisp");
                        $('.InchargeID').each(function () { $(this).removeClass('Reqrd') });
                        $('.InchargeID').each(function () { $(this).parent().css('display', 'none') });
                        $("#divInchargeID").remove();
                    }

                    if (out1.HeadofdepID == 1) {
                        $masterGrid.ApprovalNo = $masterGrid.ApprovalNo+1;
                        $("#divHeadofdepID").removeClass("nodisp");
                        $("#divHeadofdepID").addClass("form-group col-sm-12 col-md-2 left_right_2padding ApporvelLevel");
                        $('#divHeadofdepID .step').text($masterGrid.ApprovalNo);
                    }
                    else if (out1.HeadofdepID == 0) {
                        {                           
                            $("#divHeadofdepID").removeClass("form-group col-sm-12 col-md-2 left_right_2padding");
                            $("#divHeadofdepID").addClass("nodisp");
                            $('.HeadofdepID').each(function () { $(this).removeClass('Reqrd') });
                            $('.HeadofdepID').each(function () { $(this).parent().css('display', 'none') });
                            $("#divHeadofdepID").remove();
                        }

                    }


            //    });

            },
            error: function (msg) {
            }
        });
    },
    UpdatePID: function UpdatePID(ID) {
        $.ajax({
            url: window.location.origin + '/Workflow/PIDUpdate',
            data: JSON.stringify({ "PID": ID, AppID: $app.getAppID() }),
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

    GetSalaryGrade: function GetSalaryGrade(spname, parameter, Serviceapp) {
        $.ajax({
            url: window.location.origin + "/Application/DynamicaccessList",
            data: JSON.stringify({ SP_Name: spname, Parameters: parameter, app: Serviceapp }),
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


                            var regex = /\d+/g;                    
                            var string = results[0].SalaryGrade;
                            var matches = string.match(regex);
                            $APPmasterGrid.CheckSalaryGrade = matches;


                        }
                }

                $app.CheckSessionExpired(jsonResult);
            },
            complete: function () {

                if ($APPmasterGrid.CheckSalaryGrade != '') {
                    if (parseInt($APPmasterGrid.CheckSalaryGrade[0]) < 6) {
                        $("#divBU_Head").remove();
                    }
                }

            },
            error: function () {
            }
        });
    },
    AddRow: function (e, ID) {
        var Total = parseInt($("#ApprovalLevelCount").val())

        if (parseInt(Total) <= 24) {

            Total = parseInt($("#ApprovalLevelCount").val()) + 1;
            $("#ApprovalLevelCount").val(Total);
            $("#Genrow_" + ID + "").after("<div class='row rowMove'  id='Genrow_" + Total + "'> <div class='form-group col-sm-12 col-md-2 resp botbor'><input class='form-control ApprovalLevel ' id='txtApprovalLevel_" + Total + "' type='text' placeholder='Approval Name' value=''> </div><div class='nodisp' id='CSLimitation_" + Total + "'><input class='form-control DayCount ' onkeypress='return $validator.IsNumeric(event, this.id);' id='App_DayCount" + Total + "' type='text' placeholder='Limitation Day count' value=''> </div><div class='form-group col-sm-12 col-md-1 resp left_right_2padding w100p botbor'><div class='centerdiv'><input class='form-check-input IsActive'  onchange='return $APPmasterGrid.LevelCheckBox(event, this.id);' checked='checked' id='chk_IsActive_" + Total + "' type='checkbox'></div></div><div class='form-group col-sm-12 col-md-2 resp left_right_2padding botbor'><span class='' id='CSApproverID_" + Total + "'><input class='form-control ApproverID ' id='txtApproverID_" + Total + "' type='text' value=''></span><span class='nodisp' id='CSEmployerID_" + Total + "'><select id='ddlTypeEmployer_" + Total + "' onchange='$APPmasterGrid.LevelddlCheck(" + Total + ");' class='form-control ddlTypeEmployer'><option value='Select'>Select</option><option value='Incharge'>Incharge</option><option selected='selected' value='Head of Dep'>Head of Dep</option></select></span></div><div class='form-group col-sm-12 col-md-2 resp left_right_2padding botbor'><input class='form-control Deputy' id='txtDeputyID_" + Total + "' type='text' value=''></div><div class='form-group col-sm-12 col-md-2 resp left_right_2padding custom'><button class='btnAdd' id='btnAdd_" + ID + "'  onClick='return $APPmasterGrid.AddRow(event, " + ID + ");' >Add</button>   <button class='btnRemove' onClick='return $APPmasterGrid.RemoveRow(event, " + Total + ");'>Remove</button></div></div>");
        }
        else {
            $app.showAlert("Approval Count must be less than 25 or equal", 4);
        }
    },
    RemoveRow: function (e, ID) {

        if (confirm('Are you sure ,do you want to Remove All?')) {
        }
        else {
            return false;
        }
        $("#Genrow_" + ID + "").remove();
        var Total = parseInt($("#ApprovalLevelCount").val())
        Total = parseInt($("#ApprovalLevelCount").val()) - 1;
        $("#ApprovalLevelCount").val(Total);

    },

}