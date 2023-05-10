/// <reference path="TestJson.js" />
/// <reference path="Login.js" />
/// <reference path="Login.js" />
/// <reference path="Login.js" />


$OpexWF = {

    RData: [],
    EditData: [],
    EditResult: '',
    ParentID: 0,
    CParentID: 0,
    CTDID: 0,
    Site: '',
    TNLX_NBB_FP: "TNLX NBB FP",
    TNLX_NBB_SP: "TNLX NBB SP",
    TNLX_NON_NBB_XM: "TNLX NON NBB - XM",
    TNLVI_NBB_MB_FP: "TNLVI NBB MB FP",
    TNLVI_NON_NBB_XM: "TNLVI NON NBB - XM",
    prev: '',
    EditText: [],
    CountK: 1,
    

    CheckAppLoad: function () {



        //For Opex WF      

        $('#btne-Approved').hide();
        $('#btne-Approve-Gen-Validation').show();

        $('#DataShow').append(" <h5 class='box-title text-center'>Monthly Budget</h5>  <div id='tblGetUserData' class='box-body table-responsive  '>Monthly Budget</div>");

        $("<h5 class='box-title text-center' id='Title1' >Head Count Details</h5> <div id='tblGetGrid1' class='box-body table-responsive left25padding '></div>").insertAfter('#DataShow');

        $("<h5 class='box-title text-center' id='Title2' >Grid 1</h5> <div id='tblGetGrid2' class='box-body table-responsiveleft25padding '></div>").insertAfter('#tblGetGrid1');

        $("<h5 class='box-title text-center' id='Title3' >Grid 2</h5> <div id='tblGetGrid3' class='box-body table-responsiveleft25padding '></div>").insertAfter('#tblGetGrid2');

        $("<h5 class='box-title text-center' id='Title4' >Grid 3</h5> <div id='tblGetGrid4' class='box-body table-responsiveleft25padding '></div>").insertAfter('#tblGetGrid3');

        //$("<h5 class='box-title text-center' id='Title5' >Grid 4</h5> <div id='tblGetGrid5' class='box-body table-responsiveleft25padding nodisp'></div>").insertAfter('#tblGetGrid4');

        //$("<h5 class='box-title text-center' id='Title6' >Grid 5</h5> <div id='tblGetGrid6' class='box-body table-responsiveleft25padding nodisp'></div>").insertAfter('#tblGetGrid5');

        if ($app.WFApp_Name == "TestForm9" || $app.WFApp_Name == "opex") {
            $('#tblGetUserHistoryListData').addClass("nodisp");
            $('#btnStaysave').removeClass("nodisp");
        }
        else {
            $('#tblGetUserHistoryListData').removeClass("nodisp");
        }


    },

    GetData: function () {

        $.ajax({
            url: window.location.origin + "/Workflow/" + id,
            data: JSON.stringify({ pid: $masterGrid.SPID, userId: 1, approveFlag: 1, AppID: $app.AppId, FromDate: $('#txt' + fileName + 'fromdate').val(), ToDate: $('#txt' + fileName + 'todate').val(), FilterColumn: "W.APP_CODE" }),
            dataType: "json",
            contentType: "application/json",
            type: "POST",
            success: function (jsonResult) {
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


                        if ($app.WFAppId == "4217" || $app.WFAppId == "4218" || $app.WFApp_Name == "ResignationFormReqForm") {

                            $masterGrid.ImportDoc("CD", "0", $masterGrid.SPID, $app.AppId, null, "AttachedDocument");
                            var RowsDateCheck = $("#tblMasterGirdGetUserHistoryListData").dataTable().fnGetNodes();

                            $masterGrid.getEmpInfo($(RowsDateCheck[0]).find("td:nth-child(6)").html(), "Emp_Info", "REGDetails");
                            $masterGrid.getEmpPhoto($(RowsDateCheck[0]).find("td:nth-child(6)").html(), "EmpPhoto");

                        }





                        if ($app.AppId == "39" || $app.AppId == "28" || $app.WFApp_Name == "Purchase Request" || $app.AppId == "1413" || $app.AppId == "2648" || $app.AppId == "4213") {

                            var results_Data1 = JSON.parse(jsonResult.result[2]);
                            $masterGrid.LoadHeaderData(results_Data1[0]);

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

                $('.dataTables_filter').hide();
                $(".overlay").hide();


            }
        });

    },

    GetGrid: function () {

        var Panel = $(this).attr('id').replace("btn", "");
        var spname = $('.spname').text().trim();
        var parameter = $('.parameter').text().trim();
        var Serviceapp = $('.sapp').text().trim();
        parameter = parameter.replace('empid)', $($app.fileName + ' .empid').val() == undefined ? '' : $($app.fileName + ' .empid').val())
        parameter = parameter.replace('pid)', $($app.fileName + ' .pid').val() == undefined ? '' : $($app.fileName + ' .pid').val())

        $(".overlay").show();

        $.ajax({
            url: window.location.origin + "/Application/Dynamicaccess",
            //data: JSON.stringify({ empid: $('#txt' + Panel + 'Empid').val(), month: $('#slt' + Panel + 'Month').val(), year: $('#slt' + Panel + 'Year').val(), siteId: $('#slt' + Panel + 'Site').val(), LabourCatId: $('#slt' + Panel + 'labourcategory').val(), GroupId: $('#slt' + Panel + 'Group').val() == null ? 0 : $('#slt' + Panel + 'Group').val(), DivisionId: $('#slt' + Panel + 'Division').val() == null ? 0 : $('#slt' + Panel + 'Division').val(), DepartId: $('#slt' + Panel + 'Depart').val() == null ? 0 : $('#slt' + Panel + 'Depart').val(), Fromdate: $('#txt' + Panel + 'fromdate').val(), Todate: $('#txt' + Panel + 'todate').val(), Report: $app.MenuId }),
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
                            var columnsIn = results[0];
                            for (var key in columnsIn) {
                                if ($(window).width() < 600) {
                                    gridObject.push({
                                        'GridColHeader': key,
                                        'GridcssClass': key.indexOf('_TB') > 0 ? 'txtBoxColumn' : key == 'Action' ? 'actionColumn' : key == 'Application_form' ? 'RegAppListDownonly' : key == 'ID' ? 'nodisp' : key == 'Select' ? 'selectColumn' : (key == 'Empid' || key == 'EmployeeName') ? 'nodisp' : ''  //Iproud
                                    });
                                }
                                else {
                                    gridObject.push({
                                        'GridColHeader': key,
                                        'GridcssClass': key.indexOf('_TB') > 0 ? 'txtBoxColumn' : key == 'Action' ? 'actionColumn' : key == 'Application_form' ? 'RegAppListDownonly' : key == 'ID' ? 'nodisp' : key == 'Select' ? 'selectColumn' : key == 'EligibleAccess' ? 'nodisp' : ''
                                    });

                                }
                            }
                            $masterGrid.gridObject = gridObject;
                            $masterGrid.gridData = JSON.parse(jsonResult.result);
                            var modelContent = $masterGrid.createTable($masterGrid.gridObject, Panel);
                            $('#tbl' + Panel).html('');
                            $('#tbl' + Panel).html(modelContent);
                            $masterGrid.LoadMastergrid($masterGrid.gridObject);

                            $masterGrid.GetResForm(value1, "DivForm");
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

    },

    GetDATest: function () {
        //   alert("dsf");
        var uri = 'http://10.208.38.164:9999/Help/Api/GET-api-Mani';



        $.getJSON(uri)
            .done(function (data) {

                $.each(data, function (key, item) {

                    // alert(item)

                    $('<li>', { text: formatItem(item) }).appendTo($('#products'));
                });
            });


    },

    GetDATest2: function () {

        //$.getJSON("TextFile1.json", function (json) {
        //    alert("fdsf");
        //    

        //});


        //  ["[{"ID":"\/Date(1590942617260)\/","TaskName":"USER"…dDate":"31-May-2020 22:00","IP":"120.12.120.12"}]", "[{"Pid":"22647142","FromCostCenter":"RB9B05","Asse…0002348","ModifiedAt":"\/Date(1590942615297)\/"}]"]

        var jsonResult = [{ "name": "John", "birth": "1986-12-14", "city": "New York1" }, { "name": "John1", "birth": "1986-12-15", "city": "New York2" }, { "mani": "John1", "birth": "1986-12-15", "city": "New York3" }, { "kkk": "John1", "birth": "1986-12-15", "city": "New York" }, { "mmmm": "John1", "birth": "1986-12-15", "city": "New York4" }, { "xxxx": "John1", "birth": "1986-12-15", "city": "New York6" }];

        var gridObject = [];
        var Panel = "GetGrid4";
        var results = jsonResult;
        if (results.length > 0) {
            var columnsIn = results[0];
            for (var key in columnsIn) {
                if ($(window).width() < 600) {
                    gridObject.push({
                        'GridColHeader': key,
                        'GridcssClass': key.indexOf('_TB') > 0 ? 'txtBoxColumn' : key == 'Action' ? 'actionColumn' : key == 'Application_form' ? 'RegAppListDownonly' : key == 'ID' ? 'nodisp' : key == 'Select' ? 'selectColumn' : (key == 'Empid' || key == 'EmployeeName') ? 'nodisp' : ''  //Iproud
                    });
                }
                else {
                    gridObject.push({
                        'GridColHeader': key,
                        'GridcssClass': key.indexOf('_TB') > 0 ? 'txtBoxColumn' : key == 'Action' ? 'actionColumn' : key == 'Application_form' ? 'RegAppListDownonly' : key == 'ID' ? 'nodisp' : key == 'Select' ? 'selectColumn' : key == 'EligibleAccess' ? 'nodisp' : ''
                    });

                }
            }

            $masterGrid.gridObject = gridObject;
            $masterGrid.gridData = results;
            var modelContent = $masterGrid.createTable($masterGrid.gridObject, Panel);
            $('#tbl' + Panel).html('');
            $('#tbl' + Panel).html(modelContent);
            $masterGrid.LoadMastergrid($masterGrid.gridObject);

        } else {
            $('#tbl' + Panel).html('');
            $('#tbl' + Panel).html('<i>No Records</i>');
        }




        //if (jsonResult.length > 0) {

        //    var results = jsonResult;


        //    for (var K = 0 ; K < results.length-1 ; K++)
        //    {
        //        var gridObject = [];


        //        var columnsIn = results[0];

        //        for (var key in columnsIn) {


        //            if ($(window).width() < 600) {
        //                gridObject.push({
        //                    'GridColHeader': key,
        //                    'GridcssClass': key.indexOf('_TB') > 0 ? 'txtBoxColumn' : key == 'Action' ? 'actionColumn' : key == 'Application_form' ? 'RegAppListDownonly' : key == 'ID' ? 'nodisp' : key == 'Select' ? 'selectColumn' : (key == 'Empid' || key == 'EmployeeName') ? 'nodisp' : ''  //Iproud
        //                });
        //            }
        //            else {
        //                gridObject.push({
        //                    'GridColHeader': key,
        //                    'GridcssClass': key.indexOf('_TB') > 0 ? 'txtBoxColumn' : key == 'Action' ? 'actionColumn' : key == 'Application_form' ? 'RegAppListDownonly' : key == 'ID' ? 'nodisp' : key == 'Select' ? 'selectColumn' : key == 'EligibleAccess' ? 'nodisp' : ''
        //                });

        //            }                   


        //        }
        //        $masterGrid.gridObject = gridObject;
        //        $masterGrid.gridData = jsonResult;
        //        var modelContent = $masterGrid.createTable($masterGrid.gridObject, "tblGetGrid" + K + "");

        //        
        //        $("#tblGetGrid" + K + "").html('');
        //        $("#tblGetGrid" + K + "").html(modelContent);
        //        

        //        $masterGrid.LoadMastergrid($masterGrid.gridObject);
        //        

        //    }


        //}



        //$.ajax({
        //    url: 'http://10.208.38.164:9999/Help/Api/GET-api-Mani',
        //    dataType: "json",
        //    contentType: "application/json",
        //    type: "GET",
        //    data: JSON.stringify({ }),
        //    success: function (data, status) {
        //        alert("ggg");
        //        
        //        return console.log("The returned data", data);
        //    },
        //    beforeSend: function (xhr, settings) {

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
    getUC: function () {
         
        

        $.ajax({
            url: window.location.origin + "/Home/Opex",
            dataType: "html",
            type: "POST",
            success: function (data) {
                
                $("#tblGetUserData").html(data);
           
                if ($masterGrid.ApoverDetails[0].CTaskName == "null") {
                    $masterGrid.ApoverDetails[0].CTaskName = "";
                }

                var ParamData = { pid: $masterGrid.SPID, tid: $masterGrid.ApoverDetails[0].CTID, Taskname: $masterGrid.ApoverDetails[0].CTaskName }
                url = 'https://eopex.rsmipl.com/api/DBContex/Getbudgetappdet';

                $OpexWF.GenApiData1(url, ParamData);




                //var RecivedData = "[[{\"RowNumber\":1,\"Category\":\"FC\",\"Element\":\"MO-Repairs \& Maint. - Machine spres,WH machine service etc\",\"GL\":\"\",\"Method\":\"\",\"TNLX NBB FP\":0,\"TNLX NBB SP\":0,\"TNLX NON NBB - XM\":0,\"TNLVI NBB MB FP\":0,\"TNLVI NON NBB - XM\":25001,\"Grand Total\":25001,\"Type\":\"Parent\",\"Remarks\":\"\",\"Title\":\"Monthly Budget\"},{\"RowNumber\":2,\"Category\":\"FC\",\"Element\":\"MO-Repairs \& Maint. - Machine spres,WH machine service etc\",\"GL\":\"4105320700 - MO-Repairs \& Maintenance-Spare\",\"Method\":\"AmountBased\",\"TNLX NBB FP\":0,\"TNLX NBB SP\":0,\"TNLX NON NBB - XM\":0,\"TNLVI NBB MB FP\":0,\"TNLVI NON NBB - XM\":25001,\"Grand Total\":25001,\"Type\":\"Child\",\"Remarks\":\"\",\"Title\":\"Monthly Budget\"},{\"RowNumber\":3,\"Category\":\"VC\",\"Element\":\"MO-Processing Expense - Testing and inspection and calibration\",\"GL\":\"\",\"Method\":\"\",\"TNLX NBB FP\":0,\"TNLX NBB SP\":0,\"TNLX NON NBB - XM\":0,\"TNLVI NBB MB FP\":0,\"TNLVI NON NBB - XM\":6009,\"Grand Total\":6009,\"Type\":\"Parent\",\"Remarks\":\"\",\"Title\":\"Monthly Budget\"},{\"RowNumber\":4,\"Category\":\"VC\",\"Element\":\"MO-Processing Expense - Testing and inspection and calibration\",\"GL\":\"4105260100 - MO-Testing \& Inspection-Testin\",\"Method\":\"AmountBased\",\"TNLX NBB FP\":0,\"TNLX NBB SP\":0,\"TNLX NON NBB - XM\":0,\"TNLVI NBB MB FP\":0,\"TNLVI NON NBB - XM\":6009,\"Grand Total\":6009,\"Type\":\"Child\",\"Remarks\":\"\",\"Title\":\"Monthly Budget\"},{\"RowNumber\":5,\"Category\":\"FC\",\"Element\":\"MO-Office Expense - Printing, Stationery, Others\",\"GL\":\"\",\"Method\":\"\",\"TNLX NBB FP\":0,\"TNLX NBB SP\":0,\"TNLX NON NBB - XM\":0,\"TNLVI NBB MB FP\":2268,\"TNLVI NON NBB - XM\":8289,\"Grand Total\":10557,\"Type\":\"Parent\",\"Remarks\":\"\",\"Title\":\"Monthly Budget\"},{\"RowNumber\":6,\"Category\":\"FC\",\"Element\":\"MO-Office Expense - Printing, Stationery, Others\",\"GL\":\"4105510100 - MO-Office Expense-Stationery\",\"Method\":\"LineBased\",\"TNLX NBB FP\":0,\"TNLX NBB SP\":0,\"TNLX NON NBB - XM\":0,\"TNLVI NBB MB FP\":2268,\"TNLVI NON NBB - XM\":8289,\"Grand Total\":10557,\"Type\":\"Child\",\"Remarks\":\"\",\"Title\":\"Monthly Budget\"},{\"RowNumber\":7,\"Category\":\"DL\",\"Element\":\"MO-Labor Protection - EST coat\",\"GL\":\"\",\"Method\":\"\",\"TNLX NBB FP\":0,\"TNLX NBB SP\":0,\"TNLX NON NBB - XM\":0,\"TNLVI NBB MB FP\":2400,\"TNLVI NON NBB - XM\":8775,\"Grand Total\":11175,\"Type\":\"Parent\",\"Remarks\":\"\",\"Title\":\"Monthly Budget\"},{\"RowNumber\":8,\"Category\":\"DL\",\"Element\":\"MO-Labor Protection - EST coat\",\"GL\":\"4105170100 - MO-Labor Protection Expense-Wo\",\"Method\":\"LineBased\",\"TNLX NBB FP\":0,\"TNLX NBB SP\":0,\"TNLX NON NBB - XM\":0,\"TNLVI NBB MB FP\":2400,\"TNLVI NON NBB - XM\":8775,\"Grand Total\":11175,\"Type\":\"Child\",\"Remarks\":\"\",\"Title\":\"Monthly Budget\"},{\"RowNumber\":9,\"Category\":\"VC\",\"Element\":\"MO-Consumable - Consumable\",\"GL\":\"\",\"Method\":\"\",\"TNLX NBB FP\":0,\"TNLX NBB SP\":0,\"TNLX NON NBB - XM\":0,\"TNLVI NBB MB FP\":668,\"TNLVI NON NBB - XM\":975,\"Grand Total\":1643,\"Type\":\"Parent\",\"Remarks\":\"\",\"Title\":\"Monthly Budget\"},{\"RowNumber\":10,\"Category\":\"VC\",\"Element\":\"MO-Consumable - Consumable\",\"GL\":\"4105210000 - MO-consumables\",\"Method\":\"LineBased\",\"TNLX NBB FP\":0,\"TNLX NBB SP\":0,\"TNLX NON NBB - XM\":0,\"TNLVI NBB MB FP\":668,\"TNLVI NON NBB - XM\":975,\"Grand Total\":1643,\"Type\":\"Child\",\"Remarks\":\"\",\"Title\":\"Monthly Budget\"},{\"RowNumber\":11,\"Category\":\"Total\",\"Element\":\"\",\"GL\":\"\",\"Method\":\"\",\"TNLX NBB FP\":0,\"TNLX NBB SP\":0,\"TNLX NON NBB - XM\":0,\"TNLVI NBB MB FP\":5336,\"TNLVI NON NBB - XM\":49049,\"Grand Total\":54385,\"Type\":\"\",\"Remarks\":\"\",\"Title\":\"Monthly Budget\"}],[{\"GL\":\"4105170100 - MO-Labor Protection Expense-Wo\",\"Amount\":21600.00},{\"GL\":\"4105210000 - MO-consumables\",\"Amount\":2999.99},{\"GL\":\"4105260100 - MO-Testing \& Inspection-Testin\",\"Amount\":5998.08},{\"GL\":\"4105320700 - MO-Repairs \& Maintenance-Spare\",\"Amount\":24992.05},{\"GL\":\"4105510100 - MO-Office Expense-Stationery\",\"Amount\":20399.97},{\"GL\":\"TOTAL\",\"Amount\":75990.09}],[{\"Source\":\"Payroll\",\"LabourType\":\"\",\"DL\":149,\"FGT\":0,\"TECH 3\":5,\"ENG 1\":42,\"ENG 2\":22,\"ENG 3\":6,\"ENG 4\":2,\"ENG 5\":2,\"ENG 6\":0,\"ENG 7\":1,\"ENG 8\":0,\"ENG 9\":0,\"Title\":\"Head Count Details\"},{\"Source\":\"PMS\",\"LabourType\":\"IDL\",\"DL\":0,\"FGT\":0,\"TECH 3\":0,\"ENG 1\":1,\"ENG 2\":2,\"ENG 3\":7,\"ENG 4\":2,\"ENG 5\":2,\"ENG 6\":0,\"ENG 7\":1,\"ENG 8\":0,\"ENG 9\":0,\"Title\":\"Head Count Details\"},{\"Source\":\"PMS\",\"LabourType\":\"DL2\",\"DL\":165,\"FGT\":0,\"TECH 3\":5,\"ENG 1\":42,\"ENG 2\":19,\"ENG 3\":0,\"ENG 4\":0,\"ENG 5\":0,\"ENG 6\":0,\"ENG 7\":0,\"ENG 8\":0,\"ENG 9\":0,\"Title\":\"Head Count Details\"},{\"Source\":\"PMS\",\"LabourType\":\"DL\",\"DL\":20,\"FGT\":0,\"TECH 3\":0,\"ENG 1\":0,\"ENG 2\":0,\"ENG 3\":0,\"ENG 4\":0,\"ENG 5\":0,\"ENG 6\":0,\"ENG 7\":0,\"ENG 8\":0,\"ENG 9\":0,\"Title\":\"Head Count Details\"},{\"Source\":\"PMS Total\",\"LabourType\":\"\",\"DL\":185,\"FGT\":0,\"TECH 3\":5,\"ENG 1\":43,\"ENG 2\":21,\"ENG 3\":7,\"ENG 4\":2,\"ENG 5\":2,\"ENG 6\":0,\"ENG 7\":1,\"ENG 8\":0,\"ENG 9\":0,\"Title\":\"Head Count Details\"}]]";





            },
            error: function (jqXHR, textStatus, errorThrown) {

            },
            complete: function () {



                var RowsDateCheck = $("#tblMasterGirdGetUserHistoryListData").dataTable().fnGetNodes();
                $OpexWF.Site = $(RowsDateCheck[0]).find("td:nth-child(4)").html();
                //alert($OpexWF.Site);
                if ($OpexWF.Site == "AP") {
                    $OpexWF.TNLX_NBB_FP = "APLX NBB FP",
                    $OpexWF.TNLX_NBB_SP = "APLX NBB SP",
                    $OpexWF.TNLX_NON_NBB_XM = "APLX NON NBB - XM",
                    $OpexWF.TNLVI_NBB_MB_FP = "APLVI NBB MB FP",
                    $OpexWF.TNLVI_NON_NBB_XM = "APLVI NON NBB - XM"
                }


            }

        });


    },
    EditgetUC: function (EditType) {


        var tempArray = [], uniqueValueCollection = [];
        let reversedArray = $OpexWF.EditData.reverse();
        $.each(reversedArray, function (index, value) {
            var X = JSON.parse(value);
            if ($.inArray(X.RowID, tempArray) === -1) {
                tempArray.push(X.RowID);
                uniqueValueCollection.push(value);
            }
        });


        // var result = JSON.stringify(uniqueValueCollection);
        $OpexWF.EditData = uniqueValueCollection.reverse();

        var PostData = JSON.stringify($OpexWF.EditData);

        var PostData1 = PostData.replace(/\"/g, "");
        //var ParamData = { budgetupddet: PostData1 }
        var ParamData = { budgetupddet: PostData1, EditType: EditType, PID: $masterGrid.SPID }

        var url = 'https://eopex.rsmipl.com/api/DBContex/UpdateBudget';
        $OpexWF.GenApiData1(url, ParamData);

        //var ParamData = { pid: $masterGrid.SPID, tid: $masterGrid.ApoverDetails[0].CTID, Taskname: $masterGrid.ApoverDetails[0].CTaskName }
        //url = 'https://eopex.rsmipl.com/api/DBContex/Getbudgetappdet';

        $OpexWF.GenApiData1(url, ParamData);



    },

    GenApiData: function () {


        var request = $.ajax({
            url: 'https://eopex.rsmipl.com/api/DBContex/Getbudgetappdet?',
            type: 'GET',
            data: { pid: "23303384", tid: "2", Taskname: "" },
            contentType: 'application/json; charset=utf-8'
        });

        request.done(function (data) {

            Console.log(data);
            // your success code here
        });

        request.fail(function (jqXHR, textStatus) {
            // your failure code here
        });



    },
    GenApiData1: function (Url, ParamData) {

        //var person = { pid:"23303384", tid:"2", Taskname:"" } 

        $.ajax({
            type: 'POST',
            url: Url,
            data: JSON.stringify(ParamData),
            contentType: 'application/json; charset=utf-8',
            dataType: 'json',
            success: function (data) {

                

                if (data == "updated") {
                    if ($OpexWF.EditData.length > 0) {

                        $OpexWF.EditResult = data;

                    }
                }
                else {
                    //console.log(data);
                    $OpexWF.RData = data;

                    var JRecivedData = JSON.parse($OpexWF.RData);

                    for (var K = 1 ; K < JRecivedData.length ; K++) {

                        var columnsIn1 = JRecivedData[K];
                        var columnsIn = columnsIn1[0];
                        var TitleofGrid = '';

                        for (var key in columnsIn) {

                            if (key == 'Title') {
                                TitleofGrid = columnsIn[key];
                            }
                        }

                        //var J = K + 1;

                        // var id = "tblGetGrid" + K + "";
                        // var Titleid = "Title" + K + "";

                        // $("#" + Titleid + "").html(TitleofGrid);
                        //$("#" + id + "").removeClass("nodisp");

                        //if (JRecivedData.length > 0) {
                        //    var J = K - 1;
                        //    if (K == 1) {
                        //        $("<h5 class='box-title text-center'>" + TitleofGrid + "jjjjjj</h5> <div id='tblGetGrid" + K + "' class='box-body table-responsive left25padding '></div>").insertAfter('#DataShow');
                        //    }
                        //    else {
                        //        $("<h5 class='box-title text-center'>" + TitleofGrid + "</h5> <div id='tblGetGrid" + K + "' class='box-body table-responsive left25padding '></div>").insertAfter('#tblGetGrid' + J + '');
                        //    }
                        //}
                    }

                }
            }

        });


    },

    GenApiData2: function () {




        var RecivedData = "[[{\"Source\":\"Payroll\",\"LabourType\":\"\",\"DL\":149,\"FGT\":0,\"TECH 3\":5,\"ENG 1\":42,\"ENG 2\":22,\"ENG 3\":6,\"ENG 4\":2,\"ENG 5\":2,\"ENG 6\":0,\"ENG 7\":1,\"ENG 8\":0,\"ENG 9\":0},{\"Source\":\"PMS\",\"LabourType\":\"IDL\",\"DL\":0,\"FGT\":0,\"TECH 3\":0,\"ENG 1\":1,\"ENG 2\":2,\"ENG 3\":7,\"ENG 4\":2,\"ENG 5\":2,\"ENG 6\":0,\"ENG 7\":1,\"ENG 8\":0,\"ENG 9\":0},{\"Source\":\"PMS\",\"LabourType\":\"DL2\",\"DL\":165,\"FGT\":0,\"TECH 3\":5,\"ENG 1\":42,\"ENG 2\":19,\"ENG 3\":0,\"ENG 4\":0,\"ENG 5\":0,\"ENG 6\":0,\"ENG 7\":0,\"ENG 8\":0,\"ENG 9\":0},{\"Source\":\"PMS\",\"LabourType\":\"DL\",\"DL\":20,\"FGT\":0,\"TECH 3\":0,\"ENG 1\":0,\"ENG 2\":0,\"ENG 3\":0,\"ENG 4\":0,\"ENG 5\":0,\"ENG 6\":0,\"ENG 7\":0,\"ENG 8\":0,\"ENG 9\":0},{\"Source\":\"PMS Total\",\"LabourType\":\"\",\"DL\":185,\"FGT\":0,\"TECH 3\":5,\"ENG 1\":43,\"ENG 2\":21,\"ENG 3\":7,\"ENG 4\":2,\"ENG 5\":2,\"ENG 6\":0,\"ENG 7\":1,\"ENG 8\":0,\"ENG 9\":0}],[{\"RowNumber\":1,\"Category\":\"FC\",\"Element\":\"MO-Repairs \& Maint. - Machine spres,WH machine service etc\",\"GL\":\"\",\"Method\":\"\",\"TNLX NBB FP\":0,\"TNLX NBB SP\":0,\"TNLX NON NBB - XM\":0,\"TNLVI NBB MB FP\":0,\"TNLVI NON NBB - XM\":25001,\"Grand Total\":25001,\"Type\":\"Parent\",\"Remarks\":\"\"},{\"RowNumber\":2,\"Category\":\"FC\",\"Element\":\"MO-Repairs \& Maint. - Machine spres,WH machine service etc\",\"GL\":\"4105320700 - MO-Repairs \& Maintenance-Spare\",\"Method\":\"AmountBased\",\"TNLX NBB FP\":0,\"TNLX NBB SP\":0,\"TNLX NON NBB - XM\":0,\"TNLVI NBB MB FP\":0,\"TNLVI NON NBB - XM\":25001,\"Grand Total\":25001,\"Type\":\"Child\",\"Remarks\":\"\"},{\"RowNumber\":3,\"Category\":\"VC\",\"Element\":\"MO-Processing Expense - Testing and inspection and calibration\",\"GL\":\"\",\"Method\":\"\",\"TNLX NBB FP\":0,\"TNLX NBB SP\":0,\"TNLX NON NBB - XM\":0,\"TNLVI NBB MB FP\":0,\"TNLVI NON NBB - XM\":6009,\"Grand Total\":6009,\"Type\":\"Parent\",\"Remarks\":\"\"},{\"RowNumber\":4,\"Category\":\"VC\",\"Element\":\"MO-Processing Expense - Testing and inspection and calibration\",\"GL\":\"4105260100 - MO-Testing \& Inspection-Testin\",\"Method\":\"AmountBased\",\"TNLX NBB FP\":0,\"TNLX NBB SP\":0,\"TNLX NON NBB - XM\":0,\"TNLVI NBB MB FP\":0,\"TNLVI NON NBB - XM\":6009,\"Grand Total\":6009,\"Type\":\"Child\",\"Remarks\":\"\"},{\"RowNumber\":5,\"Category\":\"FC\",\"Element\":\"MO-Office Expense - Printing, Stationery, Others\",\"GL\":\"\",\"Method\":\"\",\"TNLX NBB FP\":0,\"TNLX NBB SP\":0,\"TNLX NON NBB - XM\":0,\"TNLVI NBB MB FP\":2268,\"TNLVI NON NBB - XM\":8289,\"Grand Total\":10557,\"Type\":\"Parent\",\"Remarks\":\"\"},{\"RowNumber\":6,\"Category\":\"FC\",\"Element\":\"MO-Office Expense - Printing, Stationery, Others\",\"GL\":\"4105510100 - MO-Office Expense-Stationery\",\"Method\":\"LineBased\",\"TNLX NBB FP\":0,\"TNLX NBB SP\":0,\"TNLX NON NBB - XM\":0,\"TNLVI NBB MB FP\":2268,\"TNLVI NON NBB - XM\":8289,\"Grand Total\":10557,\"Type\":\"Child\",\"Remarks\":\"\"},{\"RowNumber\":7,\"Category\":\"DL\",\"Element\":\"MO-Labor Protection - EST coat\",\"GL\":\"\",\"Method\":\"\",\"TNLX NBB FP\":0,\"TNLX NBB SP\":0,\"TNLX NON NBB - XM\":0,\"TNLVI NBB MB FP\":2400,\"TNLVI NON NBB - XM\":8775,\"Grand Total\":11175,\"Type\":\"Parent\",\"Remarks\":\"\"},{\"RowNumber\":8,\"Category\":\"DL\",\"Element\":\"MO-Labor Protection - EST coat\",\"GL\":\"4105170100 - MO-Labor Protection Expense-Wo\",\"Method\":\"LineBased\",\"TNLX NBB FP\":0,\"TNLX NBB SP\":0,\"TNLX NON NBB - XM\":0,\"TNLVI NBB MB FP\":2400,\"TNLVI NON NBB - XM\":8775,\"Grand Total\":11175,\"Type\":\"Child\",\"Remarks\":\"\"},{\"RowNumber\":9,\"Category\":\"VC\",\"Element\":\"MO-Consumable - Consumable\",\"GL\":\"\",\"Method\":\"\",\"TNLX NBB FP\":0,\"TNLX NBB SP\":0,\"TNLX NON NBB - XM\":0,\"TNLVI NBB MB FP\":668,\"TNLVI NON NBB - XM\":975,\"Grand Total\":1643,\"Type\":\"Parent\",\"Remarks\":\"\"},{\"RowNumber\":10,\"Category\":\"VC\",\"Element\":\"MO-Consumable - Consumable\",\"GL\":\"4105210000 - MO-consumables\",\"Method\":\"LineBased\",\"TNLX NBB FP\":0,\"TNLX NBB SP\":0,\"TNLX NON NBB - XM\":0,\"TNLVI NBB MB FP\":668,\"TNLVI NON NBB - XM\":975,\"Grand Total\":1643,\"Type\":\"Child\",\"Remarks\":\"\"},{\"RowNumber\":11,\"Category\":\"Total\",\"Element\":\"\",\"GL\":\"\",\"Method\":\"\",\"TNLX NBB FP\":0,\"TNLX NBB SP\":0,\"TNLX NON NBB - XM\":0,\"TNLVI NBB MB FP\":5336,\"TNLVI NON NBB - XM\":49049,\"Grand Total\":54385,\"Type\":\"\",\"Remarks\":\"\"}]]";

        var JRecivedData = JSON.parse(RecivedData);

        var results1 = JSON.parse(JRecivedData);
        if (JRecivedData.length > 0) {

            var results = JRecivedData;

            for (var K = 0 ; K < results.length ; K++) {

                var gridObject = [];

                var columnsIn = results[K];

                for (var key in columnsIn) {


                    if ($(window).width() < 600) {
                        gridObject.push({
                            'GridColHeader': key,
                            'GridcssClass': key.indexOf('_TB') > 0 ? 'txtBoxColumn' : key == 'Action' ? 'actionColumn' : key == 'Application_form' ? 'RegAppListDownonly' : key == 'ID' ? 'nodisp' : key == 'Select' ? 'selectColumn' : (key == 'Empid' || key == 'EmployeeName') ? 'nodisp' : ''  //Iproud
                        });
                    }
                    else {
                        gridObject.push({
                            'GridColHeader': key,
                            'GridcssClass': key.indexOf('_TB') > 0 ? 'txtBoxColumn' : key == 'Action' ? 'actionColumn' : key == 'Application_form' ? 'RegAppListDownonly' : key == 'ID' ? 'nodisp' : key == 'Select' ? 'selectColumn' : key == 'EligibleAccess' ? 'nodisp' : ''
                        });

                    }


                }
                $masterGrid.gridObject = gridObject;
                $masterGrid.gridData = results1[K]
                var modelContent = $masterGrid.createTable($masterGrid.gridObject, "tblGetGrid" + K + "");
                //$('#tbl' + Panel).html('');
                //$('#tbl' + Panel).html(modelContent);

                $("#tblGetGrid" + K + "").html('');
                $("#tblGetGrid" + K + "").html(modelContent);


                $masterGrid.LoadMastergrid($masterGrid.gridObject);


            }

        }
    },

    GenCommonGrid: function (context, Panel) {

        

        //Promise.delay(5000).then(function () {
        //    console.log("500 ms passed");
        //    return "Hello world";
        //})

      

        if (context.length > 0) {

            
           var jsonResult = context;
           // var jsonResult = [{ "name": "John", "birth": "1986-12-14", "city": "New York1" }, { "name": "John1", "birth": "1986-12-15", "city": "New York2" }, { "mani": "John1", "birth": "1986-12-15", "city": "New York3" }, { "kkk": "John1", "birth": "1986-12-15", "city": "New York" }, { "mmmm": "John1", "birth": "1986-12-15", "city": "New York4" }, { "xxxx": "John1", "birth": "1986-12-15", "city": "New York6" }];

            var gridObject = [];
            //var Panel = "GetGrid4";
            var results = jsonResult;
            if (results.length > 0) {
                var columnsIn = results[0];
                for (var key in columnsIn) {
                    if ($(window).width() < 600) {
                        gridObject.push({
                            'GridColHeader': key,
                            'GridcssClass': key.indexOf('_TB') > 0 ? 'txtBoxColumn' : key == 'Action' ? 'actionColumn' : key == 'Application_form' ? 'RegAppListDownonly' : key == 'ID' ? 'nodisp' : key == 'Title' ? 'nodisp' : key == 'Select' ? 'selectColumn' : (key == 'Empid' || key == 'EmployeeName') ? 'nodisp' : ''  //Iproud
                        });
                    }
                    else {
                        gridObject.push({
                            'GridColHeader': key,
                            'GridcssClass': key.indexOf('_TB') > 0 ? 'txtBoxColumn' : key == 'Action' ? 'actionColumn' : key == 'Application_form' ? 'RegAppListDownonly' : key == 'ID' ? 'nodisp' : key == 'Title' ? 'nodisp' : key == 'Select' ? 'selectColumn' : key == 'EligibleAccess' ? 'nodisp' : ''
                        });

                    }
                }
               
                $masterGrid.gridObject = gridObject;
                $masterGrid.gridData = results;
                var modelContent = $masterGrid.createTable($masterGrid.gridObject, Panel);
                $('#tbl' + Panel).html('');
                $('#tbl' + Panel).html(modelContent);
               // $masterGrid.LoadMastergrid($masterGrid.gridObject);

            } else {
                $('#tbl' + Panel).html('');
                $('#tbl' + Panel).html('<i>No Records</i>');
            }

        }
        
    },

    GenCommonGridLoad: function (context, Panel) {

        

        //Promise.delay(5000).then(function () {
        //    console.log("500 ms passed");
        //    return "Hello world";
        //})

      

        if (context.length > 0) {

            
            var jsonResult = context;
            // var jsonResult = [{ "name": "John", "birth": "1986-12-14", "city": "New York1" }, { "name": "John1", "birth": "1986-12-15", "city": "New York2" }, { "mani": "John1", "birth": "1986-12-15", "city": "New York3" }, { "kkk": "John1", "birth": "1986-12-15", "city": "New York" }, { "mmmm": "John1", "birth": "1986-12-15", "city": "New York4" }, { "xxxx": "John1", "birth": "1986-12-15", "city": "New York6" }];

            var gridObject = [];
            //var Panel = "GetGrid4";
            var results = jsonResult;
            if (results.length > 0) {
                var columnsIn = results[0];
                for (var key in columnsIn) {
                    if ($(window).width() < 600) {
                        gridObject.push({
                            'GridColHeader': key,
                            'GridcssClass': key.indexOf('_TB') > 0 ? 'txtBoxColumn' : key == 'Action' ? 'actionColumn' : key == 'Application_form' ? 'RegAppListDownonly' : key == 'ID' ? 'nodisp' : key == 'Title' ? 'nodisp' : key == 'Select' ? 'selectColumn' : (key == 'Empid' || key == 'EmployeeName') ? 'nodisp' : ''  //Iproud
                        });
                    }
                    else {
                        gridObject.push({
                            'GridColHeader': key,
                            'GridcssClass': key.indexOf('_TB') > 0 ? 'txtBoxColumn' : key == 'Action' ? 'actionColumn' : key == 'Application_form' ? 'RegAppListDownonly' : key == 'ID' ? 'nodisp' : key == 'Title' ? 'nodisp' : key == 'Select' ? 'selectColumn' : key == 'EligibleAccess' ? 'nodisp' : ''
                        });

                    }
                }
               
                $masterGrid.gridObject = gridObject;
                $masterGrid.gridData = results;
                var modelContent = $masterGrid.createTable($masterGrid.gridObject, Panel);
                $('#tbl' + Panel).html('');
                $('#tbl' + Panel).html(modelContent);
                $masterGrid.LoadMastergrid($masterGrid.gridObject);

            } else {
                $('#tbl' + Panel).html('');
                $('#tbl' + Panel).html('<i>No Records</i>');
            }

        }
        
    },

    GenCommonGridWithCollapes: function (context, Panel) {

       
        if (context.length > 0) {
            var jsonResult = context;

            var gridObject = [];
            delete jsonResult["Title_nodisp"];
            var results = jsonResult;

            if (results.length > 0) {
                var columnsIn = results[0];

                delete columnsIn["Title_nodisp"]


                for (key in columnsIn);
                var Last = key;


                var grid = '';
                var ParentID = 0;
                var CParentID = 0;
                

                grid = '<tbody><tr>';
                for (var key in columnsIn) {

                    if (key == Last) {
                        grid = grid + '<th colspan="2"> Action </th>';
                    }
                    else {

                        // if (key == "Type" || key == "RID_nodisp")
                        if (key.indexOf('_nodisp') > 0) {
                            grid = grid + '<th class="P_Title" >' + key.split('_')[0] + '</th>';
                        }

                        else {
                            grid = grid + '<th >' + key.split('_')[0] + '</th>';
                        }

                    }
                }
                grid = grid + '</tr></tbody>';


                //var Colname = '';

                for (var cnt = 0; cnt < jsonResult.length; cnt++) {

                    var columnsIn = jsonResult[cnt];
                    delete columnsIn["Title_nodisp"]

                    if (jsonResult[cnt]["Type_nodisp"] == "Parent") {
                        $OpexWF.ParentID = $OpexWF.ParentID + 1;

                        grid = grid + '<tbody id="P_' + $OpexWF.ParentID + '" ><tr id="PRow_' + $OpexWF.ParentID + '" class="parent">';

                        var calid = 0;

                        for (var key in columnsIn) {

                            if (key == "Type_nodisp" || key == "RID_nodisp" || key.indexOf('_nodisp') > 0) {
                                if (key == "RID_nodisp") {
                                    grid = grid + '<td   id="PRID_' + $OpexWF.ParentID + '" class="P_Title">' + columnsIn[key] + '</td>';
                                }
                                else {
                                    grid = grid + '<td   id="Ptd_' + $OpexWF.ParentID + '" class="P_Title">' + columnsIn[key] + '</td>';
                                }
                            }

                            else if (key.indexOf('_tb') > 0) //'txtBoxColumn'
                            {

                                if (key.indexOf('_cal') > 0) //'txtBoxColumn'
                                {
                                    calid++;
                                }
                                // else if (key.trim() == $OpexWF.TNLX_NBB_FP || key.trim() == $OpexWF.TNLX_NBB_SP || key.trim() == $OpexWF.TNLX_NON_NBB_XM || key.trim() == $OpexWF.TNLVI_NBB_MB_FP || key.trim() == $OpexWF.TNLVI_NON_NBB_XM || key.trim() == "Grand Total") {

                                //if (key == $OpexWF.TNLX_NBB_FP) { Colname = 'Cal1' } else if (key == $OpexWF.TNLX_NBB_SP) { Colname = 'Cal2' } else if (key == $OpexWF.TNLX_NON_NBB_XM) { Colname = 'Cal3' } else if (key == $OpexWF.TNLVI_NBB_MB_FP) { Colname = 'Cal4' }
                                //else if (key == $OpexWF.TNLVI_NON_NBB_XM) { Colname = 'Cal5' } else if (key == "Grand Total") { Colname = 'Cal6' }

                                grid = grid + '<td id="Cal' + calid + '_' + $OpexWF.ParentID + '">' + columnsIn[key] + '</td>';

                            }
                            else if (key.trim() == "Grand Total") {
                                calid++;
                                Colname = calid;
                                grid = grid + '<td id="Cal' + calid + '_' + $OpexWF.ParentID + '">' + columnsIn[key] + '</td>';
                            }
                            else if (key.trim() == "Grand Total_nodisp") {
                                calid++;
                                Colname = calid;
                                grid = grid + '<td id="Cal' + calid + '_' + $OpexWF.ParentID + '" class="P_Title" >' + columnsIn[key] + '</td>';

                            }

                            else {
                                grid = grid + '<td >' + columnsIn[key] + '</td>';

                            }


                        }
                        grid = grid + '<td colspan="2"><i class="fa fa-chevron-down"></i></td></tr>';

                    }
                    if (jsonResult[cnt]["Type_nodisp"] == "CParent") {
                        $OpexWF.CParentID = $OpexWF.CParentID + 1;

                        grid = grid + '<tbody id="P_' + $OpexWF.CParentID + '" ><tr id="PRow_' + $OpexWF.CParentID + '" class="Pcchild">';

                        var calid = 0;

                        for (var key in columnsIn) {

                            if (key == "Type_nodisp" || key == "RID_nodisp" || key.indexOf('_nodisp') > 0) {
                                if (key == "RID_nodisp") {
                                    grid = grid + '<td   id="CPRID_' + $OpexWF.CParentID + '" class="P_Title">' + columnsIn[key] + '</td>';
                                }
                                else {
                                    grid = grid + '<td   id="CPtd_' + $OpexWF.CParentID + '" class="P_Title">' + columnsIn[key] + '</td>';
                                }
                            }

                            else if (key.indexOf('_tb') > 0) //'txtBoxColumn'
                            {

                                if (key.indexOf('_cal') > 0) //'txtBoxColumn'
                                {
                                    calid++;
                                }
                               
                                grid = grid + '<td id="CCal' + calid + '_' + $OpexWF.CParentID + '">' + columnsIn[key] + '</td>';

                            }
                            else if (key.trim() == "Grand Total") {
                                calid++;
                                Colname = calid;
                                grid = grid + '<td id="CCal' + calid + '_' + $OpexWF.CParentID + '">' + columnsIn[key] + '</td>';
                            }
                            else if (key.trim() == "Grand Total_nodisp") {
                                calid++;
                                Colname = calid;
                                grid = grid + '<td id="CCal' + calid + '_' + $OpexWF.CParentID + '" class="P_Title" >' + columnsIn[key] + '</td>';
                                
                            }

                            else {
                                grid = grid + '<td >' + columnsIn[key] + '</td>';

                            }


                        }
                        grid = grid + '<td colspan="2"><i class="fa fa-chevron-down"></i></td></tr>';

                    }
                    else if (jsonResult[cnt]["Type_nodisp"] == "Child") {

                        grid = grid + '<tr class="cchild" id="ChildRow_' + columnsIn["RID_nodisp"] + '">';
                        for (key in columnsIn);
                        var Last = key;
                        var calid = 0;
                        for (var key in columnsIn) {

                            if (key == Last) {
                                grid = grid + '<td ><input type="button" id="' + columnsIn["RID_nodisp"] + '"   value="Update" onclick="$OpexWF.UpdateRow(' + columnsIn["RID_nodisp"] + ',' + $OpexWF.ParentID + ')"  /></td>';
                            }
                                // else if (key.trim() == $OpexWF.TNLX_NBB_FP || key.trim() == $OpexWF.TNLX_NBB_SP || key.trim() == $OpexWF.TNLX_NON_NBB_XM || key.trim() == $OpexWF.TNLVI_NBB_MB_FP || key.trim() == $OpexWF.TNLVI_NON_NBB_XM ) {
                            else if (key.indexOf('_tb') > 0) //'txtBoxColumn'
                            {

                                if (key.indexOf('_cal') > 0) //'txtBoxColumn'
                                {
                                    calid++;
                                }

                                // if (key == $OpexWF.TNLX_NBB_FP) { Colname = 'Cal1' } else if (key == $OpexWF.TNLX_NBB_SP) { Colname = 'Cal2' } else if (key == $OpexWF.TNLX_NON_NBB_XM) { Colname = 'Cal3' } else if (key == $OpexWF.TNLVI_NBB_MB_FP) { Colname = 'Cal4' }
                                //else if (key == $OpexWF.TNLVI_NON_NBB_XM) { Colname = 'Cal5' }

                                if (key.split('_')[0].trim() == "Remarks") {

                                    grid = grid + '<td> <textarea id="Remarks_' + columnsIn["RID_nodisp"] + '" class="form-control Reqrd" rows="4" cols="50" value="' + columnsIn[key] + '"> </textarea> </td>'

                                }
                                else {
                                    grid = grid + '<td id="Ctd_' + $OpexWF.ParentID + '" ><input  onkeypress="return $validator.checkDecimal(event,1);" class="Cal' + calid + '" type="text" id="' + key.trim() + '" value="' + columnsIn[key] + '" /></td>';
                                }
                            }
                            else if (key.trim() == "Grand Total") {
                                calid++;
                                Colname = calid;
                                grid = grid + '<td id="Grand_Total_' + columnsIn["RID_nodisp"] + '"><input disabled  class="Cal' + calid + '" type="text" id="' + key.trim() + '" value="' + columnsIn[key] + '" /></td>';
                            }
                            else if (key.trim() == "Grand Total_nodisp") {
                                calid++;
                                Colname = calid;
                                grid = grid + '<td id="Grand_Total_' + columnsIn["RID_nodisp"] + '"><input disabled  class="Cal' + calid + ' P_Title" type="text" id="' + key.trim() + '" value="' + columnsIn[key] + '" /></td>';
                            }



                            else if (key == "Type_nodisp" || key == "RID_nodisp" || key.indexOf('_nodisp') > 0) {
                                grid = grid + '<td class="P_Title" >' + columnsIn[key] + '</td>';
                            }

                            else {
                                grid = grid + '<td >' + columnsIn[key] + '</td>';
                            }
                        }

                        var j = 0;
                        if (cnt != jsonResult.length - 1) {
                            j = cnt + 1;
                        }
                        if (jsonResult[j]["Type_nodisp"] == "Parent") {

                            grid = grid + '</tr></tbody>';
                        } else {
                            grid = grid + '</tr>';
                        }

                    }

                    else if (jsonResult[cnt]["Type_nodisp"] == "NChild") {

                        grid = grid + '<tr class="Ncchild" id="ChildRow_' + columnsIn["RID_nodisp"] + '">';
                        for (key in columnsIn);
                        var Last = key;
                        var calid = 0;
                        for (var key in columnsIn) {

                            if (key == Last) {
                                grid = grid + '<td ><input type="button" id="' + columnsIn["RID_nodisp"] + '"   value="Update" onclick="$OpexWF.UpdateRow(' + columnsIn["RID_nodisp"] + ',' + $OpexWF.CParentID + ')"  /></td>';
                            }
                                // else if (key.trim() == $OpexWF.TNLX_NBB_FP || key.trim() == $OpexWF.TNLX_NBB_SP || key.trim() == $OpexWF.TNLX_NON_NBB_XM || key.trim() == $OpexWF.TNLVI_NBB_MB_FP || key.trim() == $OpexWF.TNLVI_NON_NBB_XM ) {
                            else if (key.indexOf('_tb') > 0) //'txtBoxColumn'
                            {

                                if (key.indexOf('_cal') > 0) //'txtBoxColumn'
                                {
                                    calid++;
                                }

                                if (key.split('_')[0].trim() == "Remarks") {

                                    grid = grid + '<td> <textarea id="Remarks_' + columnsIn["RID_nodisp"] + '" class="form-control Reqrd" rows="4" cols="50" value="' + columnsIn[key] + '"> </textarea> </td>'

                                }
                                else {
                                    grid = grid + '<td id="Ctd_' + $OpexWF.CParentID + '" ><input  onkeypress="return $validator.checkDecimal(event,1);" class="NCal' + calid + '" type="text" id="' + key.trim() + '" value="' + columnsIn[key] + '" /></td>';
                                }
                            }
                            else if (key.trim() == "Grand Total"  ) {
                                calid++;
                                Colname = calid;
                                grid = grid + '<td id="Grand_Total_' + columnsIn["RID_nodisp"] + '"><input disabled  class="NCal' + calid + '" type="text" id="' + key.trim() + '" value="' + columnsIn[key] + '" /></td>';
                            }
                            else if (key.trim() == "Grand Total_nodisp") {
                                calid++;
                                Colname = calid;
                                grid = grid + '<td id="Grand_Total_' + columnsIn["RID_nodisp"] + '"><input disabled  class="NCal' + calid + ' P_Title" type="text" id="' + key.trim() + '" value="' + columnsIn[key] + '" /></td>';
                            }

                            else if (key == "Type_nodisp" || key == "RID_nodisp" || key.indexOf('_nodisp') > 0) {
                                grid = grid + '<td class="P_Title" >' + columnsIn[key] + '</td>';
                            }

                            else {
                                grid = grid + '<td >' + columnsIn[key] + '</td>';
                            }
                        }

                        var j = 0;
                        if (cnt != jsonResult.length - 1) {
                            j = cnt + 1;
                        }
                        if (jsonResult[j]["Type_nodisp"] == "Parent") {

                            grid = grid + '</tr></tbody>';
                        } else {
                            grid = grid + '</tr>';
                        }

                    }





                }

                //<tbody>
            }
            Panel = 'EditTable';

            $('#tbl' + Panel).html('');

            $('#tbl' + Panel).html(grid)
            //alert('#tbl' + Panel);
           
                var JRecivedData1 = JSON.parse($OpexWF.RData);
                //alert(JRecivedData1);
            $OpexWF.GetDateGrid(JRecivedData1);
          
        }


    },

    GenCommonGridWithCollapes_loop: function (context, Panel) {

        var JRecivedData = JSON.parse($OpexWF.RData);
        //$OpexWF.GetDateGridTitle(JRecivedData);
           // var JRecivedData1 = JSON.parse($OpexWF.RData);
            //alert(JRecivedData1);GetDateGrid
      //  $OpexWF.GetDateGrid(JRecivedData);
          
        


    },

    GetDateGrid: function (context) {

       
        $.noConflict();

        //var JRecivedData = JSON.parse(context);
        var JRecivedData = context;
           // var JRecivedData = [{ "name": "John", "birth": "1986-12-14", "city": "New York1" }, { "name": "John1", "birth": "1986-12-15", "city": "New York2" }, { "mani": "John1", "birth": "1986-12-15", "city": "New York3" }, { "kkk": "John1", "birth": "1986-12-15", "city": "New York" }, { "mmmm": "John1", "birth": "1986-12-15", "city": "New York4" }, { "xxxx": "John1", "birth": "1986-12-15", "city": "New York6" }];


        //var JRecivedData1 = JSON.parse($OpexWF.RData);
             
        ////$OpexWF.GetDateGrid(JRecivedData1);

        //var JRecivedData = JRecivedData1 ;

        if (JRecivedData.length > 0) 
        {
           //$OpexWF.GenCommonGrid(JRecivedData[1], "GetGrid1") ;
            //setInterval(function()
            //{ 
            //if( $OpexWF.CountK < JRecivedData.length)
            //    {
            //    $OpexWF.GenCommonGrid(JRecivedData[$OpexWF.CountK], "GetGrid" + $OpexWF.CountK + "") ;
            //    $OpexWF.CountK ++ ; 
            //    }
            //}, 9000);
        }

       // if (JRecivedData.length > 0) {

            //for (var K = 1 ; K < JRecivedData.length ; K++) {
            //    console.log(K)
            //    var Hcount = 0;
            //    var columnsIn1 = JRecivedData[K];
            //    var columnsIn = columnsIn1[0];


               // setInterval(function(){ $OpexWF.GenCommonGrid(JRecivedData[K], "GetGrid" + K + "") }, 3000);

              
              //  $OpexWF.GenCommonGrid(JRecivedData[K], "GetGrid" + K + "");

                //for (var key in columnsIn) {

                //    if (key == 'Title') {
                //        TitleofGrid = columnsIn[key];
                //    }

                //    if (key == 'Grand Total' || key == 'RowNumber' || key == 'Type') { Hcount++ }

                //}
                    

                //if (Hcount == 3) {

                //    $OpexWF.GenCommonGridWithCollapes(JRecivedData[K], "EditTable");
                //}
                //else 
                //{
                //    $OpexWF.GenCommonGrid(JRecivedData[K], "GetGrid" + K + "");
                //}
           // }
       // }


        $OpexWF.GetDateGridTitle(JRecivedData);

        $('input').on('focusin', function (e) { if ($(this).attr("type") == "text") { $OpexWF.prev = $(this).val() } });

        $('input').on('change', function (e) {
            
            if ($(this).attr("type") == "text") {
                if ($OpexWF.prev != $(this).val()) {
                    var listItemId = $(this).closest('tr').attr('id');
                    $OpexWF.EditText.push($("#" + listItemId).children("td:first").text());
                }
            }
        });


    },

    GetDateGridTitle: function (context) {

        
        var JRecivedData1 = context;

        for (var K = 1 ; K < JRecivedData1.length ; K++) {

            var columnsIn1 = JRecivedData1[K];
            var columnsIn = columnsIn1[0];
            var TitleofGrid = '';

            for (var key in columnsIn) {

                if (key == 'Title') {
                    TitleofGrid = columnsIn[key];
                }
            }

            //var J = K + 1;

            var id = "tblGetGrid" + K + "";
            var Titleid = "Title" + K + "";

            console.log(TitleofGrid);
            $("#" + Titleid + "").html(TitleofGrid);
            if (columnsIn1.length == 1) {
                $("#" + id + "").addClass("nodisp");
                $("#" + Titleid + "").addClass("nodisp");
            }
        }


    },

    UpdateRow: function (strid, P_ID) {

        if ($("#Remarks_" + strid + "").val().trim() == "") {
            $app.showAlert('Please Enter Remarks !', 'danger');
            return false;
        }

        var CalCount = 0
        var Type = $('#ChildRow_' + strid).attr("class");


        //$('#ChildRow_' + strid + ' tr').each(function () {
        //    var timeinhh1 = this.id;
        $('#ChildRow_' + strid + ' td  input[type="text"]').each(function () {
            CalCount++;
        });
        //});
       
        if (Type == "cchild")
        {
            var content = {}; var content3 = [{}];
            $('#P_' + P_ID + ' tr.cchild').each(function () {

                var timeinhh1 = this.id;
                $('#' + timeinhh1 + ' td  input[type="text"]').each(function (i, e) {

                    content[$(this).attr('class')] = $(this).val();
                }); if (JSON.stringify(content).length > 2) { content3.push(JSON.stringify(content)); }
            });

            // alert(JSON.stringify(content));
            var Total = 0;
            for (var i = 1; i <= CalCount; i++) {

                if (i == CalCount) {
                    $(".Cal" + i + "").val(parseFloat(Total).toFixed(2));
                    $('#Cal' + i + '_' + P_ID + '').html(parseFloat(Total).toFixed(2));
                } else {
                    Total = Total + parseFloat(content["Cal" + i + ""]);
                    $('#Cal' + i + '_' + P_ID + '').html(content["Cal" + i + ""]);
                }

            }
            
            var ArrayMake = '{"RowID":"' + strid + '","TaskName":"' + $masterGrid.ApoverDetails[0].CTaskName + '"';
            $('#ChildRow_' + strid + ' td  input[type="text"],input[type="textarea"]').each(function () { ArrayMake = ArrayMake + ',"' + this.id.replace(/ /g, "-").split('_')[0] + '":"' + this.value + '"'; });
            ArrayMake = ArrayMake + ',' + '"Remarks":"' + $("#Remarks_" + strid + "").val() + '"}';

            var ArrayMake1 = '{"RowID":"' + $('#PRID_' + P_ID + '').html() + '","TaskName":"' + $masterGrid.ApoverDetails[0].CTaskName + '"';

            $('#ChildRow_' + strid + ' td  input[type="text"],input[type="textarea"]').each(function (index) { ArrayMake1 = ArrayMake1 + ',"' + this.id.replace(/ /g, "-").split('_')[0] + '":"' + $('#Cal' + (index + 1) + '_' + P_ID + '').html() + '"'; });
            ArrayMake1 = ArrayMake1 + ',' + '"Remarks":""}';

            $OpexWF.EditData.push(ArrayMake1);
            $OpexWF.EditData.push(ArrayMake);

            var removeItem = $("#ChildRow_" + strid).children("td:first").text();
            $OpexWF.EditText = jQuery.grep($OpexWF.EditText, function (value) {
                return value != removeItem;
            });

        }
        else if (Type == "Ncchild") {

            var content = {}; var content3 = [{}];
            $('#P_' + P_ID + ' tr.Ncchild').each(function () {

                var timeinhh1 = this.id;
                $('#' + timeinhh1 + ' td  input[type="text"]').each(function (i, e) {

                    content[$(this).attr('class')] = $(this).val();
                }); if (JSON.stringify(content).length > 2) { content3.push(JSON.stringify(content)); }
            });

            // alert(JSON.stringify(content));
            var Total = 0;
            for (var i = 1; i <= CalCount; i++) {

                if (i == CalCount) {
                    $(".NCal" + i + "").val(parseFloat(Total).toFixed(2));
                    $('#NCal' + i + '_' + P_ID + '').html(parseFloat(Total).toFixed(2));
                } else {
                    Total = Total + parseFloat(content["NCal" + i + ""]);
                    $('#NCal' + i + '_' + P_ID + '').html(content["NCal" + i + ""]);
                }

            }

            var ArrayMake = '{"RowID":"' + strid + '","TaskName":"' + $masterGrid.ApoverDetails[0].CTaskName + '"';
            $('#ChildRow_' + strid + ' td  input[type="text"],input[type="textarea"]').each(function () { ArrayMake = ArrayMake + ',"' + this.id.replace(/ /g, "-").split('_')[0] + '":"' + this.value + '"'; });
            ArrayMake = ArrayMake + ',' + '"Remarks":"' + $("#Remarks_" + strid + "").val() + '"}';

            var ArrayMake1 = '{"RowID":"' + $('#PRID_' + P_ID + '').html() + '","TaskName":"' + $masterGrid.ApoverDetails[0].CTaskName + '"';
            var ArrayMake2 = '{"RowID":"' + $('#CPRID_' + P_ID + '').html() + '","TaskName":"' + $masterGrid.ApoverDetails[0].CTaskName + '"';

            $('#ChildRow_' + strid + ' td  input[type="text"],input[type="textarea"]').each(function (index) { ArrayMake1 = ArrayMake1 + ',"' + this.id.replace(/ /g, "-").split('_')[0] + '":"' + $('#Cal' + (index + 1) + '_' + P_ID + '').html() + '"'; });
            ArrayMake1 = ArrayMake1 + ',' + '"Remarks":""}';
            ArrayMake1 = ArrayMake2 + ',' + '"Remarks":""}';

            $OpexWF.EditData.push(ArrayMake1);
            $OpexWF.EditData.push(ArrayMake2);
            $OpexWF.EditData.push(ArrayMake);

            var removeItem = $("#ChildRow_" + strid).children("td:first").text();
            $OpexWF.EditText = jQuery.grep($OpexWF.EditText, function (value) {
                return value != removeItem;
            });
          
        }     

       


        $app.showAlert('Temporary Calculated in data our page  if you want save click staySave or approve button  ', 4);

        // var myJSON = JSON.stringify($OpexWF.EditData);
    }




}

$(function () {

    if ($app.WFApp_Name == "TestForm9" || $app.WFApp_Name == "Opex" || $app.WFApp_Name == "opex") {

       

        $OpexWF.CheckAppLoad();
        setTimeout(function () {
          
            $OpexWF.getUC();
           
            
        }, 180);    


    }

    $(document).on('click', '#btne-Approve-Gen-Validation', function (e) {

        
        if ($OpexWF.EditText.length > 0) {
            $app.showAlert('Please click Update button.This are Row (' + $OpexWF.EditText + ') changes are not updated !', 'danger');
            return false;

        }

        if ($OpexWF.EditData.length > 0) {

            $OpexWF.EditgetUC("APPROVE");

            setTimeout(function () {

                $OpexWF.getUC();

            }, 50);



        }



       

        if ($OpexWF.EditResult == "updated" || $OpexWF.EditResult == "") {

            $('#btne-Approved').click();
            $OpexWF.EditResult = "";
            //$app.showAlert('Ready to appove', 'danger');

            return false;
        }
        //else {
        //    $app.showAlert('Please Check Updated data !', 'danger');
        //    return false;
        //}
    });

    $(document).on('click', '#btne-Approvedopex', function () {

        

        if ($OpexWF.EditText.length > 0) {
            $app.showAlert('Please click Update button.This are Row (' + $OpexWF.EditText + ') changes are not updated !', 'danger');
            return false;

        }

        if ($OpexWF.EditData.length > 0) {

            $OpexWF.EditgetUC("STAYSAVE");
            setTimeout(function () {
               
                    $OpexWF.getUC();


            }, 50);
        }
    });


    function delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

});

