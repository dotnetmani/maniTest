using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.Web.Script.Serialization;
using System.Text;
using TOMS.Models;
using TOMS.Common;
//using TOMS.Exceptions;
using System.Net;
using System.Data;
using System.Configuration;
using System.IO;



namespace TOMS.Controllers
{
    [AllowAnonymous]
    public class WorkflowController : BaseController
    {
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

        public ActionResult Inbox(string userId, string appId, string FromDate, string ToDate, string FilterColumn)
        {
            //// Inbox population....
            //Inbox inbox = new Inbox();
            //try
            //{   // Validate request parameters.....
            //    if (String.IsNullOrEmpty(userId) || String.IsNullOrEmpty(appId))
            //    {
            //        return new HttpStatusCodeResult(HttpStatusCode.BadRequest, "Required parameters UserId and AppId are missing.");
            //    }
            //    // Fetch Inbox from User Id and App Id.....
            //    ViewBag.Title = "Inbox Page";
            //    //inbox.UserId = userId;
            //    inbox.UserId = Session["UserID"].ToString();
            //    inbox.InboxEntryList = WorkflowService.FetchInboxByUid(Session["UserID"].ToString(), appId, Constants.REQUEST_STATUS_FLAGS.ACTIVE, "SINGLE", FromDate, ToDate, FilterColumn);

            //}
            //catch (Exception exception)
            //{
            //    inbox.ResponseStatus = new ResponseStatus();
            //    inbox.ResponseStatus.SuccessFlag = false;
            //    inbox.ResponseStatus.MessageData = "Unable to process request, " + exception.Message;
            //}
            //List<string> pidList = new List<string>();

            //foreach (var item in inbox.InboxEntryList)
            //{
            //    pidList.Add(item.PID);
            //}

            //if (pidList.Count > 0)
            //{
            //    var Jsondata = GetJsonPIDList(pidList, "GetAppPIDMap", "Inbox", Convert.ToInt32(appId));
            //    return base.BuildJsonLarge(true, 200, "success", Jsondata);
            //}
            //else
            //{
            //    return base.BuildJsonLarge(false, 200, "success", "");
            //}
            // Depends only China DB
            MasterModel mas = new MasterModel(Session["UserID"].ToString());
            //DataTable dt1 = mas.GetData("proc_DORMPMSCLService", "Empid@" +"");
            DataTable dt = mas.GetData("GetAppPIDMap_N_deputy", "UserID@" + Session["UserID"].ToString() + "~" + "AppID@" + Convert.ToInt32(appId) + "~" + "Type@" + "Inbox~FromDate@" + FromDate + "~ToDate@" + ToDate);
            MasterController mc = new MasterController();
            var Jsondata = mc.Convert_DT_Json(dt);
            //var Jsondata = GetJsonPIDList(userId, "GetAppPIDMap_N_deputy", "Inbox", Convert.ToInt32(appId));
            return base.BuildJsonLarge(true, 200, "success", Jsondata);
        }


        public ActionResult BInbox(string userId, string appId, string FromDate, string ToDate, string FilterColumn)
        {
            //// Inbox population....
            //Inbox inbox = new Inbox();
            //try
            //{   // Validate request parameters.....
            //    if (String.IsNullOrEmpty(userId) || String.IsNullOrEmpty(appId))
            //    {
            //        return new HttpStatusCodeResult(HttpStatusCode.BadRequest, "Required parameters UserId and AppId are missing.");
            //    }
            //    // Fetch Inbox from User Id and App Id.....
            //    ViewBag.Title = "Inbox Page";
            //    //inbox.UserId = userId;
            //    inbox.UserId = Session["UserID"].ToString();
            //    inbox.InboxEntryList = WorkflowService.FetchInboxByUid(Session["UserID"].ToString(), appId, Constants.REQUEST_STATUS_FLAGS.ACTIVE, "BULK", FromDate, ToDate, FilterColumn);
            //}
            //catch (Exception exception)
            //{
            //    inbox.ResponseStatus = new ResponseStatus();
            //    inbox.ResponseStatus.SuccessFlag = false;
            //    inbox.ResponseStatus.MessageData = "Unable to process request, " + exception.Message;
            //}
            //List<string> pidList = new List<string>();

            //foreach (var item in inbox.InboxEntryList)
            //{
            //    pidList.Add(item.PID);
            //}

            //if (pidList.Count > 0)
            //{
            //    var Jsondata = GetJsonPIDList(pidList, "GetAppPIDMap", "BInbox", Convert.ToInt32(appId));
            //    return base.BuildJsonLarge(true, 200, "success", Jsondata);
            //}
            //else
            //{
            //    return base.BuildJsonLarge(false, 200, "success", "");            
            //} 

            // Depends only China DB
            MasterModel mas = new MasterModel(Session["UserID"].ToString());
            DataTable dt = mas.GetData("GetAppPIDMap_N_deputy", "UserID@" + Session["UserID"].ToString() + "~" + "AppID@" + Convert.ToInt32(appId) + "~" + "Type@" + "BInbox~FromDate@" + FromDate + "~ToDate@" + ToDate);
            MasterController mc = new MasterController();
            var Jsondata = mc.Convert_DT_Json(dt);
            //var Jsondata = GetJsonPIDList(userId, "GetAppPIDMap_N_deputy", "Inbox", Convert.ToInt32(appId));
            return base.BuildJsonLarge(true, 200, "success", Jsondata);
        }



        public ActionResult Outbox(string userId, string appId, string FromDate, string ToDate, string FilterColumn)
        {
            //// Outbox population....
            //Inbox inbox = new Inbox();
            //try
            //{   // Validate request parameters.....
            //    if (String.IsNullOrEmpty(userId) || String.IsNullOrEmpty(appId))
            //    {
            //        return new HttpStatusCodeResult(HttpStatusCode.BadRequest, "Required parameters UserId and AppId are missing.");
            //    }
            //    // Fetch Outbox from User Id and App Id.....
            //    ViewBag.Title = "Outbox Page";
            //    inbox.UserId = Session["UserID"].ToString();
            //    inbox.InboxEntryList = WorkflowService.FetchInboxByUid(Session["UserID"].ToString(), appId, Constants.REQUEST_STATUS_FLAGS.COMPLETED, "OUTBOX", FromDate, ToDate, FilterColumn);
            //}
            //catch (Exception exception)
            //{
            //    inbox.ResponseStatus = new ResponseStatus();
            //    inbox.ResponseStatus.SuccessFlag = false;
            //    inbox.ResponseStatus.MessageData = "Unable to process request, " + exception.Message;
            //}
            //List<string> pidList = new List<string>();

            //foreach (var item in inbox.InboxEntryList)
            //{
            //    pidList.Add(item.PID);
            //}

            //if (pidList.Count > 0)
            //{
            //    var Jsondata = GetJsonPIDList(pidList, "GetAppPIDMap", "Outbox", Convert.ToInt32(appId));
            //     return base.BuildJsonLarge(true, 200, "success", Jsondata);
            //}
            //else
            //{
            //    return base.BuildJsonLarge(false, 200, "success", "");            
            //} 
            // Depends only China DB
            MasterModel mas = new MasterModel(Session["UserID"].ToString());
            DataTable dt = mas.GetData("GetAppPIDMap_N_deputy", "UserID@" + Session["UserID"].ToString() + "~" + "AppID@" + Convert.ToInt32(appId) + "~" + "Type@" + "Outbox~FromDate@" + FromDate + "~ToDate@" + ToDate);
            MasterController mc = new MasterController();
            var Jsondata = mc.Convert_DT_Json(dt);
            //var Jsondata = GetJsonPIDList(userId, "GetAppPIDMap_N_deputy", "Inbox", Convert.ToInt32(appId));
            return base.BuildJsonLarge(true, 200, "success", Jsondata);

        }



        public ActionResult GetUserHistoryList(string pid, string approveFlag, string FromDate, string ToDate, string AppID)
        {
            List<object> retObj = new List<object>();
            string userId = Session["UserID"].ToString();
            List<Dictionary<string, object>> rows = new List<Dictionary<string, object>>();
            try
            {

                WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                // return serializer.Serialize(rows);
                retObj.Add(tf.GetUserWorkflowHistoryList(Convert.ToInt32(pid), AppID));
                retObj.Add(tf.GetWFRequestDetails(Convert.ToInt32(pid), AppID));
                List<string> Data = tf.GetWorkflowData(Convert.ToInt32(pid), AppID).ToList();
                Data.ForEach(d =>
                {
                    retObj.Add(d);
                });

                if (AppID == "9385" || AppID == "9387" || AppID == "9388" || AppID == "9413")
                {
                    Session["DowloadType"] = "PurchaseInfo";
                }
            }

           

            catch (Exception exception)
            {

            }
            return base.BuildJsonLarge(true, 200, "success", retObj);

        }

        public ActionResult GetFlowChart(string pid, string AppID)
        {
            List<object> retObj = new List<object>();
            string userId = Session["UserID"].ToString();
            List<Dictionary<string, object>> rows = new List<Dictionary<string, object>>();
            try
            {

                WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                retObj.Add(tf.GetFlowChart(Convert.ToInt32(pid), AppID));

            }
            catch (Exception exception)
            {

            }
            return base.BuildJsonLarge(true, 200, "success", retObj);

        }



        public ActionResult BulkAppInbox(string userId, string appId)
        {
            // Validate request parameters.....
            if (String.IsNullOrEmpty(userId) || String.IsNullOrEmpty(appId))
            {
                return new HttpStatusCodeResult(HttpStatusCode.BadRequest, "Required parameters UserId or AppId.");
            }
            Approval approval = new Approval();
            approval.AppSpecific = true;
            approval.UserId = userId;
            approval.SelectedApplication = appId;
            return View("BulkInbox", approval);
        }

        public JsonResult Approve(string Approve, string Comments, List<string> Ids, string userId, int AppId, string ReplyID, string HistorySPName) //List<Asset> ePrData
        {
            try
            {
                WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                HRServices.PMSServicesSoapClient hr = new HRServices.PMSServicesSoapClient();
                TeamplateFacade.TeamplateFacade team = new TeamplateFacade.TeamplateFacade();
                //TeamplateFacade.TeamplateFacadeSoapClient team = new TeamplateFacade.TeamplateFacadeSoapClient();


                DataTable Result = new DataTable();
                DataTable PIDList = new DataTable();
                PIDList.TableName = "PID";
                PIDList = ConvertListToDataTable(Ids);

                string IP = GetClientIPAddr(); // hr.GetClintIP();
                string UserID = Session["UserID"].ToString();
                string UserPassword = Session["UserPassword"].ToString();

                string strResult = tf.ChangeRequestForm(UserID, UserPassword, AppId, Comments, IP, PIDList, 0, Approve, ReplyID, "ApprovalHistory_Save_ShiftChangeMaster");

                if (userId.Length > 5)
                {
                    MasterModel mas = new MasterModel(Session["UserID"].ToString());
                    string[] strVal = userId.Split('^');
                    DataTable dtSave = new DataTable();
                    dtSave.Columns.Add("GLCODE");
                    dtSave.Columns.Add("ROWID");
                    dtSave.TableName = "Data";
                    foreach (string str in strVal)
                    {
                        if (str != "")
                        {
                            string[] Val = str.Split('~');
                            if (Val.Length == 2)
                            {
                                dtSave.Rows.Add(Val[1], Val[0]);
                            }
                        }
                    }
                    DataTable dt = mas.GetSaveList("SavePurchaseGLCode", dtSave);
                }

                //Ids.ForEach(P=>{
                //    //Check PID Complete
                //    if (team.ProcessIsComplete(Convert.ToInt32(P)))
                //    {
                //        bool strbool = false;
                //        strbool = tf.WorkFlowComplete(Convert.ToInt32(P), AppId, UserID);
                //    }
                //});
                return BuidJsonResult(true, strResult);


            }
            catch (Exception ex)
            {
                //  errLog.LogError(ex);
                //  return false;
            }

            return null;

        }


        public ActionResult GetReplyIDs(int PID)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetReplyIDs(PID);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
        static DataTable ConvertListToDataTable(List<string> list)
        {



            // New table.
            DataTable table = new DataTable();
            table.TableName = "PIDLIST";

            table.Columns.Add("PID", typeof(string));
            table.Columns.Add("APPID", typeof(string));


            int Count = 0;
            foreach (var array in list)
            {
                if (array.ToString().IndexOf("_") > 0)
                {
                    var col = array.ToString().Split('_');
                    table.Rows.Add(col[0], col[1]);
                }
                else
                {
                    table.Rows.Add(array);
                }

                Count++;
            }
            // Here we add five DataRows.


            return table;


            //// Get max columns.
            //int columns = 2;
            ////foreach (var array in list)
            ////{
            ////    if (array.Length > columns)
            ////    {
            ////        columns = array.Length;
            ////    }
            ////}
            //// Add columns.
            //for (int i = 0; i < columns; i++)
            //{
            //    table.Columns.Add("PID");
            //    table.Columns.Add("APPID");

            //}
            //// Add rows.
            //foreach (var array in list)
            //{
            //    table.Rows.Add(array);
            //}
            //return table;
        }



        public ActionResult GetListofApporver(int PID)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetReplyIDs(PID);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }

        public ActionResult GetApproverofList(string AppID, string Limitation, string Empid)
        {
            int n;
            bool isNumeric = int.TryParse(AppID, out n);
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetApproverofList(Empid, Limitation, isNumeric == true ? AppID : "0");
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }

        public ActionResult CheckApprover(string AppID, string Empid, string Limitation)
        {
            int n;
            bool isNumeric = int.TryParse(AppID, out n);
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.CheckApprover(Empid, isNumeric == true ? AppID : "0", Limitation);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }


        public ActionResult CheckReply(int PID)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.CheckReply(PID);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }

        public JsonResult GetJsonPIDList(List<string> pidList, string procedureName, string _Type, int _AppID)
        {
            string res = string.Empty;
            List<object> retObj = new List<object>();
            try
            {
                WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                DataTable dt = new DataTable();
                dt.TableName = "StringListType";
                res = tf.GetJsonPIDList(pidList.ToArray(), procedureName, _Type, _AppID);
            }
            catch (Exception ex)
            {

            }
            return base.BuildJsonLarge(true, 200, "success", res);

        }

        public ActionResult WorkflowIndex(string userId, string appId, string FromDate, string ToDate, string FilterColumn, string WFType)
        {
            //Inbox inbox = new Inbox();
            //try
            //{
            //    if (String.IsNullOrEmpty(userId) || String.IsNullOrEmpty(appId))
            //    {
            //        return new HttpStatusCodeResult(HttpStatusCode.BadRequest, "Required parameters UserId and AppId are missing.");
            //    }
            //    inbox.UserId = Session["UserID"].ToString();
            //    inbox.InboxEntryList = WorkflowService.FetchInboxByUid(Session["UserID"].ToString(), appId, WFType == "Outbox" ? Constants.REQUEST_STATUS_FLAGS.COMPLETED : Constants.REQUEST_STATUS_FLAGS.ACTIVE, "WorkflowIndex", FromDate, ToDate, FilterColumn);
            //}
            //catch (Exception exception)
            //{
            //    inbox.ResponseStatus = new ResponseStatus();
            //    inbox.ResponseStatus.SuccessFlag = false;
            //    inbox.ResponseStatus.MessageData = "Unable to process request, " + exception.Message;
            //}
            //List<string> pidList = new List<string>();

            //foreach (var item in inbox.InboxEntryList)
            //{
            //    if (!pidList.Contains(item.PID))
            //    {
            //        pidList.Add(item.PID);
            //    }
            //}

            //if (pidList.Count > 0)
            //{
            //    var Jsondata = GetJsonPIDList(pidList, WFType == "Outbox" ? "GetAppPIDMap_WorkflowIndex_Outbox" : "GetAppPIDMap_WorkflowIndex", "WorkflowIndex", Convert.ToInt32(appId));
            //    return base.BuildJsonLarge(true, 200, "success", Jsondata);
            //}
            //else
            //{
            //    return base.BuildJsonLarge(false, 200, "success", "");
            //}

            // Depends only China DB
            MasterModel mas = new MasterModel(Session["UserID"].ToString());
            DataTable dt = mas.GetData("[GetAppPIDMap_WorkflowIndex_N_deputy]", "UserID@" + Session["UserID"].ToString() + "~" + "AppID@" + Convert.ToInt32(appId) + "~" + "Type@" + WFType + "~FromDate@" + FromDate + "~ToDate@" + ToDate);
            MasterController mc = new MasterController();
            var Jsondata = mc.Convert_DT_Json(dt);
            //var Jsondata = GetJsonPIDList(userId, "GetAppPIDMap_N_deputy", "Inbox", Convert.ToInt32(appId));
            return base.BuildJsonLarge(true, 200, "success", Jsondata);

        }

        [HttpPost]
        public JsonResult DocumentUploadFile()//HttpPostedFileBase file
        {
            List<object> ret = new List<object>();
            jsonXlImport xlimport = new jsonXlImport();
            string userId = Session["UserID"].ToString(); //TempData.Peek("UserID") as string;
            try
            {
                foreach (string file in Request.Files)
                {
                    var fileContent = Request.Files[file];
                    string PID = Request.Form[0];
                    //string DocType = Request.Form[1];
                    string DocType = "";


                    if (Session["DOCGUID"].ToString() == "")
                    {
                        Session["DOCGUID"] = Guid.NewGuid();
                    }


                    if (fileContent != null && fileContent.ContentLength > 0)
                    {
                        var fileName = Path.GetFileName(file);

                        DocType = Session["DOCGUID"].ToString() + "_" + fileName;

                        Session["DoCFileName"] = fileName;
                        // get a stream
                        var stream = fileContent.InputStream;
                        // and optionally write the file to disk

                        string DocPath = "";

                        if (Session["FORM"].ToString().Equals("ResignationFormReqForm"))
                        {
                            DocPath = ConfigurationManager.AppSettings["RegDocumentUpload"].ToString();
                        }
                        else if (PID == "PurchaseInfo" || Session["DowloadType"].ToString() == "PurchaseInfo")
                        {

                            DocPath = ConfigurationManager.AppSettings["PurchaseInfoDocumentUpload"].ToString();
                        }
                        else
                        {

                            DocPath = ConfigurationManager.AppSettings["FIHDocumentUpload"].ToString();
                        }

                        var path = Path.Combine((DocPath), DocType);
                        if (!System.IO.Directory.Exists(Path.Combine(DocPath)))
                        {
                            System.IO.Path.GetDirectoryName(path);
                        }

                        if (!System.IO.File.Exists(path))
                        {
                            using (var fileStream = System.IO.File.Create(path))
                            {
                                stream.CopyTo(fileStream);
                            }

                            xlimport.fileName = fileName;
                            xlimport.fileId = (Guid)Session["DOCGUID"];
                        }
                        else
                        {
                            xlimport.fileName = "Already";
                            xlimport.fileId = (Guid)Session["DOCGUID"];
                        }


                        ret.Add(xlimport);
                    }
                }
            }
            catch (Exception ex)
            {

                string exss = ex.Message;
                Response.StatusCode = (int)HttpStatusCode.BadRequest;
                return Json("Upload failed");
            }
            return Json(ret);
        }

        public ActionResult ImportData(string xlImport, string AppID, string PID, string Type, string ID)
        {
            List<object> retObj = new List<object>();
            string strFileName = string.Empty;

            if (PID == "")
                PID = Session["DOCGUID"].ToString();



            if (Type == "ID")
            {
                strFileName = PID + "_" + Session["DoCFileName"].ToString();
            }
            //else if (Type == "DEL")
            //{
            //    string DocPath = ConfigurationManager.AppSettings["FIHDocumentUpload"].ToString();
            //    string fullPath = string.Empty;
            //    fullPath = Path.Combine((DocPath), PID + "_" + xlImport.TrimStart('0').TrimStart('_'));// .Replace("0_",""));
            //    if (System.IO.File.Exists(fullPath))
            //    {
            //        System.IO.File.Delete(fullPath);
            //    }

            //}
            else if (Type == "DEL")
            {

                string DocPath = "";

                if (Session["FORM"].ToString().Equals("ResignationFormReqForm"))
                {
                    DocPath = ConfigurationManager.AppSettings["RegDocumentUpload"].ToString();
                }
                else
                {
                    DocPath = ConfigurationManager.AppSettings["FIHDocumentUpload"].ToString();
                }

                string fullPath = string.Empty;

                if (xlImport.Substring(0, 1).Equals("0"))
                {

                    fullPath = Path.Combine((DocPath), PID + "_" + xlImport.TrimStart('0').TrimStart('_'));// .Replace("0_",""));
                }
                else
                {
                    fullPath = Path.Combine((DocPath), xlImport.TrimStart('0').TrimStart('_'));// .Replace("0_",""));
                }

                if (System.IO.File.Exists(fullPath))
                {
                    System.IO.File.Delete(fullPath);
                }

            }
            else
            {
                strFileName = "";

            }
            WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
            try
            {
                retObj.Add(tf.GetFileUploadDetails(Convert.ToInt32(ID), "", PID, strFileName, Session["UserID"].ToString(), AppID, Type));
            }
            catch (Exception exception)
            {

            }
            return base.BuildJsonLarge(true, 200, "success", retObj);

        }

        public JsonResult PIDUpdate(string PID, string AppID)
        {
            string res = string.Empty;
            List<object> retObj = new List<object>();
            try
            {
                MasterModel mas = new MasterModel(Session["UserID"].ToString());
                DataTable dt = mas.GetData("sp_UpdatePID", "PID@" + PID + "~" + "AppID@" + AppID + "~" + "GUID@" + Session["DOCGUID"].ToString());


                string DocPath = "";

                if (Session["FORM"].ToString().Equals("ResignationFormReqForm"))
                {
                    DocPath = ConfigurationManager.AppSettings["RegDocumentUpload"].ToString();
                }
                else
                {
                    DocPath = ConfigurationManager.AppSettings["FIHDocumentUpload"].ToString();
                }


                foreach (DataRow dr in dt.Rows)
                {
                    string FormFile = string.Empty;
                    string ToFile = string.Empty;
                    FormFile = Path.Combine((DocPath), dr["FromFilename"].ToString());
                    ToFile = Path.Combine((DocPath), dr["ToFilename"].ToString());

                    if (System.IO.File.Exists(FormFile))
                    {
                        System.IO.File.Move(FormFile, ToFile);
                    }
                }
            }
            catch (Exception ex)
            {

            }
            return base.BuildJsonLarge(true, 200, "success", res);

        }

        #region"Resignation"


        public JsonResult GetJsonPIDDetailsList(List<string> pidList, string procedureName, string _RegType, string _ReplyID, string _UserID)
        {
            string res = string.Empty;
            List<object> retObj = new List<object>();
            try
            {
                WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                DataTable dt = new DataTable();
                dt.TableName = "StringListType";
                res = tf.GetJsonPIDDetailsList(pidList.ToArray(), procedureName, _RegType, _ReplyID, _UserID);
            }
            catch (Exception ex)
            {

            }
            return base.BuildJsonLarge(true, 200, "success", res);

        }
        public JsonResult PIDDetails(List<string> PID)
        {
            string res = string.Empty;
            List<object> retObj = new List<object>();

            try
            {
                var Jsondata = GetJsonPIDDetailsList(PID, "WF_Approve", "", "", Session["UserID"].ToString());
                //MasterModel mas = new MasterModel(Session["UserID"].ToString());
                //DataTable dt = mas.GetData("WF_Approve", "@UserID@" + Session["UserID"].ToString() + "~" + "@RegType@" + "" + "~" + "@ReplyID@" + "");
                //MasterController mc = new MasterController();
                //var Jsondata = mc.Convert_DT_Json(dt);
                return base.BuildJsonLarge(true, 200, "success", Jsondata);

            }
            catch (Exception ex)
            {
                return base.BuildJsonLarge(true, 200, "success", ex.Message);
            }


        }
        public JsonResult HandoverUpdate(string PID, string strQuery)
        {
            string res = string.Empty;
            List<object> retObj = new List<object>();
            try
            {
                MasterModel mas = new MasterModel(Session["UserID"].ToString());
                DataTable dt = mas.GetData("sp_HandoverUpdate", "strQuery@" + strQuery);


            }
            catch (Exception ex)
            {

            }
            return base.BuildJsonLarge(true, 200, "success", res);
        }

        public JsonResult HandoverData(string PID)
        {
            string res = string.Empty;
            List<object> retObj = new List<object>();
            try
            {
                MasterModel mas = new MasterModel(Session["UserID"].ToString());
                DataTable dt = mas.GetData("sp_HandoverGet", "PID@" + PID);
                MasterController mc = new MasterController();
                var Jsondata = mc.Convert_DT_Json(dt);
                retObj.Add(Jsondata);
                return base.BuildJsonLarge(true, 200, "success", retObj);

            }
            catch (Exception ex)
            {
                return base.BuildJsonLarge(true, 200, "success", retObj);
            }

        }


        public JsonResult ResignationData(string PID)
        {
            string res = string.Empty;
            List<object> retObj = new List<object>();
            try
            {
                MasterModel mas = new MasterModel(Session["UserID"].ToString());
                DataTable dt = mas.GetData("sp_ResignationGet", "PID@" + PID);
                MasterController mc = new MasterController();
                var Jsondata = mc.Convert_DT_Json(dt);
                retObj.Add(Jsondata);
                return base.BuildJsonLarge(true, 200, "success", retObj);

            }
            catch (Exception ex)
            {
                return base.BuildJsonLarge(true, 200, "success", retObj);
            }

        }


        #endregion

    }

    public class Asset
    {
        public int RowID { get; set; }
        public string AssetNo { get; set; }
        public string AssetClass { get; set; }
        public string SubNo { get; set; }

    }

}
