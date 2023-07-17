var $common = {

    loadSubGroup: function (dropControl) {
        
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/PMS/GetSubGroupList",
            contentType: "application/json; charset=utf-8",
            data: null,
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);
                var out = out1.filter(function (obj) {
                    return obj.IsActive == true;
                });
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out, function (index, Subgrp) {
                    $('#' + dropControl.id).append($("<option></option>").val(Subgrp.ID).html(Subgrp.SubGroup));
                });
            },
            error: function (msg) {
            }
        });

    },
    loadEDCSMasterData: function (dropControl) {

        


        $.ajax({
            url: window.location.origin + "/Application/GetEDCSMasterData",
            data: JSON.stringify({ strValue: dropControl.value }),
            dataType: "json",
            contentType: "application/json",
            type: "POST",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out = JSON.parse(msg.result);
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));

                $.each(out, function (index, result) {
                    $('#' + dropControl.id).append($("<option></option>").val(result.MasterData).html(result.MasterData));

                });
            },
            error: function (msg) {
            },
            complete: function () {
                $('#' + dropControl.id).select2({
                    dropdownAutoWidth: true,
                    width: '100%'
                });
            },

        });


    },
    loadAODMasterData: function (dropControl) {

        


        $.ajax({
            url: window.location.origin + "/Application/GetAODMasterData",
            data: JSON.stringify({ strValue: dropControl.value }),
            dataType: "json",
            contentType: "application/json",
            type: "POST",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out = JSON.parse(msg.result);
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));

                $.each(out, function (index, result) {
                    $('#' + dropControl.id).append($("<option></option>").val(result.MasterData).html(result.MasterData));

                });
            },
            error: function (msg) {
            },
            complete: function () {
                $('#' + dropControl.id).select2({
                    dropdownAutoWidth: true,
                    width: '100%'
                });
            },

        });


    },
    loadEmpMasterData: function (dropControl) {

        


        $.ajax({

            url: window.location.origin + "/Application/loadEmpMasterData",
            data: JSON.stringify({ "Empid": "" }),
            dataType: "json",
            contentType: "application/json",
            type: "POST",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out = JSON.parse(msg.result);
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));

                $.each(out, function (index, result) {
                    $('#' + dropControl.id).append($("<option></option>").val(result.EmpDetails).html(result.EmpDetails));

                });
            },
            error: function (msg) {
            },
            complete: function () {
                $('#' + dropControl.id).select2({
                    dropdownAutoWidth: true,
                    width: '100%'
                });
            },

        });


    },
    loadSiteName: function (dropControl) {
        
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/Master/GetSiteMasterList",
            contentType: "application/json; charset=utf-8",
            data: null,
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);
                var out = out1.filter(function (obj) {
                    return obj.IsActive == true;
                });
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out, function (index, SiteMaster) {
                    $('#' + dropControl.id).append($("<option></option>").val(SiteMaster.SiteID).html(SiteMaster.Name));
                });
            },
            complete: function (msg) {
                $('#' + dropControl.id).select2({
                    dropdownAutoWidth: true,
                    width: '100%'
                });
            },
            error: function (msg) {
            }
        });

    },

    //----------------------------Memo--------------------------------------------
    loadMemo: function (dropControl) {
        debugger;

        $.ajax({
            type: 'POST',
            url: window.location.origin + "/Memo/GetMemoMaster",
            contentType: "application/json; charset=utf-8",
            data: null,
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);
                localStorage.setItem("memobal", msg.result);
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out1, function (index, MemoMaster) {
                    //$('#' + dropControl.id).append($("<option></option>").val(MemoMaster.MemoNumber).html(MemoMaster.MemoValue));
                    $('#' + dropControl.id).append($("<option></option>").val(MemoMaster.MemoBalance).text(MemoMaster.MemoValue));
                });
            },
            error: function (msg) {
            },
            complete: function () {
                $('#' + dropControl.id).select2({
                    dropdownAutoWidth: true,
                    width: '100%'
                });
            },
        });

    },
    //---------------------WBSId-----------------------


    loadWBSId: function (dropControl) {
        debugger;

        $.ajax({
            type: 'POST',
            url: window.location.origin + "/Memo/GetWBSid",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify({ ID: $("#tdlMemoNumber").find("option:selected").text() }),
            //  data: JSON.stringify({ ID: $("#tdlMemoNumbertos").find("option:selected").text() }),
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);
                localStorage.setItem("memobal", msg.result);
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out1, function (index, MemoMaster) {
                    //$('#' + dropControl.id).append($("<option></option>").val(MemoMaster.MemoNumber).html(MemoMaster.MemoValue));
                    $('#' + dropControl.id).append($("<option></option>").val(MemoMaster.AvailbaleWBSValue).text(MemoMaster.WBSIdValue).attr("CurrencyType", MemoMaster.CurrencyType));
                    // $('#' + dropControl.id).append($("<option></option>").val(MemoMaster.CurrencyType).text(MemoMaster.WBSIdValue));

                });
            },

            error: function (msg) {
            },
            complete: function () {
                $('#' + dropControl.id).select2({
                    dropdownAutoWidth: true,
                    width: '100%'
                });
            },
        });

    },


    loadWBSIdto: function (dropControl) {


        $.ajax({
            type: 'POST',
            url: window.location.origin + "/Memo/GetWBSid",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify({ ID: $("#tdlMemoNumbertos").find("option:selected").text() }),
            //  data: JSON.stringify({ ID: $("#tdlMemoNumbertos").find("option:selected").text() }),
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);
                localStorage.setItem("memobal", msg.result);
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out1, function (index, MemoMaster) {
                    //$('#' + dropControl.id).append($("<option></option>").val(MemoMaster.MemoNumber).html(MemoMaster.MemoValue));
                    $('#' + dropControl.id).append($("<option></option>").val(MemoMaster.AvailbaleWBSValue).text(MemoMaster.WBSIdValue).attr("CurrencyType", MemoMaster.CurrencyType));
                });
            },
            error: function (msg) {
            },
            complete: function () {
                $('#' + dropControl.id).select2({
                    dropdownAutoWidth: true,
                    width: '100%'
                });
            },
        });

    },

    //----------------------------------------------------

    loadMemoBalance: function (dropControl) {
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/Memo/GetMemoBalance",
            contentType: "application/json; charset=utf-8",
            data: null,
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);

                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out1, function (index, MemoMaster) {
                    //$('#' + dropControl.id).append($("<option></option>").val(MemoMaster.MemoNumber).html(MemoMaster.MemoValue));
                    $('#' + dropControl.id).append($("<option></option>").val(MemoMaster.MemoBalance).text(MemoMaster.MemoNumber));
                });
            },
            error: function (msg) {
            }
        });

    },

    //------------------------BalanceMemo ------------------------------      

    loadEmpMasterData: function (dropControl) {
        $.ajax({

            url: window.location.origin + "/Application/loadEmpMasterData",
            data: JSON.stringify({ "Empid": "" }),
            dataType: "json",
            contentType: "application/json",
            type: "POST",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out = JSON.parse(msg.result);
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));

                $.each(out, function (index, result) {
                    $('#' + dropControl.id).append($("<option></option>").val(result.EmpDetails).html(result.EmpDetails));

                });
            },
            error: function (msg) {
            },
            complete: function () {
                $('#' + dropControl.id).select2({
                    dropdownAutoWidth: true,
                    width: '100%'
                });
            },

        });


    },

    loadShift: function (dropControl) {
        

        $.ajax({
            type: 'POST',
            url: window.location.origin + "/Attendance/GetShiftMaster",
            contentType: "application/json; charset=utf-8",
            data: null,
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);

                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out1, function (index, SiteMaster) {
                    $('#' + dropControl.id).append($("<option></option>").val(SiteMaster.ShiftCode).html(SiteMaster.ShiftName));
                });
            },
            error: function (msg) {
            }
        });

    },
    loadIncharge: function () {

        

        $.ajax({
            type: 'POST',
            url: window.location.origin + "/Application/GetApproverdetails",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify({ Empid: $('#Empid').val() }),      
            dataType: "json",
            async: false,
            success: function (msg) {

                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);


                $($app.fileName + " .InchargeID").html('');
                $($app.fileName + " .InchargeID").append($("<option></option>").val(0).html('--Select--'));


                $($app.fileName + " .HeadofdepID").html('');
                $($app.fileName + " .HeadofdepID").append($("<option></option>").val(0).html('--Select--'));

                $.each(out1, function (index, SiteMaster) {
                    $($app.fileName + " .InchargeID").append($("<option></option>").val(SiteMaster.InchargeID).html(SiteMaster.InchargeName));
                    $($app.fileName + " .HeadofdepID").append($("<option></option>").val(SiteMaster.DepartmentHeadID).html(SiteMaster.DepartmentHeadName));

                });

            },
            error: function (msg) {
            },
            complete: function (msg) {





            }
        });

    },

    loadGroupName: function (dropControl) {
        
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/PMS/GetGroupMasterList",
            contentType: "application/json; charset=utf-8",
            data: null,
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);
                var out = out1.filter(function (obj) {
                    return obj.IsActive == true;
                });
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out, function (index, Master) {
                    $('#' + dropControl.id).append($("<option></option>").val(Master.GroupID).html(Master.SiteName + ' - '+ Master.Name));
                });
            },
            error: function (msg) {
            }
        });

    },

    loadDivisionName: function (dropControl) {
        
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/PMS/GetDivisionMasterList",
            contentType: "application/json; charset=utf-8",
            data: null,
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);
                var out = out1.filter(function (obj) {
                    return obj.IsActive == true;
                });
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out, function (index, Master) {
                    $('#' + dropControl.id).append($("<option></option>").val(Master.DivisionID).html(Master.SiteName + ' - ' + Master.GroupName + ' - ' + Master.Name));
                });
            },
            error: function (msg) {
            }
        });

    },
    loadPlantName: function (dropControl) {
        
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/PMS/GetPlantMasterList",
            contentType: "application/json; charset=utf-8",
            data: null,
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);
                var out = out1.filter(function (obj) {
                    return obj.IsActive == true;
                });
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out, function (index, Master) {
                    $('#' + dropControl.id).append($("<option></option>").val(Master.PlantID).html(Master.Name));
                });
            },
            error: function (msg) {
            }
        });

    },

    loadSBUMasterName: function (dropControl) {
        
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/PMS/GetSBUMasterList",
            contentType: "application/json; charset=utf-8",
            data: null,
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);
                var out = out1.filter(function (obj) {
                    return obj.IsActive == true;
                });
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out, function (index, Master) {
                    $('#' + dropControl.id).append($("<option></option>").val(Master.SBUID).html(Master.Name));
                });
            },
            error: function (msg) {
            }
        });

    },

    loadBusinessUnitMasterName: function (dropControl) {
        
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/PMS/GetBusinessUnitMasterList",
            contentType: "application/json; charset=utf-8",
            data: null,
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);
                var out = out1.filter(function (obj) {
                    return obj.IsActive == true;
                });
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out, function (index, Master) {
                    $('#' + dropControl.id).append($("<option></option>").val(Master.BUID).html(Master.Name));
                });
            },
            error: function (msg) {
            }
        });

    },
    loadDeptMasterName: function (dropControl) {
        
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/PMS/GetDeptMasterList",
            contentType: "application/json; charset=utf-8",
            data: null,
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);
                var out = out1.filter(function (obj) {
                    return obj.IsActive == true;
                });
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out, function (index, Master) {
                    $('#' + dropControl.id).append($("<option></option>").val(Master.DeptID).html(Master.SiteName + ' - ' + Master.GroupName + ' - ' + Master.DivisionName + ' - ' + Master.Name));
                });
            },
            error: function (msg) {
            }
        });

    },

    loadSectionMasterName: function (dropControl) {
        
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/PMS/GetSectionMasterList",
            contentType: "application/json; charset=utf-8",
            data: null,
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);
                var out = out1.filter(function (obj) {
                    return obj.IsActive == true;
                });
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out, function (index, Master) {
                    $('#' + dropControl.id).append($("<option></option>").val(Master.SectionID).html(Master.SiteGroupDivisionDepartmentNameID+' - '+Master.Name));
                });
            },
            error: function (msg) {
            }
        });

    },
    loadLineMasterName: function (dropControl) {
        
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/PMS/GetLineMasterList",
            contentType: "application/json; charset=utf-8",
            data: null,
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);
                var out = out1.filter(function (obj) {
                    return obj.IsActive == true;
                });
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out, function (index, Master) {
                    $('#' + dropControl.id).append($("<option></option>").val(Master.LineID).html(Master.Name));
                });
            },
            error: function (msg) {
            }
        });

    },

    loadCountryName: function (dropControl) {
        
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/PMS/GetCountryList",
            contentType: "application/json; charset=utf-8",
            data: null,
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);
                var out = out1.filter(function (obj) {
                    return obj.IsActive == true;
                });
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out, function (index, Master) {
                    $('#' + dropControl.id).append($("<option></option>").val(Master.CountryID).html(Master.Country));
                });
            },
            error: function (msg) {
            }
        });

    },

    loadDomainName: function (dropControl) {
        
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/PMS/GetDomainList",
            contentType: "application/json; charset=utf-8",
            data: null,
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);
                var out = out1.filter(function (obj) {
                    return obj.IsActive == true;
                });
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out, function (index, Master) {
                    $('#' + dropControl.id).append($("<option></option>").val(Master.ID).html(Master.Domain));
                });
            },
            error: function (msg) {
            }
        });
    },
    loadDegreeTypeName: function (dropControl) {
        
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/PMS/GetDegreeTypeList",
            contentType: "application/json; charset=utf-8",
            data: null,
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);
                var out = out1.filter(function (obj) {
                    return obj.IsActive == true;
                });
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out, function (index, Master) {
                    $('#' + dropControl.id).append($("<option></option>").val(Master.StateID).html(Master.DegreeType));
                });
            },
            error: function (msg) {
            }
        });
    },
    loadStateName: function (dropControl) {
        
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/PMS/GetStateList",
            contentType: "application/json; charset=utf-8",
            data: null,
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);
                var out = out1.filter(function (obj) {
                    return obj.IsActive == true;
                });
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out, function (index, Master) {
                    $('#' + dropControl.id).append($("<option></option>").val(Master.StateID).html(Master.State));
                });
            },
            error: function (msg) {
            }
        });

    },
    loadDistrictName: function (dropControl) {
        
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/PMS/GetDistrictList",
            contentType: "application/json; charset=utf-8",
            data: null,
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);
                var out = out1.filter(function (obj) {
                    return obj.IsActive == true;
                });
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out, function (index, Master) {
                    $('#' + dropControl.id).append($("<option></option>").val(Master.DistrictID).html(Master.District));
                });
            },
            error: function (msg) {
            }
        });

    },
    loadRouteName: function (dropControl) {
        
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/PMS/GetRouteNameList",
            contentType: "application/json; charset=utf-8",
            data: null,
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);
                var out = out1.filter(function (obj) {
                    return obj.IsActive == true;
                });
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out, function (index, Master) {
                    $('#' + dropControl.id).append($("<option></option>").val(Master.ID).html(Master.SiteName + ' - ' + Master.RouteName));
                });
            },
            error: function (msg) {
            }
        });

    },

    loadRoleName: function (dropControl) {
        
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/PMS/GetRoleNameList",
            contentType: "application/json; charset=utf-8",
            data: null,
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);
                var out = out1.filter(function (obj) {
                    return obj.IsActive == true;
                });
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out, function (index, Master) {
                    $('#' + dropControl.id).append($("<option></option>").val(Master.ID).html(Master.RoleName));
                });
            },
            error: function (msg) {
            }
        });

    },
    loadMultiSelect: function (context) {
        var CustHeader = '';
        var BtnSelect = '';
        var BtnDeselect = '';
        if (context.id == "roledetails_MulsltEligibleAccess") {
            CustHeader = $('#roledetails_sltType').val();
            $common.loadAccessList({ id: context.id, type: CustHeader });
        }
        else if (context.id == "rolerights_MulsltEmployeeID") {
            //context.Site = 0;
            //context.Group = 0;
            //context.Division = 0;
            //context.Department = 0;
            //context.Section = 0;
            $common.loadEmployeeList(context);
            CustHeader = "Employees";
        }
        else if (context.id == "masterreport_MulsltReport") {
            $common.loadReportFieldList(context);
            CustHeader = "Report Fields";
        }

        BtnSelect = "<a id='imgSelectall' href='#' class='selectfld' style='float: right;'>Select All</a>";
        BtnDeselect = "<a id='imgDeselectall' href='#' class='deselectfld' style='float: left;' >Deselect All</a>";

        $("#" + context.id).multiSelect({
            showCheckbox: true,
            selectableHeader: "<div class='custheader'>Available " + CustHeader + BtnSelect + " </div><input type='text' class='search-input' style='width: 100%;text-align:center;' autocomplete='off' placeholder='Search'>",
            selectionHeader: "<div class='custheader'>Selected " + CustHeader + BtnDeselect + " </div><input type='text' class='search-input' style='width: 100%;text-align:center;' autocomplete='off' placeholder='Search'>",
            selectableFooter: '<div class="text-center"><input type="button" value="Add" class="btn btn-primary btnAdd" style="line-height: 0.45 !Important;" /></div>',
            selectionFooter: '<div class="text-center"><input type="button" value="Remove" class="btn btn-primary btnRemove" style="line-height: 0.45 !Important;;" /></div>',
            afterInit: function (ms) {
                var that = this,
                    $selectableSearch = that.$selectableUl.prev(),
                    $selectionSearch = that.$selectionUl.prev(),
                    selectableSearchString = '#' + that.$container.attr('id') + ' .ms-elem-selectable:not(.ms-selected)',
                    selectionSearchString = '#' + that.$container.attr('id') + ' .ms-elem-selection.ms-selected';

                that.qs1 = $selectableSearch.quicksearch(selectableSearchString)
                .on('keydown', function (e) {
                    if (e.which === 40) {
                        that.$selectableUl.focus();
                        return false;
                    }
                });

                that.qs2 = $selectionSearch.quicksearch(selectionSearchString)
                .on('keydown', function (e) {
                    if (e.which == 40) {
                        that.$selectionUl.focus();
                        return false;
                    }
                });

                $("#imgSelectall").on('click', function (event) {                   
                    if (confirm('Are you sure ,do you want to Add All?')) {                        
                        $('.ms-selectable .ms-list li').each(function () {
                            
                            if ($(this).css('display') !='none') {
                               // $(this).removeClass('selectfld')
                                $("#" + context.id).multiSelect('select', $(this).data('ms-value'), '')
                            }
                        });
                        $app.showAlert(CustHeader + " Added Successfully", 2);
                        //$("#" + context.id).multiSelect('select_all');
                    }
                    return false;
                });
                $("#imgDeselectall").on('click', function (event) {                    
                    if (confirm('Are you sure ,do you want to Remove All?')) {
                        $('.ms-selection .ms-list li').each(function () {
                            
                            if ($(this).css('display') != 'none') {
                                // $(this).removeClass('selectfld')
                                $("#" + context.id).multiSelect('deselect', $(this).data('ms-value'), '')
                            }
                        });
                        $app.showAlert(CustHeader + " Removed Successfully", 2);
                        //$("#" + context.id).multiSelect('deselect_all');
                    }
                    return false;
                });

                $(".btnAdd").on('click', function (event) {
                    if ($('.selectfld').length <= 1) {
                        $app.showAlert("Please select " + CustHeader, 4);
                        return false;
                    }
                    $('.ms-selectable .ms-list li').each(function () {
                        
                        if ($(this).hasClass('selectfld')) {
                            $(this).removeClass('selectfld')
                            $("#" + context.id).multiSelect('select', $(this).data('ms-value'), '')
                        }
                    });
                    $app.showAlert(CustHeader + " Added Successfully", 2);
                });
                $(".btnRemove").on('click', function (event) {
                    if ($('.deselectfld').length <= 1) {
                        $app.showAlert("Please select " + CustHeader, 4);
                        return false;
                    }



                    if (confirm('Are you sure ,do you want to Remove?')) {
                        $('.ms-selection .ms-list li').each(function () {
                            
                            if ($(this).hasClass('deselectfld')) {
                                $(this).removeClass('deselectfld')
                                $("#" + context.id).multiSelect('deselect', $(this).data('ms-value'))
                            }
                        });
                        $app.showAlert(CustHeader + " Removed Successfully", 2);
                    }
                    return false;
                });

            },
            afterSelect: function () {
                this.qs1.cache();
                this.qs2.cache();
            },
            afterDeselect: function () {
                this.qs1.cache();
                this.qs2.cache();
            },

        });
        $("#" + context.id).show();

    },
    loadAccessList: function (dropControl) {
        
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/Attendance/GetJsonGeneralDataList",
            contentType: "application/json; charset=utf-8",
            data: null,
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);
                var out = out1.filter(function (obj) {
                    return obj.Gtype == dropControl.type;
                });
                $('#' + dropControl.id).html('');
                //$('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out, function (index, Master) {
                    $('#' + dropControl.id).append($("<input type='checkbox'><option></option>").val(Master.ID).html(Master.GName));
                });
            },
            error: function (msg) {
            }
        });

    },
    loadReportFieldList: function (dropControl) {
        
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/PMS/GetJsonGeneralDataReportFieldList",
            contentType: "application/json; charset=utf-8",
            data: null,
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out = msg.result;
               
                $('#' + dropControl.id).html('');
                //$('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out, function (index, Master) {
                    $('#' + dropControl.id).append($("<input type='checkbox'><option></option>").val(Master.ID).html(Master.strGName));
                });
            },
            error: function (msg) {
            }
        });

    },
    loadEmployeeList: function (dropControl) {
        
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/Attendance/GetJsonEmployeeList",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify({ "Site": dropControl.Site, "Group": dropControl.Group, "Division": dropControl.Division, "Department": dropControl.Department, "Section": dropControl.Section }),
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out = JSON.parse(msg.result);
                //var out = out1.filter(function (obj) {
                //    return obj.StatusID == 7;
                //});
                $('#' + dropControl.id).html('');
                if (dropControl.id == "Documentupload_sltEmployee" || dropControl.id == "profile_sltEmployee") {
                    $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                }
                $.each(out, function (index, Master) {
                    $('#' + dropControl.id).append($("<option></option>").val(Master.Empid).html(Master.EmployeeName + ' (' + Master.Empid + ')'));
                });
            },
            error: function (msg) {

            },
            complete: function () {
                $('#' + dropControl.id).select2({
                    dropdownAutoWidth: true,
                    width: '100%'
                });
            }
            ,
        });

    },
    loadReportName: function (dropControl) {
        
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/PMS/GetReportNameList",
            contentType: "application/json; charset=utf-8",
            data: null,
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result[0]);
                var out = out1.filter(function (obj) {
                    return obj.Empid == msg.result[1];
                });
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out, function (index, Master) {
                    $('#' + dropControl.id).append($("<option></option>").val(Master.ID + '$' + Master.ReportValue).html(Master.ReportName));
                });
            },
            error: function (msg) {
            }
        });

    },
    loadLabourCategory: function (dropControl) {
        
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/Master/GetLabourCategoryList",
            contentType: "application/json; charset=utf-8",
            data: null,
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);
                var out = out1.filter(function (obj) {
                    return obj.IsActive == true;
                });
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out, function (index, Master) {
                    $('#' + dropControl.id).append($("<option></option>").val(Master.ID).html(Master.LabourCategory));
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
    loadLeaveMaster: function (dropControl) {
        
        

        $.ajax({
            type: 'POST',
            url: window.location.origin + "/Attendance/GetLeaveMasterList",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify({ Empid: dropControl.empid }),
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);

                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out1, function (index, Master) {
                    $('#' + dropControl.id).append($("<option></option>").val(Master.ID).html(Master.LeaveName));
                });
            },
            error: function (msg) {
            }
        });
    },   
    loadDropdown: function (dropControl) {
        var dataCount = 0;
        var elemt = '';
        var elemtSelector = '';
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/Master/GetDropdown",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify({ "Dropdown": dropControl.Field }),           
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);
                var out = out1.filter(function (obj) {                 
                    if (typeof dropControl.Filterkey != "undefined") {
                        for (var key in obj) {
                            if (key == dropControl.Filterkey) {
                                return obj[key] == dropControl.Filterval;
                            }
                        }
                    } else {
                        return obj
                       // return obj.IsActive == true;
                    }
                    
                });
                //Check drpType
                if (typeof dropControl.drpType != "undefined") {
                    elemt = dropControl.drpType;
                }else{
                    elemt = '#';
                }
                //Check for more than one element
                if (elemt == "id*") {
                    elemtSelector = '[id*="' + dropControl.id + '"]';                  
                   
                } else {
                    elemtSelector = elemt + dropControl.id;
                }

                $(elemtSelector).html('');
                $(elemtSelector).append($("<option></option>").val(0).html('--Select--'));
                $.each(out, function (index, Master) {
                    var DisID = '';
                    var DisVal = '';
                    for (var key in Master) {
                        if (key == dropControl.DispKey)
                        {                            
                            DisID = Master[key];
                            if (dropControl.DispKey == dropControl.DispCol) {
                                DisVal = Master[key];
                            }
                        }
                        else if (key == dropControl.DispCol)
                        {
                            DisVal = Master[key];
                        }                        
                    }
                    $(elemtSelector).append($("<option></option>").val(DisID).html(DisVal));
                    
                });
            },
            complete: function () {
                $(elemtSelector).select2({
                    dropdownAutoWidth: true,
                    width: '100%'
                });
            },
            error: function (msg) {
            }
        });

    },
    loadReplyID: function (dropControl) {
        

        var list = [];
       
        list.push($masterGrid.SPID);

        $.ajax({
            type: 'POST',
            url: window.location.origin + "/Workflow/GetReplyIDs",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify({ PID: list[0] }),
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);

                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out1, function (index, SiteMaster) {

                    $('#' + dropControl.id).append($("<option></option>").val(SiteMaster.TaskID).html(SiteMaster.TaskName + ' - ' + SiteMaster.ResponsibleCode + ' - ' + SiteMaster.ResponsibleName));
                });
            },
            error: function (msg) {
            }
        });

    },
    loadLockDate: function (txtBox) {
        $.ajax({
            type: 'GET',
            url: window.location.origin + '/Attendance/EMPLockDate',
            data: null,
            async: false,
            success: function (jsonResult) {
                $app.CheckSessionExpired(jsonResult);
                switch (jsonResult.Status) {
                    case true:
                        
                        var out = JSON.parse(jsonResult.result);
                            $('#' + txtBox.id).val(out[0][txtBox.tbName+"Date"]); 
                            $('#' + txtBox.id).prop("disabled", true);
                        break;
                    case false:
                        $app.showAlert("Error in Saving", 4);
                        break;
                }
            },
            error: function (xhr, ajaxOptions, thrownError) {

            },
            complete: function () {
            }
        });
    },
    loadPRDropdown: function (dropControl) {
        $.ajax({
            type: 'POST',
            url: window.location.origin + "/Application/GetDropdown",
            contentType: "application/json; charset=utf-8",
            data: JSON.stringify({ "Dropdown": dropControl.Field }),
            dataType: "json",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out1 = JSON.parse(msg.result);
                var out = out1.filter(function (obj) {
                    if (typeof dropControl.Filterkey != "undefined") {
                        for (var key in obj) {
                            if (key == dropControl.Filterkey) {
                                return obj[key] == dropControl.Filterval;
                            }
                        }
                    } else {
                        return obj
                    }

                });
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out, function (index, Master) {
                    var DisID = '';
                    var DisVal = '';
                    for (var key in Master) {
                        if (key == dropControl.DispKey) {
                            DisID = Master[key];
                        }

                        if (key == dropControl.DispCol) {
                            DisVal = Master[key];
                        }
                    }
                    $('#' + dropControl.id).append($("<option></option>").val(DisID).html(DisVal));
                });
            },
            complete: function () {
                $('#' + dropControl.id).select2({
                    dropdownAutoWidth: true,
                    width: '100%'
                });
            },
            error: function (msg) {
            }
        });

    },

    loadApplicantManager: function (dropControl) {

        

        $.ajax({
            type: 'POST',
            url: window.location.origin + "/Application/GetApproverdetails",
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            async: false,
            success: function (msg) {

                $app.CheckSessionExpired(msg);
                var out = JSON.parse(msg.result);

                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));
                $.each(out, function (index, result) {

                    $('#' + dropControl.id).append($("<option></option>").val(result.DepartmentHeadName).html(result.DepartmentHeadName));



                });
            },
            error: function (msg) {
            }, complete: function () {
                $('#' + dropControl.id).select2({
                    dropdownAutoWidth: true,
                    width: '100%'
                });
            },
        });

    },
    loadUserDepartCodeManager: function (dropControl) {

        

        $.ajax({
            url: window.location.origin + "/Application/GetUserDeptHead",
            data: JSON.stringify({ strValue: dropControl.value }),
            dataType: "json",
            contentType: "application/json",
            type: "POST",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out = JSON.parse(msg.result);
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));

                $.each(out, function (index, result) {
                    $('#' + dropControl.id).append($("<option></option>").val(result.UserDeptManager).html(result.UserDeptManager));

                });
            },
            error: function (msg) {
            },
            complete: function () {
                $('#' + dropControl.id).select2({
                    dropdownAutoWidth: true,
                    width: '100%'
                });
            },

        });


    },
    loadUserDepartPurchaseHead: function (dropControl) {

        

        $.ajax({
            url: window.location.origin + "/Application/GetPurchasingHead",
            data: JSON.stringify({ strValue: dropControl.value }),
            dataType: "json",
            contentType: "application/json",
            type: "POST",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out = JSON.parse(msg.result);
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));

                $.each(out, function (index, result) {
                    $('#' + dropControl.id).append($("<option></option>").val(result.PurchaseHead).html(result.PurchaseHead));

                });
            },
            error: function (msg) {
            },
            complete: function () {
                $('#' + dropControl.id).select2({
                    dropdownAutoWidth: true,
                    width: '100%'
                });
            },

        });


    },
    loadUserDepartCodeLeader: function (dropControl) {

        


        $.ajax({
            url: window.location.origin + "/Application/GetUserDeptLeader",
            data: JSON.stringify({ strValue: dropControl.value }),          
            dataType: "json",
            contentType: "application/json",
            type: "POST",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out = JSON.parse(msg.result);
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));

                $.each(out, function (index, result) {
                    $('#' + dropControl.id).append($("<option></option>").val(result.UserDeptLeader).html(result.UserDeptLeader));

                });
            },
            error: function (msg) {
            },
            complete: function () {
                $('#' + dropControl.id).select2({
                    dropdownAutoWidth: true,
                    width: '100%'
                });
            },

        });


    },
    loadDeptCodeLeaderNew: function (dropControl) {
        

        $.ajax({
            url: window.location.origin + "/Application/GetEPRDeptCodeLeader",
            data: JSON.stringify({ strValue: dropControl.checkvalue, strValue1: dropControl.value }),
            dataType: "json",
            contentType: "application/json",
            type: "POST",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out = JSON.parse(msg.result);
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));

                $.each(out, function (index, result) {
                    $('#' + dropControl.id).append($("<option></option>").val(result.DeptCodeLeader).html(result.DeptCodeLeader));

                });
            },
            error: function (msg) {
            },
            complete: function () {
                $('#' + dropControl.id).select2({
                    dropdownAutoWidth: true,
                    width: '100%'
                });
            },

        });

    },

    loadPRVendorDetails: function (dropControl) {

        


        $.ajax({
            url: window.location.origin + "/Application/GetPRVendorDetails",
            data: JSON.stringify({ strValue: dropControl.value }),
            dataType: "json",
            contentType: "application/json",
            type: "POST",
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out = JSON.parse(msg.result);
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));

                $.each(out, function (index, result) {
                    $('#' + dropControl.id).append($("<option></option>").val(result.VendorCode).html(result.VendorDetails));

                });
            },
            error: function (msg) {
            },
            complete: function () {
                $('#' + dropControl.id).select2({
                    dropdownAutoWidth: true,
                    width: '100%'
                });
            },

        });


    },
    loadWFReportTypes: function (dropControl) {

        


        $.ajax({
            url: window.location.origin + "/Application/GetWFReportTypes",
            data: JSON.stringify({ strValue: dropControl.value }),
            dataType: "json",
            contentType: "application/json",
            type: "POST",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out = JSON.parse(msg.result);
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));

                $.each(out, function (index, result) {
                    $('#' + dropControl.id).append($("<option></option>").val(result.ReportTypes).html(result.ReportTypes));

                });
            },
            error: function (msg) {
            },
            complete: function () {
                $('#' + dropControl.id).select2({
                    dropdownAutoWidth: true,
                    width: '100%'
                });
            },

        });


    },
    loadDepartmentInfo: function (dropControl) {

        


        $.ajax({
            url: window.location.origin + "/Application/GetDepartmentInfo",
            data: JSON.stringify({ strValue: dropControl.value }),
            dataType: "json",
            contentType: "application/json",
            type: "POST",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out = JSON.parse(msg.result);
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));

                $.each(out, function (index, result) {
                    $('#' + dropControl.id).append($("<option></option>").val(result.DepartmentName).html(result.DepartmentName));

                });
            },
            error: function (msg) {
            },
            complete: function () {
                $('#' + dropControl.id).select2({
                    dropdownAutoWidth: true,
                    width: '100%'
                });
            },

        });


    },
    loadSectionInfo: function (dropControl) {

        


        $.ajax({
            url: window.location.origin + "/Application/GetSectionInfo",
            data: JSON.stringify({ strValue: dropControl.value }),
            dataType: "json",
            contentType: "application/json",
            type: "POST",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out = JSON.parse(msg.result);
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));

                $.each(out, function (index, result) {
                    $('#' + dropControl.id).append($("<option></option>").val(result.SectionName).html(result.SectionName));

                });
            },
            error: function (msg) {
            },
            complete: function () {
                $('#' + dropControl.id).select2({
                    dropdownAutoWidth: true,
                    width: '100%'
                });
            },

        });


    },
    loadVMFMasterData: function (dropControl) {

        


        $.ajax({
            url: window.location.origin + "/Application/GetVMFMasterData",
            data: JSON.stringify({ strValue: dropControl.value }),
            dataType: "json",
            contentType: "application/json",
            type: "POST",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out = JSON.parse(msg.result);
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));

                $.each(out, function (index, result) {
                    $('#' + dropControl.id).append($("<option></option>").val(result.MasterData).html(result.MasterData));

                });
            },
            error: function (msg) {
            },
            complete: function () {
                $('#' + dropControl.id).select2({
                    dropdownAutoWidth: true,
                    width: '100%'
                });
            },

        });


    },
    loadITSERVICEMasterData: function (dropControl) {

        


        $.ajax({
            url: window.location.origin + "/Application/GetITSERVICEMasterData",
            data: JSON.stringify({ strValue: dropControl.value }),
            dataType: "json",
            contentType: "application/json",
            type: "POST",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out = JSON.parse(msg.result);
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));

                $.each(out, function (index, result) {
                    $('#' + dropControl.id).append($("<option></option>").val(result.MasterData).html(result.MasterData));

                });
            },
            error: function (msg) {
            },
            complete: function () {
                $('#' + dropControl.id).select2({
                    dropdownAutoWidth: true,
                    width: '100%'
                });
            },

        });


    },
    loadExpenseMasterData: function (dropControl) {

        


        $.ajax({
            url: window.location.origin + "/Application/ExpenseMasterData",
            data: JSON.stringify({ strValue: dropControl.value }),
            dataType: "json",
            contentType: "application/json",
            type: "POST",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out = JSON.parse(msg.result);
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));

                $.each(out, function (index, result) {
                    $('#' + dropControl.id).append($("<option></option>").val(result.MasterData).html(result.MasterData));

                });
            },
            error: function (msg) {
            },
            complete: function () {
                $('#' + dropControl.id).select2({
                    dropdownAutoWidth: true,
                    width: '100%'
                });
            },

        });


    },
    loadPaymentMasterData: function (dropControl) {

        


        $.ajax({
            url: window.location.origin + "/Application/PaymentMasterData",
            data: JSON.stringify({ strValue: dropControl.value }),
            dataType: "json",
            contentType: "application/json",
            type: "POST",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out = JSON.parse(msg.result);
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));

                $.each(out, function (index, result) {
                    $('#' + dropControl.id).append($("<option></option>").val(result.MasterData).html(result.MasterData));

                });
            },
            error: function (msg) {
            },
            complete: function () {
                $('#' + dropControl.id).select2({
                    dropdownAutoWidth: true,
                    width: '100%'
                });
            },

        });


    },
    loadRegReasonMasterData: function (dropControl) {

        


        $.ajax({
            url: window.location.origin + "/Application/GetRegReasonMasterData",
            data: JSON.stringify({ strValue: dropControl.value }),
            dataType: "json",
            contentType: "application/json",
            type: "POST",
            async: false,
            success: function (msg) {
                $app.CheckSessionExpired(msg);
                var out = JSON.parse(msg.result);
                $('#' + dropControl.id).html('');
                $('#' + dropControl.id).append($("<option></option>").val(0).html('--Select--'));

                $.each(out, function (index, result) {
                    $('#' + dropControl.id).append($("<option></option>").val(result.ResigID).html(result.Reason));

                });
            },
            error: function (msg) {
            },
            complete: function () {
                $('#' + dropControl.id).select2({
                    dropdownAutoWidth: true,
                    width: '100%'
                });
            },

        });


    },
}