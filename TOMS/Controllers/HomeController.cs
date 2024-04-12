using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text;
using System.Web;
using System.Web.Mvc;
using TOMS.Models;

namespace TOMS.Controllers
{
    [AllowAnonymous]
    public class HomeController : BaseController
    {
        //
        // GET: /Home/

        protected override void OnActionExecuting(ActionExecutingContext filterContext)
        {
            if (filterContext.ActionParameters.Count > 0 && Session["UserID"] == null)
            {
                List<string> res = new List<string>();
                foreach (var parameter in filterContext.ActionParameters)
                {
                    res.Add(parameter.Key.ToLower());
                }
                if (res.Contains("url"))
                {
                    var Url = filterContext.ActionParameters["url"].ToString();

                    if (Url.Contains("UserId"))
                    {
                        SSO_Services.WorkFlowServicesSoapClient obj = new SSO_Services.WorkFlowServicesSoapClient();

                        string UserId = Url.Split('=')[1].ToString();
                        //string UserId = GetUserInfo(AuthCode);
                        string user = string.Empty;
                        user = obj.Client_PostRequest("Authentication/GetUserKey", "{UserID:'" + UserId + "',Type:'D'}", 0);
                        Session["UserID"] = user;
                        Session["UserInfo"] = user;

                        Session["UserPassword"] = user;

                        System.Web.Security.FormsAuthentication.SetAuthCookie(user, false);
                        RedirectToAction("Home", "Index", null);
                    } 
                    else if (Url.Contains("?") && !Url.Contains("iProud"))
                    {
                        // if (Session.Count <= 0)
                        // {
                        //if (Session.SessionID == "k4rppux0mcp2ijk5wkl20erk")
                        //{                  
                        string strUser = string.Empty;
                        Url = filterContext.ActionParameters["url"].ToString();
                        string[] Data = Url.Split('?')[1].ToString().Split('&');
                        Session["UserID"] = GetInfo(Data, "u");
                        Session["UserInfo"] = Session["UserID"].ToString();
                        string IP = GetClientIPAddr();
                        Session["IP"] = IP;
                        // }
                        // }
                    }
                    

                }
            }

            if (Session["UserID"] != null)
            {
                if (Session["IP"] == null)
                {
                    Session["IP"] = "127.0.0.1";
                }
                Users uc = new Users();
                uc.IsvalisUser(Session["UserID"].ToString(), Session.SessionID, Session["IP"].ToString());
                base.OnActionExecuting(filterContext);
            }
            else
            {
                //filterContext.Result = new RedirectResult("~");
               //Imp RedirectToAction("Home", "Index", null);

                filterContext.Result = RedirectToAction("Logout", "Authentication");
                base.OnActionExecuting(filterContext);
                //return;
                //RedirectToAction("Workflow", "Inbox", null);               
            }

        }
        public string GetInfo(string[] Auth, string Code)
        {
            string strFindData = string.Empty;
            byte[] data;
            foreach (string str in Auth)
            {
                if (str.Contains(Code + "="))
                {
                    strFindData = str.Split('=')[1].ToString();

                    if (Code == "PID" || Code == "TID" || Code == "ListType")
                    {
                        return strFindData;
                    }
                    else
                    {
                        strFindData = Server.UrlDecode(strFindData);
                        data = Convert.FromBase64String(strFindData);
                        return strFindData = System.Text.ASCIIEncoding.ASCII.GetString(data);
                    }

                }

            }
            return strFindData;

        }
        public ActionResult Index()
        {
            if (Session.Count <= 0)
            {
                return BuidJsonResult(true, Url.Action("Index", "Authentication"));
            }
            else
            {
                return View();
            }





        }

        public ActionResult HRPPCount()
        {
            if (Session.Count <= 0)
            {
                return BuidJsonResult(true, Url.Action("Index", "Authentication"));
            }
            else
            {
                return View("~/Views/Home/HRPPCount.cshtml");
            }

        }

        public ActionResult WFUserInfo(string Url)
        {
            List<object> retobj = new List<object>();
            //List<string> res = new List<string>();
            if (Url.Contains("?"))
            {
                string[] Data = Url.Split('?')[1].ToString().Split('&');
                byte[] data;
                string strUser = string.Empty;

                Session["PID"] = GetInfo(Data, "PID");
                Session["ListType"] = GetInfo(Data, "ListType");
                Session["UserPassword"] = GetInfo(Data, "w");
                Session["TID"] = GetInfo(Data, "TID");
                Session["WFUrl"] = Url;
            }
           

            if (Session.Count > 0)
            {
                retobj.Add(Session["PID"].ToString());
                retobj.Add(Session["UserID"].ToString());
                retobj.Add(Session["UserPassword"].ToString());
                retobj.Add(Session["TID"].ToString());
                retobj.Add(Session["WFUrl"].ToString());
                retobj.Add(Session["ListType"].ToString());
                //return base.BuildJson(true, 200, "success", Session["UserID"].ToString());
                return BuidJsonResult(true, retobj);
            }
               
            else
            {
                return BuidJsonResult(false, retobj);
            }

            string IP = GetClientIPAddr();
            Session["IP"] = IP;
        }

        public static bool IsIPAddress(string IPAddr)
        {
            System.Net.IPAddress IP;
            return System.Net.IPAddress.TryParse(IPAddr, out IP);
        }

        public string GetClientIPAddr()
        {
            string result = String.Empty;
            string Logon = System.Security.Principal.WindowsIdentity.GetCurrent().Name;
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
        public ActionResult UserInfo(string Url)
        {
            if (Url.Contains("?"))
            {
                string[] Data = Url.Split('?')[1].ToString().Split('&');

                foreach (string str in Data)
                {
                    if (str.Contains("AuthCode"))
                    {
                        string AuthCode = str.Split('=')[1].ToString();
                        string UserId = GetUserInfo(AuthCode);
                        Session["UserID"] = UserId;
                        Session["UserInfo"] = UserId;
                    }
                    else if (str.Contains("UserId"))
                    {
                        if (Url != null)
                        {
                            if (Url.Contains("?"))
                            {
                                    SSO_Services.WorkFlowServicesSoapClient obj = new SSO_Services.WorkFlowServicesSoapClient();
                                    if (str.Contains("UserId"))
                                    {
                                        string UserId = str.Split('=')[1].ToString();
                                        //string UserId = GetUserInfo(AuthCode);
                                        string user = string.Empty;
                                        user = obj.Client_PostRequest("Authentication/GetUserKey", "{UserID:'" + UserId + "',Type:'D'}", 0);
                                        Session["UserID"] = user;
                                        Session["UserInfo"] = user;
                                        System.Web.Security.FormsAuthentication.SetAuthCookie(user, false);
                                    }
                            }
                }
                    }


            }

            }
            return base.BuildJson(true, 200, "success", Session["UserID"].ToString());
        }
        public ActionResult Do(string actionVal)
        {
            if (actionVal == null)
            {
                actionVal = "";
            }

            if (actionVal.ToString().Equals("ePRApplyForm") || actionVal.ToString().Equals("iProudGrievances") || actionVal.ToString().Equals("KaizenReqform") 
                || actionVal.ToString().Equals("ExpenseIssue") || actionVal.ToString().Equals("ExpenseReturn") || actionVal.ToString().Equals("VMFReqForm")
                || actionVal.ToString().Equals("ResignationFormReqForm") || actionVal.ToString().Equals("efihpayform") || actionVal.ToString().Equals("InternalTransfer")
                || actionVal.ToString().Equals("EmpContactDetails") || actionVal.ToString().Equals("SimReqForm") || actionVal.ToString().Equals("EDCSForm")
                || actionVal.ToString().Equals("MMPriceInfo") || actionVal.ToString().Equals("WHInternalVehicle") || actionVal.ToString().Equals("ePaymentReqForm")
                || actionVal.ToString().Equals("AODForm") || actionVal.ToString().Equals("AODReport") || actionVal.ToString().Equals("ManpowerReqForm")
                || actionVal.ToString().Equals("MRFReport") || actionVal.ToString().Equals("CustomsDuty") || actionVal.ToString().Equals("ePOReqForm")
                || actionVal.ToString().Equals("ePOReport") || actionVal.ToString().Equals("KaizenReport") || actionVal.ToString().Equals("ePayRequestReport")
                || actionVal.ToString().Equals("NONBOMPRReport") || actionVal.ToString().Equals("VMFReport") || actionVal.ToString().Equals("ExpenseReport")
                || actionVal.ToString().Equals("ITFormsReport") || actionVal.ToString().Equals("P2PForm") || actionVal.ToString().Equals("P2PReport")
                || actionVal.ToString().Equals("PurchaseInfo"))
            {
                Session["DOCGUID"] = "";
                Session["FORM"] = actionVal.ToString();
            }

            if (actionVal.ToString().Equals("ePRApplyForm") || actionVal.ToString().Equals("iProudGrievances") || actionVal.ToString().Equals("KaizenReqform") 
                || actionVal.ToString().Equals("ExpenseIssue") || actionVal.ToString().Equals("ExpenseReturn") || actionVal.ToString().Equals("VMFReqForm") 
                || actionVal.ToString().Equals("Help_Document") || actionVal.ToString().Equals("NONBOMPRReport") || actionVal.ToString().Equals("MMPriceInfo")
                || actionVal.ToString().Equals("ResignationFormReqForm") || actionVal.ToString().Equals("efihpayform") || actionVal.ToString().Equals("InternalTransfer")
                || actionVal.ToString().Equals("EmpContactDetails") || actionVal.ToString().Equals("WHInternalVehicle") || actionVal.ToString().Equals("SimReqForm")
                || actionVal.ToString().Equals("EDCSForm") || actionVal.ToString().Equals("ePaymentReqForm") || actionVal.ToString().Equals("AODForm")
                || actionVal.ToString().Equals("ManpowerReqForm") || actionVal.ToString().Equals("AODReport") || actionVal.ToString().Equals("MRFReport")
                || actionVal.ToString().Equals("CustomsDuty") || actionVal.ToString().Equals("ePOReqForm") || actionVal.ToString().Equals("ePOReport") || actionVal.ToString().Equals("KaizenReport")
                || actionVal.ToString().Equals("ePayRequestReport") || actionVal.ToString().Equals("NONBOMPRReport") || actionVal.ToString().Equals("VMFReport")
                || actionVal.ToString().Equals("ExpenseReport") || actionVal.ToString().Equals("ITFormsReport") || actionVal.ToString().Equals("P2PForm") || actionVal.ToString().Equals("P2PReport"))
            {
                Session["DowloadType"] = "";
            }
            else if (actionVal.ToString().Equals("PurchaseInfo"))
            {
                Session["DowloadType"] = "PurchaseInfo";
            }

            //if()

            //string strUrl= Request.QueryString["AuthCode"];
            //if (strUrl != null)
            //{
            //    GetUserInfo_Auth(strUrl);
            //}
            //GetUserInfo();
            //GetUserInfo_Auth(GetAuthCode());
            //GetUserInfo();

                //if (Session.Count == 0)
                //{
                //    return PartialView("~/Views/Login/Sessionexpired.cshtml");
                //}
                //if (String.IsNullOrEmpty(Session["RoleMenuRights"].ToString()))
                //{
                //    return PartialView("~/Views/Login/Sessionexpired.cshtml");
                //}

                //List<string> res = (List<string>)Session["RoleMenuRights"];
                //res = res.Where(d => d.Contains(actionVal)).ToList();

                //if (res.Count > 0 || Session["UserID"].ToString() == "Admin")
                //{
                switch (actionVal)
                {
                    case "Attendance":
                        return PartialView("~/Views/Attendance/Index.cshtml");
                    case "LeaveRequest":
                        return PartialView("~/Views/Attendance/LeaveRequest.cshtml");
                    case "OTRequest":
                        return PartialView("~/Views/Attendance/OTRequest.cshtml");
                    case "ESwipeRequest":
                        return PartialView("~/Views/Attendance/ESwipeRequest.cshtml");
                    case "ShiftDetails":
                        return PartialView("~/Views/Master/ShiftDetails.cshtml");
                    case "WeekoffDetails":
                        return PartialView("~/Views/Master/WeekoffDetails.cshtml");
                    case "HolidayDetails":
                        return PartialView("~/Views/Master/HolidayDetails.cshtml");
                    case "LeaveMaster":
                        return PartialView("~/Views/Master/LeaveMaster.cshtml");
                    case "E-SwipeDetails":
                        return PartialView("~/Views/Master/E-SwipeDetails.cshtml");
                    case "OTDetails":
                        return PartialView("~/Views/Master/OTDetails.cshtml");
                    case "LockDate":
                        return PartialView("~/Views/Master/LockDate.cshtml");
                    case "ApplicationMaster":
                        return PartialView("~/Views/Master/ApplicationMaster.cshtml");
                    case "ShiftChangeMaster":
                        return PartialView("~/Views/Master/ShiftChangeMaster.cshtml");
                    case "ProductionBreak":
                        return PartialView("~/Views/Master/ProductionBreak.cshtml");
                    case "Inbox":
                        return PartialView("~/Views/Workflow/Inbox.cshtml");
                    case "Outbox":
                        return PartialView("~/Views/Workflow/Outbox.cshtml");
                    case "SingleProcess":
                        return PartialView("~/Views/Workflow/SingleProcess.cshtml");
                    case "GetUserHistoryList":
                        return PartialView("~/Views/Workflow/GetUserHistoryList.cshtml");
                    case "ePRApplyForm":
                        return PartialView("~/Views/ePurchaseRequest/ePurchaseRequestForm.cshtml");
                    case "ePRCurrencyMaster":
                        return PartialView("~/Views/ePurchaseRequest/CurrencyMaster.cshtml");
                    case "ePRQueryPRForms":
                        return PartialView("~/Views/ePurchaseRequest/PRQueryForm.cshtml");
                    case "ePaymentReqForm":
                        return PartialView("~/Views/ePaymentRequest/ePaymentRequestForm.cshtml");
                    case "ePayVendorMaster":
                        return PartialView("~/Views/ePaymentRequest/eVendorMaster.cshtml");
                    case "NONBOMPRReport":
                        return PartialView("~/Views/Report/NONBOMPRReport.cshtml");
                    case "KaizenProcessOwner":
                        return PartialView("~/Views/Master/KaizenProcessOwner.cshtml");
                    case "KaizenHead":
                        return PartialView("~/Views/Master/KaizenHead.cshtml");
                    case "KaizenCoOrdinator":
                        return PartialView("~/Views/Master/KaizenCoOrdinator.cshtml");
                    case "KaizenReqform":
                        return PartialView("~/Views/Quality/KaizenReq.cshtml");
                    case "KaizenQuery":
                        return PartialView("~/Views/Quality/KaizenQuery.cshtml");
                    case "KaizenReport":
                        return PartialView("~/Views/Report/KaizenReport.cshtml");
                    case "VehicleReport":
                        return PartialView("~/Views/Report/VehicleReport.cshtml");
                    case "VehicleReqForm":
                        return PartialView("~/Views/GS/VehicleReqForm.cshtml");
                    case "VehicleAllocation":
                        return PartialView("~/Views/GS/VehicleAllocation.cshtml");
                //Arun
                case "STRMemoDetails":
                    return PartialView("~/Views/Master/MemoDetails.cshtml");
                case "STRMemoTransfer":
                    return PartialView("~/Views/Master/NewMemoTransfer.cshtml");
                case "VehicleQueryForm":
                        return PartialView("~/Views/GS/VehicleQueryForm.cshtml");
                    case "FoodQueryForm":
                        return PartialView("~/Views/GS/FoodQueryForm.cshtml");
                    case "FoodReport":
                        return PartialView("~/Views/Report/FoodReport.cshtml");
                    case "CanteenFoodRequest":
                        return PartialView("~/Views/GS/CanteenFoodRequest.cshtml");
                    case "Help_DocumentMaster":
                        return PartialView("~/Views/Master/HelpDocumentUpload.cshtml");
                    case "Help_Document":
                        return PartialView("~/Views/Master/HelpDoc.cshtml");
                    case "PID_Status":
                        return PartialView("~/Views/Admin/PIDStatus.cshtml");
                    case "PID_Cancellation":
                        return PartialView("~/Views/Attendance/PIDCancellation.cshtml");
                    case "VMFReqForm":
                        return PartialView("~/Views/Accounts/VMFReqForm.cshtml");
                    case "VMFReport":
                        return PartialView("~/Views/Report/VMFReport.cshtml");
                    case "VMFQueryForm":
                        return PartialView("~/Views/Accounts/VMFQueryForm.cshtml");
                    case "MaterialExpenseMaster":
                        return PartialView("~/Views/Master/MaterialExpenseMaster.cshtml");
                    case "GLMaster":
                        return PartialView("~/Views/Master/GLMaster.cshtml");
                    case "ExpenseIssue":
                        return PartialView("~/Views/Production/ExpenseIssueReq.cshtml");
                    case "ExpenseReturn":
                        return PartialView("~/Views/Production/ExpenseReturnReq.cshtml");
                    case "ExpenseQuery":
                        return PartialView("~/Views/Production/ExpenseQuery.cshtml");
                    case "ExpenseReport":
                        return PartialView("~/Views/Report/ExpenseReport.cshtml");
                    case "HouseKeepingReport":
                        return PartialView("~/Views/Report/HouseKeepingReport.cshtml");
                    case "PurchaseInfoReport":
                    return PartialView("~/Views/Report/PurchaseInfoReport.cshtml");
                    case "SuperNotesReq":
                        return PartialView("~/Views/IT/SuperNotesReq.cshtml");
                    case "InternetAccessReq":
                        return PartialView("~/Views/IT/InternetAccessReq.cshtml");
                    case "GroupMailReq":
                        return PartialView("~/Views/IT/GroupMailReq.cshtml");
                    case "SimReqForm":
                        return PartialView("~/Views/IT/SimReqForm.cshtml");
                    case "SIMMasterUpload":
                        return PartialView("~/Views/IT/SIMMasterUpload.cshtml");
                    case "ITSERVICEQUERY":
                        return PartialView("~/Views/IT/ITSERVICEQUERY.cshtml");
                    case "ADReqForm":
                        return PartialView("~/Views/IT/ADAccountReq.cshtml");
                    case "ResignationFormReqForm":
                        return PartialView("~/Views/HR/ResignationForm.cshtml");
                    case "ExitInterviewFormReqForm":
                        return PartialView("~/Views/HR/ExitInterviewForm.cshtml");
                    case "ResignationHandOverReqForm":
                        return PartialView("~/Views/HR/ResignationHandOverForm.cshtml");
                    case "ResignationQueryForm":
                        return PartialView("~/Views/HR/CheckStatus.cshtml");
                    case "commonapp":
                        return PartialView("~/Views/Workflow/CommonForm.cshtml");
                    case "iProudGrievances":
                        return PartialView("~/Views/iProudGrievances/iproudRequestForm.cshtml");
                    case "efihpayform":
                        return PartialView("~/Views/Accounts/TNSPayment.cshtml");
                    case "efihpayqueryform":
                        return PartialView("~/Views/Accounts/TNSPaymentQuery.cshtml");
                    case "efihpayreportform":
                        return PartialView("~/Views/Report/TNSReport.cshtml");
                    case "InternalTransfer":
                        return PartialView("~/Views/HR/InternalTransfer.cshtml");
                    case "EmpContactDetails":
                        return PartialView("~/Views/HR/EmpProfilelimit.cshtml");
                    case "MMPriceInfo":
                        return PartialView("~/Views/SCM/MMPriceInfo.cshtml");
                    case "MMPriceReport":
                        return PartialView("~/Views/Report/MMPriceReport.cshtml");
                    case "MMPriceQuery":
                        return PartialView("~/Views/SCM/MMPriceInfoQuery.cshtml");
                    case "WHInternalVehicle":
                        return PartialView("~/Views/WH/WHInternalVehicle.cshtml");
                    case "InternalSalesForm":
                        return PartialView("~/Views/PM/InternalSales.cshtml");
                    case "InternalSalesReport":
                        return PartialView("~/Views/Report/InternalSalesReport.cshtml");
                    case "ePayRequestReport":
                        return PartialView("~/Views/Report/PaymentRequestReport.cshtml");
                    case "ePayQueryForm":
                        return PartialView("~/Views/ePaymentRequest/PayQueryForm.cshtml");
                    case "RTVMaster":
                        return PartialView("~/Views/SCM/RTVMaster.cshtml");
                    case "EDCSForm":
                        return PartialView("~/Views/Quality/EDCSReq.cshtml");
                    case "EDCSQuery":
                        return PartialView("~/Views/Quality/EDCSQuery.cshtml");
                    case "RTVReport":
                        return PartialView("~/Views/Report/RTVReport.cshtml");
                    case "AODForm":
                        return PartialView("~/Views/Quality/AODForm.cshtml");
                    case "AODQuery":
                        return PartialView("~/Views/Quality/AODQuery.cshtml");
                    case "AODReport":
                        return PartialView("~/Views/Report/AODReport.cshtml");
                    case "AODApprovalMaster":
                        return PartialView("~/Views/Quality/AODApprovalMaster.cshtml");
                    case "ManpowerReqForm":
                        return PartialView("~/Views/HR/ManpowerReqForm.cshtml");
                    case "MRFReport":
                        return PartialView("~/Views/HR/MRFReport.cshtml");
                    case "InterSalesMaster":
                        return PartialView("~/Views/PM/InternalSalesMaster.cshtml");
                    case "InterSalesPlan":
                        return PartialView("~/Views/PM/InternalSalesPlan.cshtml");
                    case "InterSalesDN":
                        return PartialView("~/Views/PM/InternalSalesDN.cshtml");
                    case "CustomsDuty":
                        return PartialView("~/Views/SCM/CustomsDuty.cshtml");
                    case "GenericDemo":
                        return PartialView("~/Views/Workflow/GenericDemo.cshtml");
                    case "ePOrderQueryForm":
                        return PartialView("~/Views/ePurchaseOrder/POrderQueryForm.cshtml");
                    case "ePOReqForm":
                        return PartialView("~/Views/ePurchaseOrder/ePurchaseOrderForm.cshtml");
                    case "ePOReport":
                        return PartialView("~/Views/Report/NONBOMPOReport.cshtml");
                    case "VendorMapping":
                        return PartialView("~/Views/ePurchaseOrder/VendorMapping.cshtml");
                    case "SupplierPO":
                        return PartialView("~/Views/ePurchaseOrder/SupplierPO.cshtml");
                    case "ITFormsReport":
                        return PartialView("~/Views/IT/ITSERVICEReport.cshtml");
                    case "STRLocationMaster":
                        return PartialView("~/Views/SCM/P2PMaster.cshtml");
                    case "P2PForm":
                        return PartialView("~/Views/SCM/P2PForm.cshtml");
                    case "P2PQuery":
                        return PartialView("~/Views/SCM/P2PQuery.cshtml");
                    case "P2PReport":
                        return PartialView("~/Views/SCM/P2PReport.cshtml");
                    case "Epayment_Approver_Add":
                        return PartialView("~/Views/Workflow/EPay_Approver_Master.cshtml"); 
                    case "HouseKeeping":
                        return PartialView("~/Views/HouseKeeping/House_Keeping.cshtml");
                    case "PurchaseInfo":
                    return PartialView("~/Views/PurchaseInfo/PurchaseInfo.cshtml");


                default:
                        if (actionVal.Contains("Report_"))
                            return PartialView("~/Views/Report/Report.cshtml");
                        else if (actionVal.Contains("R_"))
                            return PartialView("~/Views/Role/" + actionVal.Replace("R_", "") + ".cshtml");
                        else if (actionVal.Contains("WFI_"))
                            return PartialView("~/Views/Workflow/WorkFlowIndex.cshtml");
                        else
                            return PartialView("~/Views/Attendance/" + actionVal + ".cshtml");

                }
            //}
            //else
            //{
            //    return PartialView("~/Views/Login/Sessionexpired.cshtml");
            //}
        }

        public ActionResult Opex()
        {

            return PartialView("~/Views/Workflow/OpexPage.cshtml");
        }

        public List<Menu> GetRoleRights()
        {
            List<Menu> res = new List<Menu>();
            try
            {
                if (!String.IsNullOrEmpty(Session["UserID"].ToString()))
                {
                    MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
                    DataTable dt = Masmodel.GetData("SP_Check_Role", "UserID@" + Session["UserID"].ToString() + "~" + "type@Menu");
                    foreach (DataRow dr in dt.Rows)
                    {
                        Menu M = new Menu();
                        M.MenuName = dr["GName"].ToString();
                        M.MenuValue = dr["GValue"].ToString();
                        res.Add(M);
                    }

                    //  MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
                    ////  TOS_Services.RoleRights RoleRights = Masmodel.GetRoleRights(1);
                    //  List<TOS_Services.RoleRights> RoleRightsList = Masmodel.GetRoleRightsList(1);//Get Data of all Because one property as list 
                    //  List<TOS_Services.RoleDetails> RoleDetailsList = Masmodel.GetRoleDetailsList(1);//Get Data of all Because one property as list 
                    //  List<TOS_Services.GeneralData> GeneralDataList = Masmodel.GetGeneralDataList(0);
                    //  GeneralDataList = GeneralDataList.Where(g => g.strGtype == "Menu").ToList();
                    //  List<TOS_Services.RoleDetails> resulRoleDetailsList = new List<TOS_Services.RoleDetails>();

                    //  if (Session["UserID"].ToString() != "Admin")
                    //      RoleRightsList = RoleRightsList.Where(d => d.strEmpID.ToLower() == Session["UserID"].ToString().ToLower()).ToList();

                    //  RoleRightsList.ForEach(d =>
                    //  {
                    //      resulRoleDetailsList = RoleDetailsList.Where(r => r.RoleID == d.RoleID).ToList();
                    //      resulRoleDetailsList.ForEach(m =>
                    //      {
                    //          if (GeneralDataList.Where(n => n.ID == m.EligibleID).Count() > 0)
                    //          {
                    //              res.Add(GeneralDataList.Where(n => n.ID == m.EligibleID).FirstOrDefault().strGValue);
                    //          }
                    //      });
                    //  });
                }
            }
            catch (Exception ex)
            {

            }
            return res;

        }
        public ActionResult CheckRole()
        {
            List<object> retobj = new List<object>();
            List<Menu> res = new List<Menu>();
            try
            {
                if (Session.Count == 0)
                {
                    return PartialView("~/Views/Login/Sessionexpired.cshtml");
                }

                if (!String.IsNullOrEmpty(Session["UserID"].ToString()) && Session["UserPassword"].ToString() != "password")
                {
                    res = GetRoleRights();
                    Session["RoleMenuRights"] = res;
                    retobj.Add(res);
                    retobj.Add(Session["UserID"].ToString());
                    string DocPath = ConfigurationManager.AppSettings["DocumentUpload"].ToString();
                    string ProfilePath = DocPath + "\\" + Session["UserID"].ToString() + "\\" + Session["UserID"].ToString() + "_profile.jpg";
                    if (System.IO.File.Exists(ProfilePath))
                    {
                        //ProfilePath = ProfilePath;
                    }
                    else
                    {
                        ProfilePath = DocPath + "\\" + "noprofile.jpg";
                    }
                    var byteArray = System.IO.File.ReadAllBytes(ProfilePath);
                    var base64 = Convert.ToBase64String(byteArray);
                    retobj.Add(String.Format("data:image/gif;base64,{0}", base64));
                    MasterModel mas = new MasterModel(Session["UserID"].ToString());                   
                    DataTable dt = mas.GetDynamicData("SP_Bulletin_Select", "UserID@" + Session["UserID"].ToString(), "tf");
                    MasterController mc = new MasterController();
                    string strJson = string.Empty;
                    if (dt.Rows.Count > 0)
                    {
                        strJson = mc.Convert_DT_Json(dt);
                    }
                    else 
                    {
                        strJson = "";
                    }
                    retobj.Add(strJson);
                    retobj.Add(Session["UserRole"].ToString()); 
                    
                    return BuidJsonResult(true, retobj);
                }
                else
                {
                    return BuidJsonResult(false, "");
                }

            }

            catch (Exception ex)
            {
                return BuidJsonResult(false, "");
            }

        }

        public string GetUserInfo(string Auth)
        {
            string URL = "http://iproud-t.fihmb.com/openapi/v1/Auth/GetUserInfo";

            string json = "{\"APPID\":\"52412489336884\",\"AppSecret\":\"59f91a44fe82457cce57029d78c2136055f7d639\",\"AuthCode\":\"" + Auth + "\"}";

            Encoding encoding = Encoding.UTF8;

            HttpWebRequest request = (HttpWebRequest)WebRequest.Create(URL);

            request.Method = "POST";

            request.Accept = "text/html, application/xhtml+xml, */*";

            request.ContentType = "application/json";

            request.ServicePoint.Expect100Continue = false;

            WebProxy proxy = new WebProxy();

            proxy.UseDefaultCredentials = true;

            request.Proxy = proxy;

            byte[] buffer = encoding.GetBytes(json);

            request.ContentLength = buffer.Length;

            Stream dataStream = request.GetRequestStream();

            dataStream.Write(buffer, 0, buffer.Length);

            dataStream.Close();

            //System.Net.ServicePointManager.Expect100Continue = false;

            HttpWebResponse response = (HttpWebResponse)request.GetResponse();

            using (StreamReader reader = new StreamReader(response.GetResponseStream(), Encoding.UTF8))
            {

                string result = reader.ReadToEnd();

                Newtonsoft.Json.Linq.JObject jo = (Newtonsoft.Json.Linq.JObject)Newtonsoft.Json.JsonConvert.DeserializeObject(result);
                return jo["result"]["employeeNo"].ToString();
            }

        }
        public string GetAuthCode()
        {
            string URL = "http://iproud-t.fihmb.com/openapi/v1/Auth/GetAccessToken";

            string json = "{\"APPID\":\"52412489336884\",\"AppSecret\":\"59f91a44fe82457cce57029d78c2136055f7d639\"}";

            Encoding encoding = Encoding.UTF8;

            HttpWebRequest request = (HttpWebRequest)WebRequest.Create(URL);

            request.Method = "POST";

            request.Accept = "text/html, application/xhtml+xml, */*";

            request.ContentType = "application/json";

            request.ServicePoint.Expect100Continue = false;

            WebProxy proxy = new WebProxy();

            proxy.UseDefaultCredentials = true;

            request.Proxy = proxy;

            byte[] buffer = encoding.GetBytes(json);

            request.ContentLength = buffer.Length;

            Stream dataStream = request.GetRequestStream();

            dataStream.Write(buffer, 0, buffer.Length);

            dataStream.Close();

            //System.Net.ServicePointManager.Expect100Continue = false;

            HttpWebResponse response = (HttpWebResponse)request.GetResponse();

            using (StreamReader reader = new StreamReader(response.GetResponseStream(), Encoding.UTF8))
            {

                string result = reader.ReadToEnd();
                Newtonsoft.Json.Linq.JObject jo = (Newtonsoft.Json.Linq.JObject)Newtonsoft.Json.JsonConvert.DeserializeObject(result);
                return jo["result"]["accessToken"].ToString();
            }

        }

        public ActionResult GetTokenForSMS()
        {
            IProudmsg.IProudmsg IPmsg = new IProudmsg.IProudmsg();
            string accessToken = IPmsg.IProud_Token();
            return BuidJsonResult(true, accessToken); 
        }

        public ActionResult GetUserSession(string empid)
        {
            Users uc = new Users();
            double getMilliSecond = uc.getMilliSec();
            var ucTemp = Users.objUserSession.Where(d => (((getMilliSecond) - d.Value.timeInMillis) / (60000)) > 15).ToList();
            
           
            string msg = string.Empty;
            if (empid.ToUpper() == Session["UserID"].ToString().ToUpper())
            {
                msg = "Access Denied and TimeElapse Count : " + ucTemp.Count.ToString();
                
            }
            else if (empid.ToUpper().Contains('_'))
            {                
                UserSession usrdata = new UserSession();
                usrdata = uc.SessionUser_GetInfo(empid.TrimEnd('_'));  // ContainsKey(empid.TrimEnd('_'));
                msg = usrdata.IPaddress + "-->" + usrdata.sameIPcount.ToString() + "-->" + usrdata.timeInMillis.ToString();
            }
            else if (uc.UserData().ContainsKey(empid))
            {
                msg = "User Removed";
                uc.SessionUser_Remove(empid.ToUpper());
            }
            else
            {
                msg = "User doesn't exist";
            }
            var userList = uc.UserData().ToList();
            
            List<object> retobj = new List<object>();
            retobj.Add(msg);
            retobj.Add("Total User Count :" + userList.Count.ToString());
            return base.BuildJsonLarge(true, 200, "success", retobj);
            


            //var userList = uc.UserData();
            //for (int i = 0; i < userList.Values.Max(item => item.Count()); i++)
            //{
            //    DataRow dataRow = dataTable.NewRow();

            //    foreach (var key in dict.Keys)
            //    {
            //        if (dict[key].Count > i)
            //            dataRow[key] = dict[key][i];
            //    }
            //    dataTable.Rows.Add(dataRow);
            //}
            //return base.BuildJsonLarge(true, 200, "success", userList);
        }


        public string GetUserInfo_Auth(string Auth)
        {
            string URL = "http://iproud-t.fihmb.com/openapi/v1/Auth/GetUserInfoByAccessToken";

            string json = "{\"AuthCode\":\"54368035705856\"}";

            Encoding encoding = Encoding.UTF8;

            HttpWebRequest request = (HttpWebRequest)WebRequest.Create(URL);

            request.Method = "POST";

            request.Accept = "text/html, application/xhtml+xml, */*";

            request.ContentType = "application/json";

            request.ServicePoint.Expect100Continue = false;

            WebProxy proxy = new WebProxy();

            proxy.UseDefaultCredentials = true;

            request.Proxy = proxy;

            byte[] buffer = encoding.GetBytes(json);

            request.ContentLength = buffer.Length;

            Stream dataStream = request.GetRequestStream();

            dataStream.Write(buffer, 0, buffer.Length);

            dataStream.Close();

            //System.Net.ServicePointManager.Expect100Continue = false;

            HttpWebResponse response = (HttpWebResponse)request.GetResponse();

            using (StreamReader reader = new StreamReader(response.GetResponseStream(), Encoding.UTF8))
            {

                string result = reader.ReadToEnd();

                Newtonsoft.Json.Linq.JObject jo = (Newtonsoft.Json.Linq.JObject)Newtonsoft.Json.JsonConvert.DeserializeObject(result);
                Session["UserID"] = jo["result"]["employeeNo"].ToString();
                Session["UserInfo"] = jo["result"]["employeeNo"].ToString();
                return jo["result"]["employeeNo"].ToString();
            }

        }
    }
    public class Menu
    {
        public string MenuName { get; set; }
        public string MenuValue { get; set; }
    }
}
