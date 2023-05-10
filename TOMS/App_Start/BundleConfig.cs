using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.Web.Optimization;

namespace TOMS.App_Start
{
    public class BundleConfig
    {

        public static void RegisterBundles(BundleCollection bundles)
        {
            //For Header CSS 
            bundles.Add(new StyleBundle("~/css/Headerbundles").Include(
                                                    "~/admin-lte/plugins/font-awesome/css/font-awesome.min.css",
                                                    "~/admin-lte/css/ionicons.min.css",
                                                    "~/admin-lte/plugins/bootstrap/css/jasny-bootstrap.min.css",
                                                    "~/admin-lte/plugins/bootstrap/css/bootstrap.min.css",
                                                    "~/admin-lte/css/adminLTE.css",
                                                    "~/admin-lte/plugins/iCheck/flat/blue.css",
                                                    "~/admin-lte/plugins/morris/morris.css",
                                                    "~/admin-lte/plugins/jvectormap/jquery-jvectormap-1.2.2.css",
                                                    "~/admin-lte/plugins/datepicker/datepicker3.css",
                                                    "~/admin-lte/plugins/daterangepicker/daterangepicker-bs3.css",
                                                    "~/admin-lte/plugins/bootstrap-wysihtml5/bootstrap3-wysihtml5.min.css",
                                                    "~/admin-lte/css/google_font_api.css",
                                                    "~/Content/Progress.css",
                                                     "~/admin-lte/css/tooltip.css",
                                                     "~/admin-lte/plugins/timepicker/bootstrap-timepicker.min.css",
                                                     "~/admin-lte/plugins/Dropdown/select2.min.css",
                                                     "~/admin-lte/plugins/MultiSelect/css/multi-select.css",
                                                     "~/admin-lte/plugins/FlowChart/font-awesome.min.css",
                                                     "~/admin-lte/plugins/FlowChart/progress-wizard.min.css",
                                                      //"~/admin-lte/plugins/Tiles/animate.css",, 
                                                      // "~/admin-lte/plugins/Tiles/style.css"  
                                                      "~/Scripts/RTEWF-{version}.js"
                                                ));


            ////For Header JS 
            //ScriptBundle HeaderScripts = new ScriptBundle("~/Scripts/Headerbundles");
            //HeaderScripts.Include("~/Scripts/Test.js");
            //bundles.Add(HeaderScripts);


            ScriptBundle FooderScripts = new ScriptBundle("~/js/Headerbundles");
            FooderScripts.Include(           
                            
                                "~/Scripts/jquery-3.1.1.min.js",   
                                "~/admin-lte/js/jquery-ui.min.js",
                                "~/admin-lte/plugins/bootstrap/js/jasny-bootstrap.min.js",
                                "~/admin-lte/plugins/bootstrap/js/bootstrap.bundle.min.js",
                                "~/admin-lte/js/raphael-min.js",
                                "~/admin-lte/plugins/morris/morris.min.js",
                                "~/admin-lte/plugins/sparkline/jquery.sparkline.min.js",
                                "~/admin-lte/plugins/jvectormap/jquery-jvectormap-1.2.2.min.js",
                                "~/admin-lte/plugins/jvectormap/jquery-jvectormap-world-mill-en.js",
                                "~/admin-lte/plugins/knob/jquery.knob.js",
                                "~/admin-lte/js/moment.min.js",
                                "~/admin-lte/plugins/daterangepicker/daterangepicker.js",
                                "~/admin-lte/plugins/datepicker/bootstrap-datepicker.js",
                                "~/admin-lte/plugins/bootstrap-wysihtml5/bootstrap3-wysihtml5.all.min.js",
                                "~/admin-lte/plugins/slimScroll/jquery.slimscroll.min.js",
                                "~/admin-lte/plugins/fastclick/fastclick.js",
                                "~/admin-lte/js/adminlte.js",
                                //"~/admin-lte/js/pages/dashboard.js",
                                "~/admin-lte/plugins/bootstra/js/bootstrap.min.js",                                
                                "~/admin-lte/plugins/datatable/jquery.dataTables.min.js",
                                "~/admin-lte/plugins/datatable/dataTables.buttons.min.js",
                                "~/admin-lte/plugins/datatable/buttons.flash.min.js",
                                "~/admin-lte/plugins/datatable/jszip.min.js",
                                "~/admin-lte/plugins/datatable/pdfmake.min.js",
                                "~/admin-lte/plugins/datatable/vfs_fonts.js",
                                "~/admin-lte/plugins/datatable/buttons.html5.min.js",
                                "~/admin-lte/plugins/datatable/buttons.print.min.js",
                                "~/admin-lte/plugins/datatable/dataTables.responsive.min.js",
                                "~/admin-lte/plugins/datatable/dataTables.fixedHeader.min.js",
                                "~/admin-lte/plugins/timepicker/bootstrap-timepicker.min.js",
                                "~/admin-lte/plugins/Dropdown/select2.min.js",
                                "~/admin-lte/plugins/MultiSelect/js/jquery.multi-select.js",
                                 "~/admin-lte/plugins/MultiSelect/js/jquery.quicksearch.js",
                                "~/Scripts/application-{version}.js",
                                "~/Scripts/Validator.js",
                                "~/admin-lte/js/demo.js",
                                "~/admin-lte/js/custom.js",
                                "~/Scripts/MasterGrid-{version}.js",
                                "~/Scripts/excelimport-{version}.js",
                                "~/Scripts/Common-{version}.js",
                                "~/Scripts/AppMasterGrid-{version}.js",
                                "~/Scripts/OpexWF-{version}.js",
                                "~/Scripts/FormMasterGrid.js",
                                "~/admin-lte/js/xlsx.core.min.js",
                                "~/admin-lte/js/xls.core.min.js"
                                
                              );

            bundles.Add(FooderScripts);

            BundleTable.EnableOptimizations = false;

        }

    }
}
