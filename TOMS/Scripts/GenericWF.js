$GenericWF = {
    RData: [],

    CheckAppLoad: function () {

        $("<h5 class='box-title text-center' id='Title1' >Head Count Details</h5> <div id='tblGetGrid1' class='box-body table-responsive left25padding '></div>").insertAfter('#DataShow');
    },
    LoadDateGrid_Gen: function (context)
    {
        

        jQuery(function ($) {
        $.noConflict();              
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

            if (JRecivedData1.length > 0) {
               
                    var J = K - 1;
                    if (K == 1) {

                        $("<h5 class='box-title text-center'>" + TitleofGrid + "</h5> <div id='tblGetGrid" + K + "' class='box-body table-responsive left25padding '></div>").insertAfter('#DataShow');
                    }
                    else {
                        $("<h5 class='box-title text-center'>" + TitleofGrid + "</h5> <div id='tblGetGrid" + K + "' class='box-body table-responsive left25padding '></div>").insertAfter('#tblGetGrid' + J + '');
                    }
               
            }
        }

       
        });

       

    },
    GetDateGrid_Gen: function (context) {

        jQuery(function ($) {
        
        $.noConflict();

      
        var JRecivedData = context;       

        if (JRecivedData.length > 0) {

            for (var K = 1 ; K < JRecivedData.length ; K++) {
                console.log(K)
                var Hcount = 0;
                var columnsIn1 = JRecivedData[K];
                var columnsIn = columnsIn1[0];

                //for (var key in columnsIn) {
                //    
                //    if (key == 'Title')
                //    {
                //        TitleofGrid = columnsIn[key];
                //    }

                //    if (key =='Grand Total' || key =='RowNumber' || key=='Type') { Hcount ++ }

                //}


                $GenericWF.GenCommonGrid_Gen(JRecivedData[K], "GetGrid" + K + "");
                //if (Hcount == 3) {

                //    $OpexWF.GenCommonGridWithCollapes(JRecivedData[K], "EditTable");
                //}
                //else 
                //{
                //    $OpexWF.GenCommonGrid(JRecivedData[K], "GetGrid" + K + "");
                //}
            }
        }


//$OpexWF.GetDateGridTitle(JRecivedData);

        });
    },
    GenCommonGrid_Gen: function (context, Panel) {
        jQuery(function ($) {
            
          //  $.noConflict();

     
        if (context.length > 0) {
            //context pid = $masterGrid.SPID;

            var jsonResult = context;
            //jsonResult.pid = $masterGrid.SPID;
            //var jsonResult = [{ "name": "John", "birth": "1986-12-14", "city": "New York1" }, { "name": "John1", "birth": "1986-12-15", "city": "New York2" }, { "mani": "John1", "birth": "1986-12-15", "city": "New York3" }, { "kkk": "John1", "birth": "1986-12-15", "city": "New York" }, { "mmmm": "John1", "birth": "1986-12-15", "city": "New York4" }, { "xxxx": "John1", "birth": "1986-12-15", "city": "New York6" }];

            var gridObject = [];
            //var Panel = "GetGrid4";
            var results =  jsonResult;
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
                $masterGrid.gridData =  results;
                var modelContent = $masterGrid.createTable($masterGrid.gridObject, Panel);
                $('#tbl' + Panel).html('');
                $('#tbl' + Panel).html(modelContent);
                $masterGrid.LoadMastergrid($masterGrid.gridObject);

            } else {
                $('#tbl' + Panel).html('');
                $('#tbl' + Panel).html('<i>No Records</i>');
            }

        }

        });
    },
}
$(function () {
  
    if ($app.WFISJsonColumn == "1" ) {
        
        $('#tblGetUserHistoryListData').addClass("nodisp");

        $GenericWF.CheckAppLoad();
       
        setTimeout(function () {
            var i = 0
            $("#tblMasterGirdGetUserHistoryListData thead tr th").each(function () {

            i++;
            var YY = this.innerHTML.trim().toLowerCase();

            if (YY == "jsondata") {

                $("#tblMasterGirdGetUserHistoryListData").hide();
                
                var RowsDateCheck = $("#tblMasterGirdGetUserHistoryListData").dataTable().fnGetNodes();
                var hh = $(RowsDateCheck[0]).find("td:nth-child(" + i + ")").html();
                
                var JRecivedData1 = JSON.parse(hh);
                //var JRecivedData = JSON.parse(JRecivedData1);
                $GenericWF.RData = JRecivedData1;

                //$GenericWF.LoadDateGrid_Gen($GenericWF.RData);


                //$GenericWF.GetDateGrid_Gen($GenericWF.RData);

                $GenericWF.GenCommonGrid_Gen(JRecivedData1[0], "GetGrid1");
                
                
            }

        });       

        }, 250);        

    }
    else
    {
        $('#tblGetUserHistoryListData').removeClass("nodisp");
    }
    
});