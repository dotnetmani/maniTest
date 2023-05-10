using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Net;
using System.Web.Mvc;
using System.IO;
using System.Data;
using System.Data.OleDb;
using TOMS.Models;
using System.Configuration;
using Microsoft.Reporting.WebForms;
using TOMS.Common;
using System.Collections.Specialized;
using System.Text;
using Newtonsoft.Json;
using System.Web.Mail;
using System.Net.Mail;

namespace TOMS.Controllers
{
    [AllowAnonymous]
    public class PurchaseController : BaseController
    {
        //
        // GET: /ePurchase/
        protected override void OnActionExecuting(ActionExecutingContext filterContext)
        {
            if (Session["UserID"] != null)
            {
                Users uc = new Users();
                uc.IsvalisUser(Session["UserID"].ToString(), Session.SessionID, Session["IP"].ToString());
                base.OnActionExecuting(filterContext);
            }
            else
            {
                filterContext.Result = RedirectToAction("Logout", "Authentication");
                base.OnActionExecuting(filterContext);
            }

        }
        public ActionResult Index()
        {
            return View();
        }

        public static bool IsIPAddress(string IPAddr)
        {
            System.Net.IPAddress IP;
            return System.Net.IPAddress.TryParse(IPAddr, out IP);
        }

        public string GetClientIPAddr()
        {
            string result = String.Empty;
            result = Request.ServerVariables["HTTP_X_FORWARDED_FOR"];
            if (result != null && result != String.Empty)
            {

                if (result.IndexOf(".") == -1)
                    result = null;
                else
                {
                    if (result.IndexOf(",") != -1)
                    {

                        result = result.Replace(" ", "").Replace("'", "");
                        string[] tmpIpArr = result.Split(",;".ToCharArray());
                        for (int i = 0; i < tmpIpArr.Length; i++)
                        {
                            if (IsIPAddress(tmpIpArr[i]))
                            {
                                return tmpIpArr[i];
                            }
                        }
                    }

                    else if (IsIPAddress(result))
                    {
                        return result;
                    }

                    else
                    {
                        result = null;
                    }
                }
            }
            if (result == null || result == String.Empty)
            {
                result = Request.ServerVariables["REMOTE_ADDR"];
            }
            if (result == null || result == String.Empty)
            {
                result = Request.UserHostAddress;
            }
            if (result == "::1")
            {
                result = "127.0.0.1";
            }
            return result;
        }
        #region"ePRSystem"

        public ActionResult GetUserDeptHead(string strValue)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string res = Masmodel.GetUserDeptHead(strValue);
            return BuidJsonResult(true, res);
        }


        #endregion


        #region "Query"

        public ActionResult GetQueryReport(string PID)
        {
            try
            {
                if (!String.IsNullOrEmpty(PID))
                {
                    Session["DowloadPID"] = PID;
                }
                else
                {
                    PID = Session["DowloadPID"].ToString();
                }
                MasterModel mas = new MasterModel(Session["UserID"].ToString());
                DataSet ds = mas.GetDataSet("GetNonBOMPurchaseData", "PID@" + PID);
                LocalReport LocalReport = new LocalReport();
                //ReportDataSource datasourceSummary = new ReportDataSource();
                string rPath = Path.GetDirectoryName(new System.Uri(System.Reflection.Assembly.GetExecutingAssembly().CodeBase).LocalPath) + "\\Views\\Report\\ePR.rdlc";
                using (StreamReader rdlcSR = new StreamReader(rPath))
                {

                    LocalReport.LoadReportDefinition(rdlcSR);
                    LocalReport.Refresh();
                }
                int i = 1;
                foreach (DataTable dt in ds.Tables)
                {
                    //if (i == 2)
                    //{
                    ReportDataSource datasourceSummary = new ReportDataSource();
                    datasourceSummary.Name = "Dt" + i.ToString();
                    datasourceSummary.Value = (object)dt;
                    LocalReport.DataSources.Add(datasourceSummary);
                    //  }
                    i++;
                }

                // byte[] buffer = ((Report)LocalReport).Render("PDF");

                Warning[] warnings;
                string[] streamids;
                string mimeType;
                string encoding;
                string extension;
                string filename;

                byte[] bytes = ((Report)LocalReport).Render(
                   "Pdf", null, out mimeType, out encoding,
                    out extension,
                   out streamids, out warnings);

                filename = string.Format("{0}.{1}", "PR-" + PID, "pdf");
                Response.ClearHeaders();
                Response.Clear();
                Response.AddHeader("Content-Disposition", "attachment;filename=" + filename);
                Response.ContentType = mimeType;
                Response.BinaryWrite(bytes);
                Response.Flush();
                Response.End();
                LocalReport.Dispose();
            }
            catch (Exception ex)
            {
                ErrorLog errLog = new ErrorLog();
                errLog.LogError_WithMethod(ex, "GetQueryReport_" + PID);

            }
            return BuidJsonResult(true, Response);
        }

        public ActionResult PRCancel(string PID)
        {
            bool ac = true;
            
            HRServices.PMSServicesSoapClient hr = new HRServices.PMSServicesSoapClient();
            TeamplateFacade.TeamplateFacade TW = new TeamplateFacade.TeamplateFacade();
            //TeamplateFacade.TeamplateFacadeSoapClient TW = new TeamplateFacade.TeamplateFacadeSoapClient();
            string IP = GetClientIPAddr();//hr.GetClintIP();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataSet ds = Masmodel.GetDataSet("GetNonBOMPurchaseCancelData", "PID@" + PID + "~ModifiedBy@" + Session["UserID"].ToString() + "~IP@" + IP);
            object[] TIDs = TW.GetNextTaskIDList(Convert.ToInt32(PID));
            if (TIDs != null)
            {
                if (TIDs.Length != 0)
                {
                    ac = TW.SetTaskStatus(Convert.ToInt32(PID), Convert.ToInt32(TIDs[0]), "InActive");

                }
            }
            return base.BuidJsonResult(true, "success");
        }

        public ActionResult VehicleCancelData(string PID)
        {
            bool ac = true;
            HRServices.PMSServicesSoapClient hr = new HRServices.PMSServicesSoapClient();
            TeamplateFacade.TeamplateFacade TW = new TeamplateFacade.TeamplateFacade();
            //TeamplateFacade.TeamplateFacadeSoapClient TW = new TeamplateFacade.TeamplateFacadeSoapClient();
            string IP = GetClientIPAddr();//hr.GetClintIP();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataSet ds = Masmodel.GetDataSet("GetVehicleRequestCancelData", "PID@" + PID + "~ModifiedBy@" + Session["UserID"].ToString() + "~IP@" + IP);
            object[] TIDs = TW.GetNextTaskIDList(Convert.ToInt32(PID));
            if (TIDs != null)
            {
                if (TIDs.Length != 0)
                {
                    ac = TW.SetTaskStatus(Convert.ToInt32(PID), Convert.ToInt32(TIDs[0]), "InActive");

                }
            }
            return base.BuidJsonResult(true, "success");
        }

        public ActionResult GetQueryFormData(string PID, string UserDeptName, string PRNo, string Category, string ReqType, string Status, string FromDate, string ToDate)
        {
            List<object> retObj = new List<object>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());   
            string res = Masmodel.GetQueryFormData(PID, UserDeptName, PRNo, Category, ReqType, Status, FromDate, ToDate);
            retObj.Add(res);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

         

        public ActionResult GetCopyPR(string PRNo)
        {
            List<string> retObj = new List<string>();
            //HRServices.PMSServicesSoapClient hr = new HRServices.PMSServicesSoapClient();     l̥     
            //string IP = WFC.GetClientIPAddr();//hr.GetClintIP();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            retObj = Masmodel.GetJsonDataList("SP_GetPurchaseHeader_CopiedPRNO", "PRNo@" + PRNo);
            return base.BuidJsonResult(true, retObj);
        }

        public ActionResult GetPRReport(string Filter, string Report, string UserID, string ReqType, string UserDeptName, string Status, string Category, string BusinessUnit, string FromDate, string ToDate, string PurchaseRequestNo, string PID, string GLCode, string AssetNo)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonPRReportData(Filter, Report, UserID, ReqType, UserDeptName, Status, Category, BusinessUnit, FromDate, ToDate, PurchaseRequestNo, PID, GLCode, AssetNo);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }

        [HttpGet]
        public virtual ActionResult Download(string file)
        {
            string fullPath = Path.Combine(Server.MapPath("~/MyFiles"), file);
            return File(fullPath, "application/pdf", file);
        }
        #endregion

        #region "ePONonBOM"

        public ActionResult GetCopyPO(string PONo, string SapClient, string Empid)
        {
            DataTable PODT;
            List<string> retObj = new List<string>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            retObj = Masmodel.GetJsonDataList("SP_GetPurchaseOrder_CopiedPONO", "PONo@" + PONo + "~Empid@" + Empid);
            if (retObj.Count <= 0)
            {
                DataTable SAPDT = ClearApiCache(PONo, 0, "0", "", "", "", "", "", "", SapClient);
                SAPDT.TableName = "SAPData";
                PODT = Masmodel.GetSaveListWithPara("CheckImport_Save_TempPODownload", SAPDT, "BulkPO", PONo);
                retObj = Masmodel.GetJsonDataList("SP_GetPurchaseOrder_CopiedPONO", "PONo@" + PONo + "~Empid@" + Empid);
            }
            return base.BuidJsonResult(true, retObj);
        }




        public ActionResult GetUpdatePO(string PONo, string Empid, string PID, string SapClient)
        {
            bool ac = true;
            DataTable PODT;
            List<string> retObj = new List<string>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            //TeamplateFacade.TeamplateFacadeSoapClient TW = new TeamplateFacade.TeamplateFacadeSoapClient();
            TeamplateFacade.TeamplateFacade TW = new TeamplateFacade.TeamplateFacade();
            DataTable SAPDT = ClearApiCache(PONo, 0, "0", "", "", "", "", "", "", SapClient);
            if (SAPDT != null)
            {
                SAPDT.TableName = "SAPData";
                PODT = Masmodel.GetSaveListWithPara("CheckImport_Save_TempPODownload", SAPDT, "UpdatePO", PONo);
                retObj = Masmodel.GetJsonDataList("SP_GetPurchaseOrder_CopiedPONO", "PONo@" + PONo + "~Empid@" + Empid);
                if (PID != "0")
                {
                    object[] TIDs = TW.GetNextTaskIDList(Convert.ToInt32(PID));
                    if (TIDs != null)
                    {
                        if (TIDs.Length != 0)
                        {
                            ac = TW.SetTaskStatus(Convert.ToInt32(PID), Convert.ToInt32(TIDs[0]), "InActive");

                        }
                    }
                }

            }
            else
            {
                retObj.Add("There is no update from SAP");
            }
            return base.BuidJsonResult(true, retObj);
        }

        public DataTable ClearApiCache(string POPRNO, int Item, string FormFlag, string VerdorCode, string Plant, string Group, string MaterialNO, string ApproveFlag, string Group1, string LegalEntity)
        {
            DataTable SAPBDT = new DataTable();
            try
            {

                MasterModel MasM = new MasterModel("");
                var webApiBase = (string)ConfigurationManager.AppSettings["WEBSocialAPIURL"];
                var apiPath = "api//PO//SAPPODownload";
                using (var client = new WebClient())
                {
                    var values = new NameValueCollection();
                    values["POPRNO"] = POPRNO;
                    values["LegalEntity"] = LegalEntity;
                    var response = client.UploadValues(webApiBase + apiPath, values);
                    var responseString = Encoding.Default.GetString(response);
                    responseString = responseString.Substring(0, responseString.LastIndexOf("]") + 1);
                    //DataTable dt = MasM.JsonStringToDataTable(responseString);
                    SAPBDT = (DataTable)JsonConvert.DeserializeObject(responseString, (typeof(DataTable)));

                }

                //var responseString =  response.Content.ReadAsStringAsync();

                //var webApiBase = (string)ConfigurationManager.AppSettings["WEBSocialAPIURL"];
                ////var apiPath = (string)ConfigurationManager.AppSettings["ClearCache"]; //"api/Common/ClearCache";
                //var apiPath = "api//PO//SAPPODownload";
                //var client = new System.Net.WebClient();
                //client.Headers.Add("Content-Type", "application/json");
                //string spiURL = webApiBase + apiPath + "?POPRNO=" + value1 + " & Item =" + value2 + " & FormFlag =" + value3 + " & VerdorCode =" + value4 + " & Plant =" + value5
                //    + " & Group =" + value6 + " & MaterialNO =" + value7 + " & ApproveFlag =" + value8 + " & Group =" + value9;
                //var url = new Uri(spiURL);
                //string strData = client.DownloadString(url);

            }
            catch (Exception ex)
            {

            }
            return SAPBDT;
        }

        public ActionResult GetPOReport(string Filter, string ReportTypes, string UserID, string PID, string PONumber, string VendorCode,
            string VendorName, string Status, string POType, string BUCode, string FromDate, string ToDate, string PRTrackingNo, string POFromDate, string POToDate)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonPOReportData(Filter, ReportTypes, UserID, PID, PONumber, VendorCode,
             VendorName, Status, POType, BUCode, FromDate, ToDate, PRTrackingNo, POFromDate, POToDate);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }



        #endregion
    }
}
