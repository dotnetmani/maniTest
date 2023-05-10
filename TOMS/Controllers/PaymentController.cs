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

namespace TOMS.Controllers
{
     [AllowAnonymous]
    public class PaymentController : BaseController
    {
        //
        // GET: /ePayment/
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

        #region"ePaymentSystem"
        public ActionResult PayVendorRemoveData(string PID)
        {
            bool ac = true;
            HRServices.PMSServicesSoapClient hr = new HRServices.PMSServicesSoapClient();
            //TeamplateFacade.TeamplateFacade.TeamplateFacadeSoapClient TW = new TeamplateFacade.TeamplateFacade.TeamplateFacadeSoapClient();
            TeamplateFacade.TeamplateFacade TW = new TeamplateFacade.TeamplateFacade();
            string IP = GetClientIPAddr();//hr.GetClintIP();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataSet ds = Masmodel.GetDataSet("PayVendorRemoveData", "PID@" + PID + "~ModifiedBy@" + Session["UserID"].ToString() + "~IP@" + IP);

            return base.BuidJsonResult(true, "success");
        }
        public ActionResult GetPayVendorView(string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            DataTable dt = Masmodel.GetMasJsonData("GetPayVendorView", Session["UserID"].ToString());
            MasterController mc = new MasterController();
            string strJson = mc.Convert_DT_Json(dt);
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult GetPayQueryReport(string PID)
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
                DataSet ds = mas.GetDataSet("GetPayReqQueryData_New", "PID@" + PID);
                LocalReport LocalReport = new LocalReport();
                //ReportDataSource datasourceSummary = new ReportDataSource();
                string rPath = Path.GetDirectoryName(new System.Uri(System.Reflection.Assembly.GetExecutingAssembly().CodeBase).LocalPath) + "\\Views\\Report\\Payment.rdlc";
                using (StreamReader rdlcSR = new StreamReader(rPath))
                {

                    LocalReport.LoadReportDefinition(rdlcSR);
                    LocalReport.Refresh();
                }
                int i = 2;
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

                filename = string.Format("{0}.{1}", "PaymentRequest-" + PID, "pdf");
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

            }
            return BuidJsonResult(true, Response);
        }

        public ActionResult GetPRVendorDetails(string strValue)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string res = Masmodel.GetPRVendorDetails(strValue);
            return BuidJsonResult(true, res);
        }

       
        public ActionResult PayRCancel(string PID)
        {
            HRServices.PMSServicesSoapClient hr = new HRServices.PMSServicesSoapClient();
            string IP = GetClientIPAddr(); //hr.GetClintIP();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataSet ds = Masmodel.GetDataSet("GetePaymentRequestCancelData", "PID@" + PID + "~ModifiedBy@" + Session["UserID"].ToString() + "~IP@" + IP);
            return base.BuidJsonResult(true, "success");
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

        private bool IsIPAddress(string p)
        {
            throw new NotImplementedException();
        }

        public ActionResult GetPayQueryFormData(string PID, string UserDeptName, string PRNo, string DocType, string ReqType, string Vendor, string Status, string FromDate, string ToDate, string ModifiedBy)
        {

            List<object> retObj = new List<object>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string res = Masmodel.GetPayQueryFormData(PID, UserDeptName, PRNo, DocType, ReqType, Vendor, Status, FromDate, ToDate, ModifiedBy);
            retObj.Add(res);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult GetPayRReport(string Filter, string Report, string UserID, string ReqType, string UserDeptName, string Status, string DocumentType, string BusinessUnit, string FromDate, string ToDate, string PaymentRequestNo, string PID, string VendorDetails)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonPayRayReportData(Filter, Report, UserID, ReqType, UserDeptName, Status, DocumentType, BusinessUnit, FromDate, ToDate, PaymentRequestNo, PID, VendorDetails);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }



        #endregion

    }
}
