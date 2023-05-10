using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.IO;
using System.Linq;
using System.Net;
using System.Text;
using System.Web;
using System.Web.Mvc;
using System.Web.Script.Serialization;
using TOMS.Models;

namespace TOMS.Controllers
{
    [AllowAnonymous]
    public class CommonWFController :  BaseController
    {
        //
        // GET: /CommonWF/


        #region "Commman App WF"


        public ActionResult GetNewAppID(string Application, string AppName, string FormID, string ISJsonColumn)
       {

           CommonWFServices.WorkFlowServicesSoapClient wf = new CommonWFServices.WorkFlowServicesSoapClient();

         DataTable dt;

         dt = wf.CreateNewAppID(Application, AppName, FormID, ISJsonColumn);

         //dt = wf.CreateNewAppID('TestForm1','TestForm1','commonapp');
         string strResult = "";
         if (dt.Rows.Count > 0)
         {
             strResult = "Request Created successfully the APPID IS :-  " + dt.Rows[0]["APPID"].ToString();
         }
         else
         {
             strResult = "Creat APPID process Error";
         }



         return BuidJsonResult(true, strResult);

     }

        //CreatePID("RS0004984","########",#CreatedId#,"Asset Movement","10.119.52.65",Apprv_List,PDI_Info)

        public ActionResult GetPID(string strAppID)
        {
            DataTable ApproverData = new DataTable();


            DataSet dataSet = new DataSet();
            DataTable customTable = new DataTable();
            DataColumn dcName = new DataColumn("Name", typeof(string));
            DataColumn ID = new DataColumn("ID", typeof(string));
            DataColumn Datef = new DataColumn("Datef", typeof(DateTime));
            dcName.MaxLength = 500;
            ID.MaxLength = 200;
            customTable.Columns.Add(dcName);
            customTable.Columns.Add(ID);
            customTable.Columns.Add(Datef);
            string userId = Session["UserID"].ToString();



            dataSet.Tables.Add(customTable);


            int Totalrow = customTable.Columns.Count;
            int row = 0;

            StringBuilder sb = new StringBuilder();
            GetCreateTableSql(customTable, "fdfdfd");

            foreach (DataColumn column in customTable.Columns)
            {
                string strco = column.DataType.ToString();
                row++;
                sb.Append(column.ColumnName);
                if (row != Totalrow)
                    sb.Append(" [nvarchar](max) NULL , ");
                else
                    sb.Append(" [nvarchar](max) NULL  ");
            }

           var d  = "[[{\"GL\":\"4105170100 - MO-Labor Protection Expense-Wo\",\"Amount\":21600.00,\"Title\":\"Monthly Budget Summary\"},{\"GL\":\"4105210000 - MO-consumables\",\"Amount\":2999.99,\"Title\":\"Monthly Budget Summary\"}]]";

           //string strDatajson = "\"[[{\\\"RowNumber\\\":1,\\\"Category\\\":\\\"FC\\\",\\\"Element\\\":\\\"MO-Repairs \\\\u0026 Maint. - Machine spres,WH machine service etc\\\",\\\"GL\\\":\\\"\\\",\\\"Method\\\":\\\"\\\",\\\"TNLX NBB FP\\\":0.00,\\\"TNLX NBB SP\\\":0.00,\\\"TNLX NON NBB - XM\\\":0.00,\\\"TNLVI NBB MB FP\\\":0.00,\\\"TNLVI NON NBB - XM\\\":24992.05,\\\"Grand Total\\\":24992.05,\\\"Type\\\":\\\"Parent\\\",\\\"Remarks\\\":\\\"\\\",\\\"Title\\\":\\\"Monthly Budget\\\"},{\\\"RowNumber\\\":2,\\\"Category\\\":\\\"FC\\\",\\\"Element\\\":\\\"MO-Repairs \\\\u0026 Maint. - Machine spres,WH machine service etc\\\",\\\"GL\\\":\\\"4105320700 - MO-Repairs \\\\u0026 Maintenance-Spare\\\",\\\"Method\\\":\\\"AmountBased\\\",\\\"TNLX NBB FP\\\":0.00,\\\"TNLX NBB SP\\\":0.00,\\\"TNLX NON NBB - XM\\\":0.00,\\\"TNLVI NBB MB FP\\\":0.00,\\\"TNLVI NON NBB - XM\\\":24992.05,\\\"Grand Total\\\":24992.05,\\\"Type\\\":\\\"Child\\\",\\\"Remarks\\\":\\\"\\\",\\\"Title\\\":\\\"Monthly Budget\\\"},{\\\"RowNumber\\\":3,\\\"Category\\\":\\\"VC\\\",\\\"Element\\\":\\\"MO-Processing Expense - Testing and inspection and calibration\\\",\\\"GL\\\":\\\"\\\",\\\"Method\\\":\\\"\\\",\\\"TNLX NBB FP\\\":0.00,\\\"TNLX NBB SP\\\":0.00,\\\"TNLX NON NBB - XM\\\":0.00,\\\"TNLVI NBB MB FP\\\":0.00,\\\"TNLVI NON NBB - XM\\\":5998.08,\\\"Grand Total\\\":5998.08,\\\"Type\\\":\\\"Parent\\\",\\\"Remarks\\\":\\\"\\\",\\\"Title\\\":\\\"Monthly Budget\\\"},{\\\"RowNumber\\\":4,\\\"Category\\\":\\\"VC\\\",\\\"Element\\\":\\\"MO-Processing Expense - Testing and inspection and calibration\\\",\\\"GL\\\":\\\"4105260100 - MO-Testing \\\\u0026 Inspection-Testin\\\",\\\"Method\\\":\\\"AmountBased\\\",\\\"TNLX NBB FP\\\":0.00,\\\"TNLX NBB SP\\\":0.00,\\\"TNLX NON NBB - XM\\\":0.00,\\\"TNLVI NBB MB FP\\\":0.00,\\\"TNLVI NON NBB - XM\\\":5998.08,\\\"Grand Total\\\":5998.08,\\\"Type\\\":\\\"Child\\\",\\\"Remarks\\\":\\\"\\\",\\\"Title\\\":\\\"Monthly Budget\\\"},{\\\"RowNumber\\\":5,\\\"Category\\\":\\\"FC\\\",\\\"Element\\\":\\\"MO-Office Expense - Printing, Stationery, Others\\\",\\\"GL\\\":\\\"\\\",\\\"Method\\\":\\\"\\\",\\\"TNLX NBB FP\\\":0.00,\\\"TNLX NBB SP\\\":0.00,\\\"TNLX NON NBB - XM\\\":0.00,\\\"TNLVI NBB MB FP\\\":3399.97,\\\"TNLVI NON NBB - XM\\\":17000.00,\\\"Grand Total\\\":20399.97,\\\"Type\\\":\\\"Parent\\\",\\\"Remarks\\\":\\\"\\\",\\\"Title\\\":\\\"Monthly Budget\\\"},{\\\"RowNumber\\\":6,\\\"Category\\\":\\\"FC\\\",\\\"Element\\\":\\\"MO-Office Expense - Printing, Stationery, Others\\\",\\\"GL\\\":\\\"4105510100 - MO-Office Expense-Stationery\\\",\\\"Method\\\":\\\"LineBased\\\",\\\"TNLX NBB FP\\\":0.00,\\\"TNLX NBB SP\\\":0.00,\\\"TNLX NON NBB - XM\\\":0.00,\\\"TNLVI NBB MB FP\\\":3399.97,\\\"TNLVI NON NBB - XM\\\":17000.00,\\\"Grand Total\\\":20399.97,\\\"Type\\\":\\\"Child\\\",\\\"Remarks\\\":\\\"\\\",\\\"Title\\\":\\\"Monthly Budget\\\"},{\\\"RowNumber\\\":7,\\\"Category\\\":\\\"DL\\\",\\\"Element\\\":\\\"MO-Labor Protection - EST coat\\\",\\\"GL\\\":\\\"\\\",\\\"Method\\\":\\\"\\\",\\\"TNLX NBB FP\\\":0.00,\\\"TNLX NBB SP\\\":0.00,\\\"TNLX NON NBB - XM\\\":0.00,\\\"TNLVI NBB MB FP\\\":3600.00,\\\"TNLVI NON NBB - XM\\\":18000.00,\\\"Grand Total\\\":21600.00,\\\"Type\\\":\\\"Parent\\\",\\\"Remarks\\\":\\\"\\\",\\\"Title\\\":\\\"Monthly Budget\\\"},{\\\"RowNumber\\\":8,\\\"Category\\\":\\\"DL\\\",\\\"Element\\\":\\\"MO-Labor Protection - EST coat\\\",\\\"GL\\\":\\\"4105170100 - MO-Labor Protection Expense-Wo\\\",\\\"Method\\\":\\\"LineBased\\\",\\\"TNLX NBB FP\\\":0.00,\\\"TNLX NBB SP\\\":0.00,\\\"TNLX NON NBB - XM\\\":0.00,\\\"TNLVI NBB MB FP\\\":3600.00,\\\"TNLVI NON NBB - XM\\\":18000.00,\\\"Grand Total\\\":21600.00,\\\"Type\\\":\\\"Child\\\",\\\"Remarks\\\":\\\"\\\",\\\"Title\\\":\\\"Monthly Budget\\\"},{\\\"RowNumber\\\":9,\\\"Category\\\":\\\"VC\\\",\\\"Element\\\":\\\"MO-Consumable - Consumable\\\",\\\"GL\\\":\\\"\\\",\\\"Method\\\":\\\"\\\",\\\"TNLX NBB FP\\\":0.00,\\\"TNLX NBB SP\\\":0.00,\\\"TNLX NON NBB - XM\\\":0.00,\\\"TNLVI NBB MB FP\\\":999.99,\\\"TNLVI NON NBB - XM\\\":2000.00,\\\"Grand Total\\\":2999.99,\\\"Type\\\":\\\"Parent\\\",\\\"Remarks\\\":\\\"\\\",\\\"Title\\\":\\\"Monthly Budget\\\"},{\\\"RowNumber\\\":10,\\\"Category\\\":\\\"VC\\\",\\\"Element\\\":\\\"MO-Consumable - Consumable\\\",\\\"GL\\\":\\\"4105210000 - MO-consumables\\\",\\\"Method\\\":\\\"LineBased\\\",\\\"TNLX NBB FP\\\":0.00,\\\"TNLX NBB SP\\\":0.00,\\\"TNLX NON NBB - XM\\\":0.00,\\\"TNLVI NBB MB FP\\\":999.99,\\\"TNLVI NON NBB - XM\\\":2000.00,\\\"Grand Total\\\":2999.99,\\\"Type\\\":\\\"Child\\\",\\\"Remarks\\\":\\\"\\\",\\\"Title\\\":\\\"Monthly Budget\\\"},{\\\"RowNumber\\\":11,\\\"Category\\\":\\\"Total\\\",\\\"Element\\\":\\\"\\\",\\\"GL\\\":\\\"\\\",\\\"Method\\\":\\\"\\\",\\\"TNLX NBB FP\\\":0.00,\\\"TNLX NBB SP\\\":0.00,\\\"TNLX NON NBB - XM\\\":0.00,\\\"TNLVI NBB MB FP\\\":7999.96,\\\"TNLVI NON NBB - XM\\\":67990.13,\\\"Grand Total\\\":75990.09,\\\"Type\\\":\\\"\\\",\\\"Remarks\\\":\\\"\\\",\\\"Title\\\":\\\"Monthly Budget\\\"}],[{\\\"GL\\\":\\\"4105170100 - MO-Labor Protection Expense-Wo\\\",\\\"Amount\\\":21600.00,\\\"Title\\\":\\\"Monthly Budget Summary\\\"},{\\\"GL\\\":\\\"4105210000 - MO-consumables\\\",\\\"Amount\\\":2999.99,\\\"Title\\\":\\\"Monthly Budget Summary\\\"},{\\\"GL\\\":\\\"4105260100 - MO-Testing \\\\u0026 Inspection-Testin\\\",\\\"Amount\\\":5998.08,\\\"Title\\\":\\\"Monthly Budget Summary\\\"},{\\\"GL\\\":\\\"4105320700 - MO-Repairs \\\\u0026 Maintenance-Spare\\\",\\\"Amount\\\":24992.05,\\\"Title\\\":\\\"Monthly Budget Summary\\\"},{\\\"GL\\\":\\\"4105510100 - MO-Office Expense-Stationery\\\",\\\"Amount\\\":20399.97,\\\"Title\\\":\\\"Monthly Budget Summary\\\"},{\\\"GL\\\":\\\"TOTAL\\\",\\\"Amount\\\":75990.09,\\\"Title\\\":\\\"Monthly Budget Summary\\\"}],[{\\\"RowNumber\\\":1,\\\"Category\\\":\\\"Total\\\",\\\"Element\\\":\\\"\\\",\\\"GL\\\":\\\"\\\",\\\"TNLX NBB FP\\\":null,\\\"TNLX NBB SP\\\":null,\\\"TNLX NON NBB - XM\\\":null,\\\"TNLVI NBB MB FP\\\":null,\\\"TNLVI NON NBB - XM\\\":null,\\\"Grand Total\\\":null,\\\"Title\\\":\\\"Future Budget\\\"}],[{\\\"GL\\\":\\\"TOTAL\\\",\\\"Amount\\\":null,\\\"Title\\\":\\\"Future Budget Summary\\\"}],[{\\\"Source\\\":\\\"Payroll\\\",\\\"LabourType\\\":\\\"\\\",\\\"DL\\\":149,\\\"FGT\\\":0,\\\"TECH 3\\\":5,\\\"ENG 1\\\":42,\\\"ENG 2\\\":22,\\\"ENG 3\\\":6,\\\"ENG 4\\\":2,\\\"ENG 5\\\":2,\\\"ENG 6\\\":0,\\\"ENG 7\\\":1,\\\"ENG 8\\\":0,\\\"ENG 9\\\":0,\\\"Title\\\":\\\"Head Count Details\\\"},{\\\"Source\\\":\\\"PMS\\\",\\\"LabourType\\\":\\\"IDL\\\",\\\"DL\\\":0,\\\"FGT\\\":0,\\\"TECH 3\\\":0,\\\"ENG 1\\\":1,\\\"ENG 2\\\":2,\\\"ENG 3\\\":7,\\\"ENG 4\\\":2,\\\"ENG 5\\\":2,\\\"ENG 6\\\":0,\\\"ENG 7\\\":1,\\\"ENG 8\\\":0,\\\"ENG 9\\\":0,\\\"Title\\\":\\\"Head Count Details\\\"},{\\\"Source\\\":\\\"PMS\\\",\\\"LabourType\\\":\\\"DL2\\\",\\\"DL\\\":165,\\\"FGT\\\":0,\\\"TECH 3\\\":5,\\\"ENG 1\\\":42,\\\"ENG 2\\\":19,\\\"ENG 3\\\":0,\\\"ENG 4\\\":0,\\\"ENG 5\\\":0,\\\"ENG 6\\\":0,\\\"ENG 7\\\":0,\\\"ENG 8\\\":0,\\\"ENG 9\\\":0,\\\"Title\\\":\\\"Head Count Details\\\"},{\\\"Source\\\":\\\"PMS\\\",\\\"LabourType\\\":\\\"DL\\\",\\\"DL\\\":20,\\\"FGT\\\":0,\\\"TECH 3\\\":0,\\\"ENG 1\\\":0,\\\"ENG 2\\\":0,\\\"ENG 3\\\":0,\\\"ENG 4\\\":0,\\\"ENG 5\\\":0,\\\"ENG 6\\\":0,\\\"ENG 7\\\":0,\\\"ENG 8\\\":0,\\\"ENG 9\\\":0,\\\"Title\\\":\\\"Head Count Details\\\"},{\\\"Source\\\":\\\"PMS Total\\\",\\\"LabourType\\\":\\\"\\\",\\\"DL\\\":185,\\\"FGT\\\":0,\\\"TECH 3\\\":5,\\\"ENG 1\\\":43,\\\"ENG 2\\\":21,\\\"ENG 3\\\":7,\\\"ENG 4\\\":2,\\\"ENG 5\\\":2,\\\"ENG 6\\\":0,\\\"ENG 7\\\":1,\\\"ENG 8\\\":0,\\\"ENG 9\\\":0,\\\"Title\\\":\\\"Head Count Details\\\"}]]\"\r\n\"[[{\\\"RowNumber\\\":1,\\\"Category\\\":\\\"FC\\\",\\\"Element\\\":\\\"MO-Repairs \\\\u0026 Maint. - Machine spres,WH machine service etc\\\",\\\"GL\\\":\\\"\\\",\\\"Method\\\":\\\"\\\",\\\"TNLX NBB FP\\\":0.00,\\\"TNLX NBB SP\\\":0.00,\\\"TNLX NON NBB - XM\\\":0.00,\\\"TNLVI NBB MB FP\\\":0.00,\\\"TNLVI NON NBB - XM\\\":24992.05,\\\"Grand Total\\\":24992.05,\\\"Type\\\":\\\"Parent\\\",\\\"Remarks\\\":\\\"\\\",\\\"Title\\\":\\\"Monthly Budget\\\"},{\\\"RowNumber\\\":2,\\\"Category\\\":\\\"FC\\\",\\\"Element\\\":\\\"MO-Repairs \\\\u0026 Maint. - Machine spres,WH machine service etc\\\",\\\"GL\\\":\\\"4105320700 - MO-Repairs \\\\u0026 Maintenance-Spare\\\",\\\"Method\\\":\\\"AmountBased\\\",\\\"TNLX NBB FP\\\":0.00,\\\"TNLX NBB SP\\\":0.00,\\\"TNLX NON NBB - XM\\\":0.00,\\\"TNLVI NBB MB FP\\\":0.00,\\\"TNLVI NON NBB - XM\\\":24992.05,\\\"Grand Total\\\":24992.05,\\\"Type\\\":\\\"Child\\\",\\\"Remarks\\\":\\\"\\\",\\\"Title\\\":\\\"Monthly Budget\\\"},{\\\"RowNumber\\\":3,\\\"Category\\\":\\\"VC\\\",\\\"Element\\\":\\\"MO-Processing Expense - Testing and inspection and calibration\\\",\\\"GL\\\":\\\"\\\",\\\"Method\\\":\\\"\\\",\\\"TNLX NBB FP\\\":0.00,\\\"TNLX NBB SP\\\":0.00,\\\"TNLX NON NBB - XM\\\":0.00,\\\"TNLVI NBB MB FP\\\":0.00,\\\"TNLVI NON NBB - XM\\\":5998.08,\\\"Grand Total\\\":5998.08,\\\"Type\\\":\\\"Parent\\\",\\\"Remarks\\\":\\\"\\\",\\\"Title\\\":\\\"Monthly Budget\\\"},{\\\"RowNumber\\\":4,\\\"Category\\\":\\\"VC\\\",\\\"Element\\\":\\\"MO-Processing Expense - Testing and inspection and calibration\\\",\\\"GL\\\":\\\"4105260100 - MO-Testing \\\\u0026 Inspection-Testin\\\",\\\"Method\\\":\\\"AmountBased\\\",\\\"TNLX NBB FP\\\":0.00,\\\"TNLX NBB SP\\\":0.00,\\\"TNLX NON NBB - XM\\\":0.00,\\\"TNLVI NBB MB FP\\\":0.00,\\\"TNLVI NON NBB - XM\\\":5998.08,\\\"Grand Total\\\":5998.08,\\\"Type\\\":\\\"Child\\\",\\\"Remarks\\\":\\\"\\\",\\\"Title\\\":\\\"Monthly Budget\\\"},{\\\"RowNumber\\\":5,\\\"Category\\\":\\\"FC\\\",\\\"Element\\\":\\\"MO-Office Expense - Printing, Stationery, Others\\\",\\\"GL\\\":\\\"\\\",\\\"Method\\\":\\\"\\\",\\\"TNLX NBB FP\\\":0.00,\\\"TNLX NBB SP\\\":0.00,\\\"TNLX NON NBB - XM\\\":0.00,\\\"TNLVI NBB MB FP\\\":3399.97,\\\"TNLVI NON NBB - XM\\\":17000.00,\\\"Grand Total\\\":20399.97,\\\"Type\\\":\\\"Parent\\\",\\\"Remarks\\\":\\\"\\\",\\\"Title\\\":\\\"Monthly Budget\\\"},{\\\"RowNumber\\\":6,\\\"Category\\\":\\\"FC\\\",\\\"Element\\\":\\\"MO-Office Expense - Printing, Stationery, Others\\\",\\\"GL\\\":\\\"4105510100 - MO-Office Expense-Stationery\\\",\\\"Method\\\":\\\"LineBased\\\",\\\"TNLX NBB FP\\\":0.00,\\\"TNLX NBB SP\\\":0.00,\\\"TNLX NON NBB - XM\\\":0.00,\\\"TNLVI NBB MB FP\\\":3399.97,\\\"TNLVI NON NBB - XM\\\":17000.00,\\\"Grand Total\\\":20399.97,\\\"Type\\\":\\\"Child\\\",\\\"Remarks\\\":\\\"\\\",\\\"Title\\\":\\\"Monthly Budget\\\"},{\\\"RowNumber\\\":7,\\\"Category\\\":\\\"DL\\\",\\\"Element\\\":\\\"MO-Labor Protection - EST coat\\\",\\\"GL\\\":\\\"\\\",\\\"Method\\\":\\\"\\\",\\\"TNLX NBB FP\\\":0.00,\\\"TNLX NBB SP\\\":0.00,\\\"TNLX NON NBB - XM\\\":0.00,\\\"TNLVI NBB MB FP\\\":3600.00,\\\"TNLVI NON NBB - XM\\\":18000.00,\\\"Grand Total\\\":21600.00,\\\"Type\\\":\\\"Parent\\\",\\\"Remarks\\\":\\\"\\\",\\\"Title\\\":\\\"Monthly Budget\\\"},{\\\"RowNumber\\\":8,\\\"Category\\\":\\\"DL\\\",\\\"Element\\\":\\\"MO-Labor Protection - EST coat\\\",\\\"GL\\\":\\\"4105170100 - MO-Labor Protection Expense-Wo\\\",\\\"Method\\\":\\\"LineBased\\\",\\\"TNLX NBB FP\\\":0.00,\\\"TNLX NBB SP\\\":0.00,\\\"TNLX NON NBB - XM\\\":0.00,\\\"TNLVI NBB MB FP\\\":3600.00,\\\"TNLVI NON NBB - XM\\\":18000.00,\\\"Grand Total\\\":21600.00,\\\"Type\\\":\\\"Child\\\",\\\"Remarks\\\":\\\"\\\",\\\"Title\\\":\\\"Monthly Budget\\\"},{\\\"RowNumber\\\":9,\\\"Category\\\":\\\"VC\\\",\\\"Element\\\":\\\"MO-Consumable - Consumable\\\",\\\"GL\\\":\\\"\\\",\\\"Method\\\":\\\"\\\",\\\"TNLX NBB FP\\\":0.00,\\\"TNLX NBB SP\\\":0.00,\\\"TNLX NON NBB - XM\\\":0.00,\\\"TNLVI NBB MB FP\\\":999.99,\\\"TNLVI NON NBB - XM\\\":2000.00,\\\"Grand Total\\\":2999.99,\\\"Type\\\":\\\"Parent\\\",\\\"Remarks\\\":\\\"\\\",\\\"Title\\\":\\\"Monthly Budget\\\"},{\\\"RowNumber\\\":10,\\\"Category\\\":\\\"VC\\\",\\\"Element\\\":\\\"MO-Consumable - Consumable\\\",\\\"GL\\\":\\\"4105210000 - MO-consumables\\\",\\\"Method\\\":\\\"LineBased\\\",\\\"TNLX NBB FP\\\":0.00,\\\"TNLX NBB SP\\\":0.00,\\\"TNLX NON NBB - XM\\\":0.00,\\\"TNLVI NBB MB FP\\\":999.99,\\\"TNLVI NON NBB - XM\\\":2000.00,\\\"Grand Total\\\":2999.99,\\\"Type\\\":\\\"Child\\\",\\\"Remarks\\\":\\\"\\\",\\\"Title\\\":\\\"Monthly Budget\\\"},{\\\"RowNumber\\\":11,\\\"Category\\\":\\\"Total\\\",\\\"Element\\\":\\\"\\\",\\\"GL\\\":\\\"\\\",\\\"Method\\\":\\\"\\\",\\\"TNLX NBB FP\\\":0.00,\\\"TNLX NBB SP\\\":0.00,\\\"TNLX NON NBB - XM\\\":0.00,\\\"TNLVI NBB MB FP\\\":7999.96,\\\"TNLVI NON NBB - XM\\\":67990.13,\\\"Grand Total\\\":75990.09,\\\"Type\\\":\\\"\\\",\\\"Remarks\\\":\\\"\\\",\\\"Title\\\":\\\"Monthly Budget\\\"}],[{\\\"GL\\\":\\\"4105170100 - MO-Labor Protection Expense-Wo\\\",\\\"Amount\\\":21600.00,\\\"Title\\\":\\\"Monthly Budget Summary\\\"},{\\\"GL\\\":\\\"4105210000 - MO-consumables\\\",\\\"Amount\\\":2999.99,\\\"Title\\\":\\\"Monthly Budget Summary\\\"},{\\\"GL\\\":\\\"4105260100 - MO-Testing \\\\u0026 Inspection-Testin\\\",\\\"Amount\\\":5998.08,\\\"Title\\\":\\\"Monthly Budget Summary\\\"},{\\\"GL\\\":\\\"4105320700 - MO-Repairs \\\\u0026 Maintenance-Spare\\\",\\\"Amount\\\":24992.05,\\\"Title\\\":\\\"Monthly Budget Summary\\\"},{\\\"GL\\\":\\\"4105510100 - MO-Office Expense-Stationery\\\",\\\"Amount\\\":20399.97,\\\"Title\\\":\\\"Monthly Budget Summary\\\"},{\\\"GL\\\":\\\"TOTAL\\\",\\\"Amount\\\":75990.09,\\\"Title\\\":\\\"Monthly Budget Summary\\\"}],[{\\\"RowNumber\\\":1,\\\"Category\\\":\\\"Total\\\",\\\"Element\\\":\\\"\\\",\\\"GL\\\":\\\"\\\",\\\"TNLX NBB FP\\\":null,\\\"TNLX NBB SP\\\":null,\\\"TNLX NON NBB - XM\\\":null,\\\"TNLVI NBB MB FP\\\":null,\\\"TNLVI NON NBB - XM\\\":null,\\\"Grand Total\\\":null,\\\"Title\\\":\\\"Future Budget\\\"}],[{\\\"GL\\\":\\\"TOTAL\\\",\\\"Amount\\\":null,\\\"Title\\\":\\\"Future Budget Summary\\\"}],[{\\\"Source\\\":\\\"Payroll\\\",\\\"LabourType\\\":\\\"\\\",\\\"DL\\\":149,\\\"FGT\\\":0,\\\"TECH 3\\\":5,\\\"ENG 1\\\":42,\\\"ENG 2\\\":22,\\\"ENG 3\\\":6,\\\"ENG 4\\\":2,\\\"ENG 5\\\":2,\\\"ENG 6\\\":0,\\\"ENG 7\\\":1,\\\"ENG 8\\\":0,\\\"ENG 9\\\":0,\\\"Title\\\":\\\"Head Count Details\\\"},{\\\"Source\\\":\\\"PMS\\\",\\\"LabourType\\\":\\\"IDL\\\",\\\"DL\\\":0,\\\"FGT\\\":0,\\\"TECH 3\\\":0,\\\"ENG 1\\\":1,\\\"ENG 2\\\":2,\\\"ENG 3\\\":7,\\\"ENG 4\\\":2,\\\"ENG 5\\\":2,\\\"ENG 6\\\":0,\\\"ENG 7\\\":1,\\\"ENG 8\\\":0,\\\"ENG 9\\\":0,\\\"Title\\\":\\\"Head Count Details\\\"},{\\\"Source\\\":\\\"PMS\\\",\\\"LabourType\\\":\\\"DL2\\\",\\\"DL\\\":165,\\\"FGT\\\":0,\\\"TECH 3\\\":5,\\\"ENG 1\\\":42,\\\"ENG 2\\\":19,\\\"ENG 3\\\":0,\\\"ENG 4\\\":0,\\\"ENG 5\\\":0,\\\"ENG 6\\\":0,\\\"ENG 7\\\":0,\\\"ENG 8\\\":0,\\\"ENG 9\\\":0,\\\"Title\\\":\\\"Head Count Details\\\"},{\\\"Source\\\":\\\"PMS\\\",\\\"LabourType\\\":\\\"DL\\\",\\\"DL\\\":20,\\\"FGT\\\":0,\\\"TECH 3\\\":0,\\\"ENG 1\\\":0,\\\"ENG 2\\\":0,\\\"ENG 3\\\":0,\\\"ENG 4\\\":0,\\\"ENG 5\\\":0,\\\"ENG 6\\\":0,\\\"ENG 7\\\":0,\\\"ENG 8\\\":0,\\\"ENG 9\\\":0,\\\"Title\\\":\\\"Head Count Details\\\"},{\\\"Source\\\":\\\"PMS Total\\\",\\\"LabourType\\\":\\\"\\\",\\\"DL\\\":185,\\\"FGT\\\":0,\\\"TECH 3\\\":5,\\\"ENG 1\\\":43,\\\"ENG 2\\\":21,\\\"ENG 3\\\":7,\\\"ENG 4\\\":2,\\\"ENG 5\\\":2,\\\"ENG 6\\\":0,\\\"ENG 7\\\":1,\\\"ENG 8\\\":0,\\\"ENG 9\\\":0,\\\"Title\\\":\\\"Head Count Details\\\"}]]\"";

          // string URL = "http://10.208.38.19:8013/api/DBContex/Getbudgetappdet?pid=23303384&tid=2&Taskname=";
          // HttpWebRequest request = (HttpWebRequest)WebRequest.Create(URL);
          // request.ContentType = "application/json; charset=utf-8";
          //// request.Headers["Authorization"] = "Basic " + Convert.ToBase64String(Encoding.GetEncoding("ISO-8859-1").GetBytes("username:password"));
          //// request.PreAuthenticate = true;
          // HttpWebResponse response = request.GetResponse() as HttpWebResponse;
          // using (Stream responseStream = response.GetResponseStream())
          // {
          //     StreamReader reader = new StreamReader(responseStream, Encoding.UTF8);
          //     Console.WriteLine(reader.ReadToEnd());
          // }


           //string s = new JavaScriptSerializer().Serialize(strDatajson);

            //string s = strDatajson;

            //Test
            //ApproverData.Columns.Add("FromCostCenter", typeof(string));
            //ApproverData.Columns.Add("AssetClass", typeof(string));
            //ApproverData.Columns.Add("AssetDescription", typeof(string));
            //ApproverData.Columns.Add("AssetNumber", typeof(string));
            //ApproverData.Columns.Add("SubNumber", typeof(string));
            //ApproverData.Columns.Add("ModelNumber", typeof(string));
            //ApproverData.Columns.Add("Specifications", typeof(string));
            //ApproverData.Columns.Add("AssetValue", typeof(string));
            //ApproverData.Columns.Add("ToCostCenter", typeof(string));
            //ApproverData.Columns.Add("FromLocation", typeof(string));
            //ApproverData.Columns.Add("ToLocation", typeof(string));
            //ApproverData.Columns.Add("Remarks", typeof(string));


            ApproverData.Columns.Add("ISJsonColumn", typeof(string));
            ApproverData.Columns.Add("JsonData", typeof(string));




            //LogisticsPR
            //ApproverData.Columns.Add("BoeId", typeof(string));
            //ApproverData.Columns.Add("BoeDate", typeof(string));
            //ApproverData.Columns.Add("HouseBillNo", typeof(string));
            //ApproverData.Columns.Add("HouseBilldate", typeof(string));
            //ApproverData.Columns.Add("AssesableValue", typeof(string));
            //ApproverData.Columns.Add("Bcd", typeof(string));
            //ApproverData.Columns.Add("Sws", typeof(string));
            //ApproverData.Columns.Add("Igst", typeof(string));
            //ApproverData.Columns.Add("TotalDuty", typeof(string));

            //ApproverData.Columns.Add("SAP_Asset_Id", typeof(string));
            //ApproverData.Columns.Add("Asset_Name", typeof(string));
            //ApproverData.Columns.Add("FromLocation", typeof(string));
            //ApproverData.Columns.Add("ToLocation", typeof(string));
            //ApproverData.Columns.Add("FromCostCenter", typeof(string));
            //ApproverData.Columns.Add("ToCostCenter", typeof(string));
            //ApproverData.Columns.Add("ModifyDate", typeof(string));





            //ApproverData.Columns.Add("FromCostCenter", typeof(string));
            //ApproverData.Columns.Add("AssetClass", typeof(string));
            //ApproverData.Columns.Add("AssetDescription", typeof(string));
            //ApproverData.Columns.Add("AssetNumber", typeof(string));
            //ApproverData.Columns.Add("SubNumber", typeof(string));
            //ApproverData.Columns.Add("ModelNumber", typeof(string));
            //ApproverData.Columns.Add("Specifications", typeof(string));
            //ApproverData.Columns.Add("AssetValue", typeof(string));
            //ApproverData.Columns.Add("ToCostCenter", typeof(string));
            //ApproverData.Columns.Add("FromLocation", typeof(string));
            //ApproverData.Columns.Add("ToLocation", typeof(string));
            //ApproverData.Columns.Add("Remarks", typeof(string));







            //ApproverData.Columns.Add("AssetNumber", typeof(string));
            //ApproverData.Columns.Add("SubNumber", typeof(string));
            //ApproverData.Columns.Add("Location", typeof(string));
            //ApproverData.Columns.Add("DownTimeID", typeof(string));
            //ApproverData.Columns.Add("IsPlanned", typeof(string));
            //ApproverData.Columns.Add("SpareId", typeof(string));
            //ApproverData.Columns.Add("PartNumber", typeof(string));
            //ApproverData.Columns.Add("SpareCategory", typeof(string));
            //ApproverData.Columns.Add("Quantity", typeof(string));






            //ApproverData.Columns.Add("DutyPaymentDesc", typeof(string));
            //ApproverData.Columns.Add("PaymentAmount", typeof(string));
            //ApproverData.Columns.Add("BOE", typeof(string));

            ApproverData.TableName = "ApproverData";

            ////LogisticsPR     
            //ApproverData.Rows.Add(new Object[]{
            //      userId,
            //     System.DateTime.Now,
            //     "HouseBillNo001",
            //     System.DateTime.Now,
            //     "2059.0","12.0",
            //     "124.0",
            //     "890.0",
            //     "0.0"
            //});

            //ApproverData.Rows.Add(new Object[]{
            //    "123", 
            //    "1222",
            //    "che",
            //    "0230512",
            //    "0",
            //    "1",
            //    "123",
            //    "CL",
            //    "450"
            //          });

            ApproverData.Rows.Add(new Object[]{
                 //  "R89B05",
                 //"J401",
                 //"ANTENA SHEILDING BOX",
                 //"110000001347",
                 //"",
                 //"",
                 // "Custom Made",
                 //  "333938",
                 //   "RBT25",
                 //   "",
                 //   "",
                 //"B3 to TN plant"


                  //"RB9B05",
                  //  "LJ401",
                  //   "Idle test fixtures- C3B",
                  //  "180000003811",
                  //  "0000",
                  // "",
                  // "",
                  //  "1497.328",
                  //  "RB9B05",
                  //  "B2/G/Maintenance Room",
                  //  "B3/G/Shop Floor",
                  // "test",

                  "1",
                  ""+d+""
            });


           // string Result = string.Empty;
           //// DataTable ApproverData = new DataTable();
           // ApproverData.Columns.Add("EmployeeId");
           // ApproverData.Columns.Add("EmployeeName");
           // ApproverData.Columns.Add("DepartName");
           // ApproverData.Columns.Add("CurrentSite");            
           // ApproverData.Columns.Add("PassportNO");
           // ApproverData.Columns.Add("Nationality");
           // ApproverData.Columns.Add("CovidTest");
           // ApproverData.Columns.Add("TestedDate");
           // ApproverData.Columns.Add("TestResult");
           // ApproverData.Columns.Add("VisavaildDate");
           // ApproverData.Columns.Add("ObsDormName");
           // ApproverData.Columns.Add("ObsFromDate");
           // ApproverData.Columns.Add("ObsToDate");            
           // ApproverData.Columns.Add("DormName");
           // ApproverData.Columns.Add("StayStartDate");
           // ApproverData.Columns.Add("StayEndDate");

           // ApproverData.Rows.Add(new object[] {
           //                                 "RS0001360",
           //                                  "siva",
           //                                  "IT",
           //                                  "AP",
           //                                 "142324354ERE6545",
           //                                 "INDIA",
           //                                 "1",
           //                                 "Oct  6 2020 12:00AM",
           //                                 "Negative",
           //                                 "Oct  6 2020 12:00AM",
           //                                 "D6",
           //                                 "Oct  6 2020 12:00AM" , 
           //                                 "Oct  7 2020 12:00AM" , 
           //                                  "D15",                                                                                   
           //                                 "Oct  6 2020 12:00AM",
           //                                 "Oct  7 2020 12:00AM",
           //                                });
           // ApproverData.TableName = "ApproverData";

            //DataTable dtApprover = new DataTable();
            //dtApprover.TableName = "Approver";
            //dtApprover.Columns.Add("AppList", typeof(string));
            //dtApprover.Rows.Add(new object[] { "InchargeID:RS0001360" });
            //dtApprover.Rows.Add(new object[] { "HeadID:RS0001360" });
            //dtApprover.Rows.Add(new object[] { "HQ:RS0001360" });

            

            DataTable Approver = new DataTable();





            Approver.TableName = "Approver";

            Approver.Columns.Add("AppList", typeof(string));



            //Approver.Rows.Add(new object[] { "InchargeID:RS0001360" });
            //Approver.Rows.Add(new object[] { "HeadID:RS0001360" });
            //Approver.Rows.Add(new object[] { "HQ:RS0001360" });


           // Approver.Rows.Add(new Object[]{
           //     "InchargeID:rs0002348"               
           //});
           // // Approver.Rows.Add(new Object[]{
           // //     "System User:SystemUser"               
           // //});
           // Approver.Rows.Add(new Object[]{
           //     "HeadID:rs0003054"               
           //});
           // Approver.Rows.Add(new Object[]{
           //     "TT:rs0002348"               
           //});

           // Approver.Rows.Add(new Object[]{
           //     "TT1:rs0003054"               
           //});

            Approver.Rows.Add(new Object[]{
              "Line Leader:RS0002676"               
           });
            Approver.Rows.Add(new Object[]{
              "Quality:RS0003054"               
           });


            CommonWFServices.WorkFlowServicesSoapClient wf = new CommonWFServices.WorkFlowServicesSoapClient();

            DataTable dt;
            //if (userId.ToString().ToUpper() == "RS0003054")
            //{

            //    dt = wf.CreatePID(userId, Session["UserPassword"].ToString(), 7229, "Test", "120.12.120.12", "", "", ApproverData, null);
            //}
            //else
            //{
            //    dt = wf.CreatePID(userId, Session["UserPassword"].ToString(), 5228, "Test", "120.12.120.12", "", "", ApproverData, null);
            //}

            dt = wf.CreatePID(userId, "", Convert.ToInt32(strAppID), "Test", "120.12.120.12", "", "", ApproverData, Approver);

            //dt = wf.CreatePID("RS0002348","Password",#CreatedId#,"Asset Movement","10.119.52.65",Apprv_List,PDI_Info)
            string strResult = "";
            if (dt.Rows.Count > 0)
            {
                strResult = "Request Created successfully the PID IS :-  " + dt.Rows[0]["PID"].ToString();
            }
            else
            {
                strResult = "Creat PID process Error";
            }



            return BuidJsonResult(true, strResult);
        }


        public string PID_Status()
        {
            DataTable PIDList = new DataTable();

            PIDList.TableName = "Approver";

            PIDList.Columns.Add("PID", typeof(string));

            PIDList.Rows.Add(new Object[]{
                "22628647"               
           });
            CommonWFServices.WorkFlowServicesSoapClient wf = new CommonWFServices.WorkFlowServicesSoapClient();
            var Result = wf.GetPIDStatus(PIDList, "0", "1");
            var Result1 = wf.GetDetailsPIDStatus(PIDList, "0", "0");

            return "";

        }

        public string GetFileName(string SiteID, string LabourcategoryID)
        {
            ErrorLog errLog = new ErrorLog();

            DirectoryInfo d = new DirectoryInfo(@"E:\Test\Personnel Picture11062019");//Assuming Test is your Folder
            FileInfo[] Files = d.GetFiles("*.jpg"); //Getting Text files
            string str = "";

            MasterModel mas = new MasterModel(Session["UserID"].ToString());
            DataTable dt = mas.GetData("LiveEmp_Sp", "SiteID@" + Convert.ToString(SiteID) + "~" + "LabourcategoryID@" + Convert.ToString(LabourcategoryID));

            // fileName.IndexOf(".");


            string from = @"E:\Test\Personnel Picture11062019\";
            string to = @"E:\Test\Personnel Picture11062019\";

            // Amul m_RS34600420

            DataTable dt2 = new DataTable();
            dt2.Columns.Add("Empid");



            DataTable dt1 = new DataTable();
            dt1.Columns.Add("Empid");
            dt1.Columns.Add("FileName");



            foreach (FileInfo file in Files)
            {
                string[] strname = file.Name.Split('_');
                dt1.Rows.Add(strname[0], file.Name);
            }

            for (int i = 0; i < dt.Rows.Count; i++)
            {

                string NewFileName = dt.Rows[i]["EmployeeName"].ToString().ToUpper().Trim() + " " + dt.Rows[i]["FatherName"].ToString().ToUpper().Substring(0, 1) + "_" + dt.Rows[i]["Empid"].ToString().ToUpper();

                int strEmpid = Convert.ToInt32(dt.Rows[i]["Empid"].ToString().Substring(2));

                var check = dt1.Select("Empid='" + strEmpid.ToString() + "'");
                if (check.Length > 0)
                {
                    DataTable dtcheck = dt1.Select("Empid=" + strEmpid.ToString()).CopyToDataTable();
                    try
                    {
                        System.IO.File.Move(from + dtcheck.Rows[0][1].ToString(), to + NewFileName + ".jpg"); // Try to move
                        Console.WriteLine("Moved"); // Success
                    }
                    catch (System.IO.FileNotFoundException e)
                    {
                        Console.WriteLine(e); // Write error
                    }

                }
                else
                {
                    string path = ConfigurationManager.AppSettings["Log"].ToString();

                    using (StreamWriter writer = new StreamWriter(path, true))
                    {
                        writer.WriteLine(dt.Rows[i]["Empid"].ToString() + "-" + dt.Rows[i]["EmployeeName"].ToString());
                        writer.Close();
                    }

                    dt2.Rows.Add(dt.Rows[i]["Empid"].ToString().ToUpper());
                }



                //foreach (FileInfo file in Files)
                //{   

                //    from = from + file.Name;



                //    if (file.Name.IndexOf(str) > 0)
                //    {

                //        to = to + file.Name.Replace(".jpg", "") + "1" + ".jpg";


                //    }

                //    str = str + ", " + file.Name;
                //}

                //dt.Rows[i]["EmployeeName"].ToString().ToUpper();
                //dt.Rows[i]["FatherName"].ToString().ToUpper();
                //dt.Rows[i]["Empid"].ToString().ToLower();
                // from = from + file.Name;

            }


            //foreach (FileInfo file in Files)
            //{

            //    string from = @"E:\Test\Personnel Picture11062019\";
            //    from = from + file.Name;



            //    if (file.Name.IndexOf("Test") > 0)
            //    {


            //        string to = @"E:\Test\Personnel Picture11062019\";
            //        to = to + file.Name.Replace(".jpg", "") + "1" + ".jpg";


            //        try
            //        {
            //            System.IO.File.Move(from, to); // Try to move
            //            Console.WriteLine("Moved"); // Success
            //        }
            //        catch (System.IO.FileNotFoundException e)
            //        {
            //            Console.WriteLine(e); // Write error
            //        }
            //    }

            //    str = str + ", " + file.Name;
            //}

            return str;

        }

        //public string GetNewAppID(string Application, string AppName,string FormID )
        //{
        //    MasterModel mas = new MasterModel(Session["UserID"].ToString());
        //    DataTable dt = mas.GetData("NewApp_Sp_Generic", "Application@" + Application + "~" + "AppName@" + AppName + "~" + "FormID@" + FormID);

            
        //    return "";
        //}

        public static string GetCreateTableSql(DataTable table, string TableName)
        {
            StringBuilder sql = new StringBuilder();
            StringBuilder alterSql = new StringBuilder();

            sql.AppendFormat("CREATE TABLE [{0}] (", TableName);

            for (int i = 0; i < table.Columns.Count; i++)
            {
                bool isNumeric = false;
                bool usesColumnDefault = true;

                sql.AppendFormat("\n\t[{0}]", table.Columns[i].ColumnName);

                switch (table.Columns[i].DataType.ToString().ToUpper())
                {
                    case "SYSTEM.INT16":
                        sql.Append(" smallint");
                        isNumeric = true;
                        break;
                    case "SYSTEM.INT32":
                        sql.Append(" int");
                        isNumeric = true;
                        break;
                    case "SYSTEM.INT64":
                        sql.Append(" bigint");
                        isNumeric = true;
                        break;
                    case "SYSTEM.DATETIME":
                        sql.Append(" datetime");
                        usesColumnDefault = false;
                        break;
                    case "SYSTEM.STRING":
                        sql.AppendFormat(" nvarchar({0})", table.Columns[i].MaxLength);
                        break;
                    case "SYSTEM.SINGLE":
                        sql.Append(" single");
                        isNumeric = true;
                        break;
                    case "SYSTEM.DOUBLE":
                        sql.Append(" double");
                        isNumeric = true;
                        break;
                    case "SYSTEM.DECIMAL":
                        sql.AppendFormat(" decimal(18, 6)");
                        isNumeric = true;
                        break;
                    default:
                        sql.AppendFormat(" nvarchar({0})", table.Columns[i].MaxLength);
                        break;
                }


                if (!table.Columns[i].AllowDBNull)
                {
                    sql.Append(" NOT NULL");
                }

                sql.Append(",");
            }



            sql.AppendFormat("\n);\n{0}", alterSql.ToString());



            string str = sql.ToString().Replace("{", "").Replace("}", "");
            return str;

        }
        #endregion

    }
}
