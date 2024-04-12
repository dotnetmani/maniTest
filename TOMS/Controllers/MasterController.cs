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
using TOMS.Common;
using Newtonsoft.Json;
using System.Collections.Specialized;
using System.Text;
using Newtonsoft.Json.Linq;
using Microsoft.Reporting.WebForms;
using System.Web.UI.WebControls;
using System.Web.UI;
using System.Web.Script.Serialization;

namespace TOMS.Controllers
{
    [AllowAnonymous]
    public class MasterController : BaseController
    {
        //
        // GET: /Master/

        private const int maxValue = int.MaxValue;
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
        #region "EmployeeList"
        public ActionResult GetJsonEmployeeList(int Site, int Group, int Division, int Department, int Section)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string res = Masmodel.GetJsonEmployeeManagementInformation(0, Site, Group, Division, Department, Section);
            return BuidJsonResult(true, res);
        }



        public ActionResult CheckEmployeeID(string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            string strJson = Masmodel.GetJsonData("SP_ValidEmp_Check", Empid);
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }
        #endregion

        public ActionResult GetSiteMasterList()
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string res = Masmodel.GetJsonSiteMaster(0);
            return BuidJsonResult(true, res);

        }
        public ActionResult GetLabourCategoryList()
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string res = Masmodel.GetJsonLabourCategoryList(0);
            return BuidJsonResult(true, res);

        }

        public ActionResult PopupLoad(string cshtmlPage)
        {
            if (cshtmlPage.Contains("Role"))
                return PartialView("~/Views/Role/" + cshtmlPage + ".cshtml");
            else
                return PartialView("~/Views/Master/" + cshtmlPage + ".cshtml");
        }
        public ActionResult WF_PopupLoad(string cshtmlPage)
        {
            return PartialView("~/Views/Workflow/" + cshtmlPage + ".cshtml");
        }
        public ActionResult GetExceltemplate(string ExcelFile)
        {

            string fullPath = string.Empty;
            if (!String.IsNullOrEmpty(ExcelFile))
            {
                ExcelFile = ExcelFile.Replace("#P_", "Excel_");
                Session["DowloadParameter"] = ExcelFile;
                fullPath = Path.Combine(Server.MapPath("~/Content/ExcelTemplate"), ExcelFile + ".xlsx");
            }
            else
            {
                ExcelFile = Session["DowloadParameter"].ToString();
                fullPath = Path.Combine(Server.MapPath("~/Content/ExcelTemplate"), ExcelFile + ".xlsx");
            }
            return File(fullPath, "application/vnd.ms-excel", ExcelFile + ".xlsx");

        }
        public ActionResult GetPInfoExceltemplate(string ExcelFile, string PType)
        {

            string fullPath = string.Empty;
            if (PType == "Create")
            {
                ExcelFile = ExcelFile.Replace("#P_", "Excel_");
            }
            else if (PType == "Change" || PType == "Extn")
            {
                ExcelFile = "Excel_PurchaseInfoChange_WF";
            }
            if (!String.IsNullOrEmpty(ExcelFile))
            {
                Session["DowloadParameter"] = ExcelFile;
                fullPath = Path.Combine(Server.MapPath("~/Content/ExcelTemplate"), ExcelFile + ".xlsx");
            }
            else
            {
                ExcelFile = Session["DowloadParameter"].ToString();
                fullPath = Path.Combine(Server.MapPath("~/Content/ExcelTemplate"), ExcelFile + ".xlsx");
            }
            return File(fullPath, "application/vnd.ms-excel", ExcelFile + ".xlsx");

        }


        [HttpGet]
        public ActionResult DownloadDOC(string file, string PID)
        {
            string DocPath = "";
            if (PID == "Help" || Session["DowloadType"].ToString() == "Help")
            {

                DocPath = ConfigurationManager.AppSettings["HelpDocumentUpload"].ToString();
            }
            else if (PID == "PurchaseInfo" || Session["DowloadType"].ToString() == "PurchaseInfo")
            {

                DocPath = ConfigurationManager.AppSettings["PurchaseInfoDocumentUpload"].ToString();
            }
            else
            {
                DocPath = ConfigurationManager.AppSettings["FIHDocumentUpload"].ToString();
            }

            //string DocPath = ConfigurationManager.AppSettings["FIHDocumentUpload"].ToString();
            string fullPath = string.Empty;
            if (!String.IsNullOrEmpty(file))
            {
                Session["DowloadPDF"] = file;
                Session["DowloadType"] = PID;
                fullPath = Path.Combine(DocPath, file);
            }
            else
            {
                file = Session["DowloadPDF"].ToString();
                fullPath = Path.Combine(DocPath, file);
            }
            return File(fullPath, "application/vnd.pdf", file);

        }

        public ActionResult GetLevelList(int ID)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string res = Masmodel.GetJsonLevelList(ID);
            return BuidJsonResult(true, res);
        }
        [HttpPost]
        public JsonResult UploadFile()//HttpPostedFileBase file
        {
            List<object> ret = new List<object>();
            jsonXlImport xlimport = new jsonXlImport();
            string userId = Session["UserID"].ToString(); //TempData.Peek("UserID") as string;
            try
            {
                foreach (string file in Request.Files)
                {
                    var fileContent = Request.Files[file];
                    if (fileContent != null && fileContent.ContentLength > 0)
                    {
                        // get a stream
                        var stream = fileContent.InputStream;
                        // and optionally write the file to disk
                        var fileName = Path.GetFileName(file);
                        string fileid = Guid.NewGuid().ToString().ToUpper();
                        var path = Path.Combine(Server.MapPath("~/ExcelImportData/" + userId + "/" + fileid), fileName);
                        if (!System.IO.Directory.Exists(path))
                        {
                            System.IO.Directory.CreateDirectory(System.IO.Path.GetDirectoryName(path));
                        }
                        using (var fileStream = System.IO.File.Create(path))
                        {
                            stream.CopyTo(fileStream);
                        }

                        xlimport.fileId = new Guid(fileid);
                        xlimport.fileName = fileName;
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

        public ActionResult CheckWFEmployeeID(string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            string strJson = Masmodel.GetJsonData("SP_ValidEmp_Check1", Empid);
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }
        public JsonResult ImportData(string MenuId, jsonXlImport xlImport, List<string> aprvLst, string AppID)
        {
            try
            {
                MenuId = MenuId.Replace("#P_", "Excel_");
                string Action = string.Empty;
                if (MenuId.Contains("Excel_Modify"))
                {
                    string[] Data = MenuId.Split('&');
                    MenuId = Data[0].ToString();
                    Action = "&" + Data[1].ToString();
                }
                else
                {
                    Action = "";
                }

                List<object> retObj = new List<object>();
                List<string> retError = new List<string>();
                string userId = Session["UserID"].ToString(); //TempData.Peek("UserID") as string;
                var pathonly = Server.MapPath("~/ExcelImportData/" + userId + "/" + Convert.ToString(xlImport.fileId));
                var path = Path.Combine(Server.MapPath("~/ExcelImportData/" + userId + "/" + Convert.ToString(xlImport.fileId)), xlImport.fileName);


                //template
                string ExcelTemplatePath = string.Empty;
                ExcelTemplatePath = Path.Combine(Server.MapPath("~/Content/ExcelTemplate"), MenuId + ".xlsx");
                DataSet ETdatas = readXL(ExcelTemplatePath);

                DataTable table = new DataTable();
                foreach (DataColumn dc in ETdatas.Tables[0].Columns)
                {
                    table.Columns.Add(dc.ColumnName, typeof(string));
                }
                DataSet datas = readXL(path, table);


                //DataSet datas = readXL(path);
                Import imp = new Import();

                if (MenuId.Contains("_Emp") && !MenuId.Contains("EmpBusinessTripUpload") && !MenuId.Contains("EmpShiftExtendUpload") && !MenuId.Contains("EmpLeaveOpeningUpload") && !MenuId.Contains("EmpeSwipeCancel"))
                {
                    if (!datas.Tables[0].Columns.Contains("PID"))
                    {
                        DataColumn ColPid = datas.Tables[0].Columns.Add("PID", System.Type.GetType("System.String"));
                        ColPid.DefaultValue = "";
                        ColPid.SetOrdinal(0);
                    }
                }

                DataColumn Col = datas.Tables[0].Columns.Add("ImportStatus", System.Type.GetType("System.String"));
                Col.DefaultValue = "";
                Col.SetOrdinal(0);

                DataTable dt = imp.GetDTImport(datas.Tables[0], "CheckImport_" + MenuId, "CD" + Action, userId, aprvLst, AppID);
                if (dt.Rows.Count > 0)
                {
                    List<GridProperty> GridPropertyList = new List<GridProperty>();
                    foreach (DataColumn drcol in dt.Columns)
                    {
                        GridProperty GridProperty = new GridProperty();
                        GridProperty.GridColHeader = drcol.ColumnName;
                        GridProperty.GridcssClass = "";
                        GridPropertyList.Add(GridProperty);
                    }
                    List<string> aprvLst_L = new List<string>();
                    string preAprv = string.Empty;
                    if (aprvLst != null)
                    {
                        foreach (string str in aprvLst)
                        {
                            if (preAprv != str.Split(':')[1])
                            {
                                aprvLst_L.Add(str);
                            }
                            preAprv = str.Split(':')[1];
                        }
                    }
                    string strJson = imp.GetJsonImport(datas.Tables[0], "CheckImport_" + MenuId, "ID" + Action, userId, aprvLst_L, AppID);
                    retObj.Add(GridPropertyList);
                    retObj.Add(strJson);
                    retObj.Add("No"); //Submit Visable

                    //Delete Folder after import the records
                    if (System.IO.Directory.Exists(pathonly))
                    {
                        System.IO.File.Delete(path);
                        System.IO.Directory.Delete(System.IO.Path.GetDirectoryName(path));
                    }
                    return base.BuildJsonLarge(true, 200, "success", retObj);
                }
                else
                {
                    return base.BuildJson(false, 200, "Failed", "Error While CheckImport " + MenuId);
                }
            }
            catch (Exception ex)
            {
                return base.BuildJson(false, 200, "Error", ex.Message.ToString());
            }
        }

        public JsonResult PGetApprovalMatrix(string AppID, List<string> FormData)
        {
            try
            {

                List<object> retObj = new List<object>();
                List<string> retError = new List<string>();
                string userId = Session["UserID"].ToString(); //TempData.Peek("UserID") as string;

                if (FormData.Count > 0)
                {
                    string[] strValues = FormData[0].Split('~');
                    MasterModel mas = new MasterModel(Session["UserID"].ToString());
                    string strAppID = mas.Get_AppID(AppID, FormData[0].ToString());
                    retObj.Add(strAppID);
                }
                return base.BuildJsonLarge(true, 200, "success", retObj);

            }
            catch (Exception ex)
            {
                return base.BuildJson(false, 200, "Error", ex.Message.ToString());
            }
        }
        public JsonResult PurchaseGetApprovalMatrix(string AppID, List<string> FormData)
        {
            try
            {

                List<object> retObj = new List<object>();
                List<string> retError = new List<string>();
                string userId = Session["UserID"].ToString(); //TempData.Peek("UserID") as string;

                if (FormData.Count > 0)
                {
                    string[] strValues = FormData[0].Split('~');
                    MasterModel mas = new MasterModel(Session["UserID"].ToString());
                    string strAppID = mas.Get_AppID(AppID, FormData[0].ToString());
                    retObj.Add(strAppID);
                }
                return base.BuildJsonLarge(true, 200, "success", retObj);

            }
            catch (Exception ex)
            {
                return base.BuildJson(false, 200, "Error", ex.Message.ToString());
            }
        }

        public JsonResult ProcessImport_P2P(string MenuId, jsonXlImport xlImport, List<string> aprvLst, string AppID, string TableQuery, List<string> FormData)
        {
            try
            {

                MenuId = MenuId.Replace("#P_", "Excel_");
                string Action = string.Empty;
                if (MenuId.Contains("Excel_Modify"))
                {
                    string[] Data = MenuId.Split('&');
                    MenuId = Data[0].ToString();
                    Action = "&" + Data[1].ToString();
                }
                else
                {
                    Action = "";
                }
                List<object> retObj = new List<object>();
                List<string> retError = new List<string>();
                string userId = Session["UserID"].ToString(); //TempData.Peek("UserID") as string;
                var path = Path.Combine(Server.MapPath("~/ExcelImportData/" + userId + "/" + Convert.ToString(xlImport.fileId)), xlImport.fileName);

                string ExcelTemplatePath = string.Empty;
                ExcelTemplatePath = Path.Combine(Server.MapPath("~/Content/ExcelTemplate"), MenuId + ".xlsx");
                DataSet ETdatas = readXL(ExcelTemplatePath);

                DataTable table = new DataTable();
                foreach (DataColumn dc in ETdatas.Tables[0].Columns)
                {
                    table.Columns.Add(dc.ColumnName, typeof(string));
                }
                DataSet datas = readXL(path, table);


                if (datas.Tables.Count > 0 && ETdatas.Tables.Count > 0)
                {
                    if (datas.Tables[0].Columns.Count == ETdatas.Tables[0].Columns.Count)
                    {
                        for (int col = 0; col < ETdatas.Tables[0].Columns.Count; col++)
                        {
                            if (ETdatas.Tables[0].Columns[col].ColumnName != datas.Tables[0].Columns[col].ColumnName)
                            {
                                return base.BuildJson(false, 200, "Excel Columns :" + Convert.ToString(col + 1) + "(" + datas.Tables[0].Columns[col].ColumnName + ") doesn't match. Please verify!!", "");
                            }
                        }
                    }
                    else
                    {
                        return base.BuildJson(false, 200, "Invalid Excel Template doesn't Match Columns count. Please verify!!", "");
                    }
                }

                Import imp = new Import();

                DataColumn Col = datas.Tables[0].Columns.Add("ImportStatus", System.Type.GetType("System.String"));
                Col.SetOrdinal(0);

                try
                {
                    FormData.ForEach(d =>
                    {
                        TableQuery = d;
                    });
                }
                catch (Exception ex)
                {
                    return base.BuildJson(false, 200, "Doesn't Match Excel Import Columns : Dev Issue", ex.Message.ToString());
                }


                DataTable dtSAP = GetUpdateP2PUnitPrice(datas.Tables[0]);

                DataTable dt = imp.GetDTImport_FIH(datas.Tables[0], "CheckImport_" + MenuId, "CD" + Action, userId, aprvLst, AppID, TableQuery);
                if (dt.Rows.Count > 0)
                {
                    List<GridProperty> GridPropertyList = new List<GridProperty>();
                    foreach (DataColumn drcol in dt.Columns)
                    {
                        GridProperty GridProperty = new GridProperty();
                        GridProperty.GridColHeader = drcol.ColumnName;
                        GridProperty.GridcssClass = "";
                        GridPropertyList.Add(GridProperty);
                    }
                    System.Web.Script.Serialization.JavaScriptSerializer serializer = new System.Web.Script.Serialization.JavaScriptSerializer();
                    serializer.MaxJsonLength = int.MaxValue;
                    string strJson = imp.GetJsonImport_FIH(datas.Tables[0], "CheckImport_" + MenuId, "CD" + Action, userId, aprvLst, AppID, TableQuery, FormData);
                    retObj.Add(GridPropertyList);
                    retObj.Add(strJson);

                    if (dt.Rows.Count > 0)
                    {
                        DataRow[] foundRows = dt.Select("ImportStatus like  '%error%'");
                        if (foundRows.Length > 0)
                        {
                            retObj.Add("No"); //Submit Visable
                        }
                        else
                        {
                            retObj.Add("Yes"); //Submit Visable
                            //DataTable sapd = new DataTable();
                            //ApplicationController app = new ApplicationController();
                            //sapd =  app.GetUpdateEUnitPrice(dt);
                            //strJson = imp.GetJsonImport_FIH(datas.Tables[0], "CheckImport_" + MenuId, "CD" + Action, userId, aprvLst, AppID, TableQuery, FormData);

                        }
                    }
                    else
                        retObj.Add("No"); //Submit Visable

                    retObj.Add(dt.Rows[0]["TotalValue"].ToString());
                    retObj.Add(dt.Rows[0]["IssuingPlant"].ToString());
                    retObj.Add(dt.Rows[0]["IssuingStorageLocation"].ToString());

                    if (FormData.Count > 0)
                    {
                        string[] strValues = FormData[0].Split('~');
                        MasterModel mas = new MasterModel(Session["UserID"].ToString());
                        string strAppID = mas.Get_AppID(AppID, FormData[0].ToString());
                        retObj.Add(strAppID);
                    }
                    return base.BuildJsonLarge(true, 200, "success", retObj);
                }
                else
                {
                    return base.BuildJson(false, 200, "Failed", "Error While CheckImport " + MenuId);
                }



            }
            catch (Exception ex)
            {
                return base.BuildJson(false, 200, "Error", ex.Message.ToString());
            }
        }

        public JsonResult ProcessImport_MMInfo(string MenuId, jsonXlImport xlImport, List<string> aprvLst, string AppID, string TableQuery, List<string> FormData, string Status)
        {
            try
            {

                MenuId = MenuId.Replace("#P_", "Excel_");
                string Action = string.Empty;
                if (MenuId.Contains("Excel_Modify"))
                {
                    string[] Data = MenuId.Split('&');
                    MenuId = Data[0].ToString();
                    Action = "&" + Data[1].ToString();
                }
                else
                {
                    Action = "";
                }
                List<object> retObj = new List<object>();
                List<string> retError = new List<string>();
                string userId = Session["UserID"].ToString(); //TempData.Peek("UserID") as string;
                var path = Path.Combine(Server.MapPath("~/ExcelImportData/" + userId + "/" + Convert.ToString(xlImport.fileId)), xlImport.fileName);

                string ExcelTemplatePath = string.Empty;
                ExcelTemplatePath = Path.Combine(Server.MapPath("~/Content/ExcelTemplate"), MenuId + ".xlsx");
                DataSet ETdatas = readXL(ExcelTemplatePath);

                DataTable table = new DataTable();
                foreach (DataColumn dc in ETdatas.Tables[0].Columns)
                {
                    table.Columns.Add(dc.ColumnName, typeof(string));
                }
                DataSet datas = readXL(path, table);


                if (datas.Tables.Count > 0 && ETdatas.Tables.Count > 0)
                {
                    if (datas.Tables[0].Columns.Count == ETdatas.Tables[0].Columns.Count)
                    {
                        for (int col = 0; col < ETdatas.Tables[0].Columns.Count; col++)
                        {
                            if (ETdatas.Tables[0].Columns[col].ColumnName != datas.Tables[0].Columns[col].ColumnName)
                            {
                                return base.BuildJson(false, 200, "Excel Columns :" + Convert.ToString(col + 1) + "(" + datas.Tables[0].Columns[col].ColumnName + ") doesn't match. Please verify!!", "");
                            }
                        }
                    }
                    else
                    {
                        return base.BuildJson(false, 200, "Invalid Excel Template doesn't Match Columns count. Please verify!!", "");
                    }
                }

                Import imp = new Import();

                DataColumn Col = datas.Tables[0].Columns.Add("ImportStatus", System.Type.GetType("System.String"));
                Col.SetOrdinal(0);

                try
                {
                    FormData.ForEach(d =>
                    {
                        TableQuery = d;
                    });
                }
                catch (Exception ex)
                {
                    return base.BuildJson(false, 200, "Doesn't Match Excel Import Columns : Dev Issue", ex.Message.ToString());
                }



                if (AppID == "MMPI")
                {
                    DataTable dtSAP = GetUpdateMMPrice(datas.Tables[0], Status);
                }
                if (AppID == "EDCS")
                {
                    DataTable dtSAP = GetEDCSMMLoc(datas.Tables[0]);
                }
                if (AppID == "RDuty" && Status == "IMPORT")
                {
                    DataTable dtSAP = GetBOE(datas.Tables[0]);
                }
                DataTable dt = imp.GetDTImport_FIH(datas.Tables[0], "CheckImport_" + MenuId, "CD" + Action, userId, aprvLst, AppID, TableQuery);
                if (dt.Rows.Count > 0)
                {
                    List<GridProperty> GridPropertyList = new List<GridProperty>();
                    foreach (DataColumn drcol in dt.Columns)
                    {
                        GridProperty GridProperty = new GridProperty();
                        GridProperty.GridColHeader = drcol.ColumnName;
                        GridProperty.GridcssClass = "";
                        GridPropertyList.Add(GridProperty);
                    }
                    System.Web.Script.Serialization.JavaScriptSerializer serializer = new System.Web.Script.Serialization.JavaScriptSerializer();
                    serializer.MaxJsonLength = int.MaxValue;
                    string strJson = imp.GetJsonImport_FIH(datas.Tables[0], "CheckImport_" + MenuId, "CD" + Action, userId, aprvLst, AppID, TableQuery, FormData);
                    retObj.Add(GridPropertyList);
                    retObj.Add(strJson);

                    if (dt.Rows.Count > 0)
                    {
                        DataRow[] foundRows = dt.Select("ImportStatus like  '%error%'");
                        if (foundRows.Length > 0)
                        {
                            retObj.Add("No"); //Submit Visable
                        }
                        else
                        {
                            retObj.Add("Yes"); //Submit Visable

                        }
                    }
                    else
                        retObj.Add("No"); //Submit Visable


                    if (FormData.Count > 0)
                    {
                        string[] strValues = FormData[0].Split('~');
                        MasterModel mas = new MasterModel(Session["UserID"].ToString());
                        string strAppID = mas.Get_AppID(AppID, FormData[0].ToString());
                        retObj.Add(strAppID);
                    }
                    return base.BuildJsonLarge(true, 200, "success", retObj);
                }
                else
                {
                    return base.BuildJson(false, 200, "Failed", "Error While CheckImport " + MenuId);
                }



            }
            catch (Exception ex)
            {
                return base.BuildJson(false, 200, "Error", ex.Message.ToString());
            }
        }

        public JsonResult ProcessImport_Expense(string MenuId, jsonXlImport xlImport, List<string> aprvLst, string AppID, string TableQuery, List<string> FormData)
        {
            try
            {

                MenuId = MenuId.Replace("#P_", "Excel_");
                string Action = string.Empty;
                if (MenuId.Contains("Excel_Modify"))
                {
                    string[] Data = MenuId.Split('&');
                    MenuId = Data[0].ToString();
                    Action = "&" + Data[1].ToString();
                }
                else
                {
                    Action = "";
                }
                List<object> retObj = new List<object>();
                List<string> retError = new List<string>();
                string userId = Session["UserID"].ToString(); //TempData.Peek("UserID") as string;
                var path = Path.Combine(Server.MapPath("~/ExcelImportData/" + userId + "/" + Convert.ToString(xlImport.fileId)), xlImport.fileName);

                string ExcelTemplatePath = string.Empty;
                ExcelTemplatePath = Path.Combine(Server.MapPath("~/Content/ExcelTemplate"), MenuId + ".xlsx");
                DataSet ETdatas = readXL(ExcelTemplatePath);

                DataTable table = new DataTable();
                foreach (DataColumn dc in ETdatas.Tables[0].Columns)
                {
                    table.Columns.Add(dc.ColumnName, typeof(string));
                }
                DataSet datas = readXL(path, table);


                if (datas.Tables.Count > 0 && ETdatas.Tables.Count > 0)
                {
                    if (datas.Tables[0].Columns.Count == ETdatas.Tables[0].Columns.Count)
                    {
                        for (int col = 0; col < ETdatas.Tables[0].Columns.Count; col++)
                        {
                            if (ETdatas.Tables[0].Columns[col].ColumnName != datas.Tables[0].Columns[col].ColumnName)
                            {
                                return base.BuildJson(false, 200, "Excel Columns :" + Convert.ToString(col + 1) + "(" + datas.Tables[0].Columns[col].ColumnName + ") doesn't match. Please verify!!", "");
                            }
                        }
                    }
                    else
                    {
                        return base.BuildJson(false, 200, "Invalid Excel Template doesn't Match Columns count. Please verify!!", "");
                    }
                }

                Import imp = new Import();

                DataColumn Col = datas.Tables[0].Columns.Add("ImportStatus", System.Type.GetType("System.String"));
                Col.SetOrdinal(0);

                try
                {
                    FormData.ForEach(d =>
                    {
                        TableQuery = d;
                    });
                }
                catch (Exception ex)
                {
                    return base.BuildJson(false, 200, "Doesn't Match Excel Import Columns : Dev Issue", ex.Message.ToString());
                }
                

                 string[] comp = FormData[0].Split('~');
                 string compcode="";
                 if (MenuId == "Excel_eExpenseIssue_WF")                   
                 {  compcode = comp[1].Substring(0, 4); } else {  compcode = comp[3].Substring(0, 4); }

                 

                DataTable dtSAP = GetUpdateEUnitPrice(datas.Tables[0], compcode);

                DataTable dt = imp.GetDTImport_FIH(datas.Tables[0], "CheckImport_" + MenuId, "CD" + Action, userId, aprvLst, AppID, TableQuery);
                if (dt.Rows.Count > 0)
                {
                    List<GridProperty> GridPropertyList = new List<GridProperty>();
                    foreach (DataColumn drcol in dt.Columns)
                    {
                        GridProperty GridProperty = new GridProperty();
                        GridProperty.GridColHeader = drcol.ColumnName;
                        GridProperty.GridcssClass = "";
                        GridPropertyList.Add(GridProperty);
                    }
                    System.Web.Script.Serialization.JavaScriptSerializer serializer = new System.Web.Script.Serialization.JavaScriptSerializer();
                    serializer.MaxJsonLength = int.MaxValue;
                    string strJson = imp.GetJsonImport_FIH(datas.Tables[0], "CheckImport_" + MenuId, "CD" + Action, userId, aprvLst, AppID, TableQuery, FormData);
                    retObj.Add(GridPropertyList);
                    retObj.Add(strJson);

                    if (dt.Rows.Count > 0)
                    {
                        DataRow[] foundRows = dt.Select("ImportStatus like  '%error%'");
                        if (foundRows.Length > 0)
                        {
                            retObj.Add("No"); //Submit Visable
                        }
                        else
                        {
                            retObj.Add("Yes"); //Submit Visable
                            //DataTable sapd = new DataTable();
                            //ApplicationController app = new ApplicationController();
                            //sapd =  app.GetUpdateEUnitPrice(dt);
                            //strJson = imp.GetJsonImport_FIH(datas.Tables[0], "CheckImport_" + MenuId, "CD" + Action, userId, aprvLst, AppID, TableQuery, FormData);

                        }
                    }
                    else
                        retObj.Add("No"); //Submit Visable

                    retObj.Add(dt.Rows[0]["INRTotal"].ToString());

                    retObj.Add(dt.Rows[0]["TotalQty"].ToString());


                    if (FormData.Count > 0)
                    {
                        string[] strValues = FormData[0].Split('~');
                        MasterModel mas = new MasterModel(Session["UserID"].ToString());
                        string strAppID = mas.Get_AppID(AppID, FormData[0].ToString());
                        retObj.Add(strAppID);
                    }
                    return base.BuildJsonLarge(true, 200, "success", retObj);
                }
                else
                {
                    return base.BuildJson(false, 200, "Failed", "Error While CheckImport " + MenuId);
                }



            }
            catch (Exception ex)
            {
                return base.BuildJson(false, 200, "Error", ex.Message.ToString());
            }
        }

        public JsonResult ProcessImport(string MenuId, jsonXlImport xlImport, List<string> aprvLst, string AppID)
        {
            try
            {
                MenuId = MenuId.Replace("#P_", "Excel_");
                string Action = string.Empty;
                if (MenuId.Contains("Excel_Modify"))
                {
                    string[] Data = MenuId.Split('&');
                    MenuId = Data[0].ToString();
                    Action = "&" + Data[1].ToString();
                }
                else
                {
                    Action = "";
                }
                List<object> retObj = new List<object>();
                List<string> retError = new List<string>();
                string userId = Session["UserID"].ToString(); //TempData.Peek("UserID") as string;
                var path = Path.Combine(Server.MapPath("~/ExcelImportData/" + userId + "/" + Convert.ToString(xlImport.fileId)), xlImport.fileName);



                //Need to check Is it correct template
                string ExcelTemplatePath = string.Empty;
                ExcelTemplatePath = Path.Combine(Server.MapPath("~/Content/ExcelTemplate"), MenuId + ".xlsx");
                DataSet ETdatas = readXL(ExcelTemplatePath);

                DataTable table = new DataTable();
                foreach (DataColumn dc in ETdatas.Tables[0].Columns)
                {
                    table.Columns.Add(dc.ColumnName, typeof(string));
                }
                DataSet datas = readXL(path, table);

                //DataSet datas = readXL(path);


                if (datas.Tables.Count > 0 && ETdatas.Tables.Count > 0)
                {
                    if (datas.Tables[0].Columns.Count == ETdatas.Tables[0].Columns.Count)
                    {
                        for (int col = 0; col < ETdatas.Tables[0].Columns.Count; col++)
                        {
                            if (ETdatas.Tables[0].Columns[col].ColumnName != datas.Tables[0].Columns[col].ColumnName)
                            {
                                return base.BuildJson(false, 200, "Excel Columns :" + Convert.ToString(col + 1) + "(" + datas.Tables[0].Columns[col].ColumnName + ") doesn't match. Please verify!!", "");
                            }
                        }
                    }
                    else
                    {
                        return base.BuildJson(false, 200, "Invalid Excel Template doesn't Match Columns count. Please verify!!", "");
                    }
                }

                Import imp = new Import();
                if (MenuId.Contains("_Emp") && !MenuId.Contains("EmpBusinessTripUpload") && !MenuId.Contains("EmpShiftExtendUpload") && !MenuId.Contains("EmpOverTimeCancel") && !MenuId.Contains("EmpLeaveOpeningUpload") && !MenuId.Contains("EmpeSwipeCancel"))
                {
                    if (!datas.Tables[0].Columns.Contains("PID"))
                    {
                        DataColumn ColPid = datas.Tables[0].Columns.Add("PID", System.Type.GetType("System.String"));
                        ColPid.DefaultValue = "";
                        ColPid.SetOrdinal(0);
                    }
                }

                DataColumn Col = datas.Tables[0].Columns.Add("ImportStatus", System.Type.GetType("System.String"));
                Col.SetOrdinal(0);

                DataTable dt = imp.GetDTImport(datas.Tables[0], "CheckImport_" + MenuId, "CD" + Action, userId, aprvLst, AppID);
                if (dt.Rows.Count > 0)
                {
                    List<GridProperty> GridPropertyList = new List<GridProperty>();
                    foreach (DataColumn drcol in dt.Columns)
                    {
                        GridProperty GridProperty = new GridProperty();
                        GridProperty.GridColHeader = drcol.ColumnName;
                        GridProperty.GridcssClass = "";
                        GridPropertyList.Add(GridProperty);
                    }
                    // System.Web.Script.Serialization.JavaScriptSerializer serializer = new System.Web.Script.Serialization.JavaScriptSerializer();
                    // serializer.MaxJsonLength = int.MaxValue;
                    // string strJson = imp.GetJsonImport(datas.Tables[0], "CheckImport_" + MenuId, "CD" + Action, userId, aprvLst, AppID);
                    string strJson = Convert_DT_Json(dt);
                    retObj.Add(GridPropertyList);
                    //object tt = new object();
                    //tt = strJson;  retObj.Add(dt);  //
                    retObj.Add(strJson);
                    DataColumnCollection columns = dt.Columns;
                    if (dt.Rows.Count > 0 && columns.Contains("ImportStatus"))
                    {
                        DataRow[] foundRows = dt.Select("ImportStatus like  '%error%'");
                        if (foundRows.Length > 0)
                            retObj.Add("No"); //Submit Visable
                        else
                            retObj.Add("Yes"); //Submit Visable
                    }
                    else
                        retObj.Add("No"); //Submit Visable

                    return base.BuildJsonLarge(true, 200, "success", retObj);
                }
                else
                {
                    return base.BuildJson(false, 200, "Failed", "Error While CheckImport " + MenuId);
                }
            }
            catch (Exception ex)
            {
                return base.BuildJson(false, 200, "Error", ex.Message.ToString());
            }
        }


        public JsonResult SingleEntryCheckData(string Empid, string MenuId, List<string> Lst, List<string> aprvLst, string AppID)
        {
            try
            {

                List<object> retObj = new List<object>();
                List<string> retError = new List<string>();
                string userId = Session["UserID"].ToString(); //TempData.Peek("UserID") as string;


                Import imp = new Import();

                string ExcelTemplatePath = string.Empty;
                ExcelTemplatePath = Path.Combine(Server.MapPath("~/Content/ExcelTemplate"), MenuId + ".xlsx");
                DataSet ETdatas = readXL(ExcelTemplatePath);

                DataTable datas = new DataTable();
                datas.TableName = "ExcelUpload";
                foreach (DataColumn dc in ETdatas.Tables[0].Columns)
                {
                    datas.Columns.Add(dc.ColumnName, typeof(string));
                }

                //datas.Columns.Add("Empid", System.Type.GetType("System.String"));
                //datas.Columns.Add("eSwipe Date", System.Type.GetType("System.String"));
                //datas.Columns.Add("eSwipe Type", System.Type.GetType("System.String"));
                //datas.Columns.Add("Start Time", System.Type.GetType("System.String"));
                //datas.Columns.Add("End Time", System.Type.GetType("System.String"));
                //datas.Columns.Add("Reason", System.Type.GetType("System.String"));

                //Date:02-Jul-2018$Remarks:Absenteeism in First Session$STime:17:45$ETime:22:36$etype:3$reason:test
                try
                {
                    Lst.ForEach(d =>
                    {
                        string[] Cols = d.Split('$');
                        DataRow dr = datas.NewRow();
                        dr["Empid"] = Empid;
                        foreach (string str in Cols)
                        {
                            string[] rwdata = str.Split('~');
                            dr[rwdata[0]] = rwdata[1];
                        }
                        datas.Rows.Add(dr);
                        //foreach (DataColumn clname in datas.Columns)
                        //{
                        //    datas.Rows.Add(Empid, Cols[0].Replace(), Cols[4], Cols[2], Cols[3], Cols[5]);
                        //} 
                    });
                }
                catch (Exception ex)
                {
                    return base.BuildJson(false, 200, "Doesn't Match Excel Import Columns : Dev Issue", ex.Message.ToString());
                }

                DataColumn Col = datas.Columns.Add("ImportStatus", System.Type.GetType("System.String"));
                Col.SetOrdinal(0);

                DataTable dt = imp.GetDTImport(datas, "CheckImport_" + MenuId, "CD", userId, aprvLst, AppID);
                if (dt.Rows.Count > 0)
                {
                    List<GridProperty> GridPropertyList = new List<GridProperty>();
                    foreach (DataColumn drcol in dt.Columns)
                    {
                        GridProperty GridProperty = new GridProperty();
                        GridProperty.GridColHeader = drcol.ColumnName;
                        GridProperty.GridcssClass = "";
                        GridPropertyList.Add(GridProperty);
                    }
                    //System.Web.Script.Serialization.JavaScriptSerializer serializer = new System.Web.Script.Serialization.JavaScriptSerializer();
                    //serializer.MaxJsonLength = int.MaxValue;
                    //string strJson = imp.GetJsonImport(datas, "CheckImport_" + MenuId, "CD", userId, aprvLst, AppID);
                    string strJson = Convert_DT_Json(dt);
                    retObj.Add(GridPropertyList);
                    //object tt = new object();
                    //tt = strJson;  retObj.Add(dt);  //
                    retObj.Add(strJson);

                    if (dt.Rows.Count > 0)
                    {
                        DataRow[] foundRows = dt.Select("ImportStatus like  '%error%'");
                        if (foundRows.Length > 0)
                            retObj.Add("No"); //Submit Visable
                        else
                            retObj.Add("Yes"); //Submit Visable
                    }
                    else
                        retObj.Add("No"); //Submit Visable

                    return base.BuildJsonLarge(true, 200, "success", retObj);
                }
                else
                {
                    return base.BuildJson(false, 200, "Failed", "Error While CheckImport " + MenuId);
                }
            }
            catch (Exception ex)
            {
                return base.BuildJson(false, 200, "Error", ex.Message.ToString());
            }
        }

        public JsonResult SingleEntryUpload(string Empid, string MenuId, List<string> Lst, List<string> aprvLst, string AppID)
        {
            try
            {

                List<object> retObj = new List<object>();
                List<string> retError = new List<string>();
                string userId = Session["UserID"].ToString(); //TempData.Peek("UserID") as string;


                Import imp = new Import();

                string ExcelTemplatePath = string.Empty;
                ExcelTemplatePath = Path.Combine(Server.MapPath("~/Content/ExcelTemplate"), MenuId + ".xlsx");
                DataSet ETdatas = readXL(ExcelTemplatePath);

                DataTable datas = new DataTable();
                datas.TableName = "ExcelUpload";
                foreach (DataColumn dc in ETdatas.Tables[0].Columns)
                {
                    datas.Columns.Add(dc.ColumnName, typeof(string));
                }

                //datas.Columns.Add("Empid", System.Type.GetType("System.String"));
                //datas.Columns.Add("eSwipe Date", System.Type.GetType("System.String"));
                //datas.Columns.Add("eSwipe Type", System.Type.GetType("System.String"));
                //datas.Columns.Add("Start Time", System.Type.GetType("System.String"));
                //datas.Columns.Add("End Time", System.Type.GetType("System.String"));
                //datas.Columns.Add("Reason", System.Type.GetType("System.String"));

                //Date:02-Jul-2018$Remarks:Absenteeism in First Session$STime:17:45$ETime:22:36$etype:3$reason:test

                try
                {
                    Lst.ForEach(d =>
                    {
                        string[] Cols = d.Split('$');
                        DataRow dr = datas.NewRow();
                        dr["Empid"] = Empid;
                        foreach (string str in Cols)
                        {
                            string[] rwdata = str.Split('~');
                            dr[rwdata[0]] = rwdata[1];
                        }
                        datas.Rows.Add(dr);
                        //foreach (DataColumn clname in datas.Columns)
                        //{
                        //    datas.Rows.Add(Empid, Cols[0].Replace(), Cols[4], Cols[2], Cols[3], Cols[5]);
                        //} 
                    });
                }
                catch (Exception ex)
                {
                    return base.BuildJson(false, 200, "Doesn't Match Excel Import Columns : Dev Issue", ex.Message.ToString());
                }

                DataColumn Col = datas.Columns.Add("ImportStatus", System.Type.GetType("System.String"));
                Col.SetOrdinal(0);

                DataTable dt = imp.GetDTImport(datas, "CheckImport_" + MenuId, "CD", userId, aprvLst, AppID);
                if (dt.Rows.Count > 0)
                {
                    List<GridProperty> GridPropertyList = new List<GridProperty>();
                    foreach (DataColumn drcol in dt.Columns)
                    {
                        GridProperty GridProperty = new GridProperty();
                        GridProperty.GridColHeader = drcol.ColumnName;
                        GridProperty.GridcssClass = "";
                        GridPropertyList.Add(GridProperty);
                    }
                    System.Web.Script.Serialization.JavaScriptSerializer serializer = new System.Web.Script.Serialization.JavaScriptSerializer();
                    serializer.MaxJsonLength = int.MaxValue;

                    List<string> aprvLst_L = new List<string>();
                    string preAprv = string.Empty;
                    foreach (string str in aprvLst)
                    {
                        if (preAprv != str.Split(':')[1])
                        {
                            aprvLst_L.Add(str);
                        }
                        preAprv = str.Split(':')[1];
                    }

                    string strJson = imp.GetJsonImport(datas, "CheckImport_" + MenuId, "ID", userId, aprvLst_L, AppID);
                    retObj.Add(GridPropertyList);
                    retObj.Add(strJson);
                    retObj.Add("No");
                    retObj.Add(Session["NewPID"]);
                    return base.BuildJsonLarge(true, 200, "success", retObj);
                }
                else
                {
                    return base.BuildJson(false, 200, "Failed", "Error While CheckImport " + MenuId);
                }
            }
            catch (Exception ex)
            {
                return base.BuildJson(false, 200, "Error", ex.Message.ToString());
            }
        }

        public JsonResult MEntryUpload(List<string> tbl, string Empid, string MenuId, List<string> Lst, List<string> aprvLst, string AppID)
        {
            try
            {

                List<object> retObj = new List<object>();
                List<string> retError = new List<string>();
                List<string> FormData = new List<string>();
                string userId = Session["UserID"].ToString(); //TempData.Peek("UserID") as string;
                string FormDatas = Lst[0].ToString();
                string[] strValues = FormDatas.Split('~');
                string Cols = "";

                Import imp = new Import();


                DataTable datas1 = new DataTable();
                datas1.TableName = "Master";
                datas1.Columns.Add("Position_JobCategory", typeof(string));
                datas1.Columns.Add("Major_Profession", typeof(string));
                datas1.Columns.Add("Dateofjoin", typeof(string));
                datas1.Columns.Add("Degree", typeof(string));
                datas1.Columns.Add("SalaryGrade", typeof(string));
                datas1.Columns.Add("MgmtTitle", typeof(string));
                datas1.Columns.Add("No_Needed", typeof(string));
                datas1.Columns.Add("Gender", typeof(string));
                datas1.Columns.Add("Exp", typeof(string));
                datas1.Columns.Add("Remark", typeof(string));
                try
                {
                    Lst.ForEach(d =>
                    {
                        Cols = d;
                    });

                    tbl.ForEach(drt =>
                    {
                        string[] Colst = drt.Split('$');
                        DataRow dr = datas1.NewRow();
                        //dr["Empid"] = Empid;
                        foreach (string strt in Colst)
                        {
                            string[] rwdata = strt.Split('~');
                            dr[rwdata[0]] = rwdata[1];
                        }
                        datas1.Rows.Add(dr);
                    });
                }
                catch (Exception ex)
                {
                    return base.BuildJson(false, 200, "Doesn't Match Excel Import Columns : Dev Issue", ex.Message.ToString());
                }

                DataColumn Col = datas1.Columns.Add("ImportStatus", System.Type.GetType("System.String"));
                Col.SetOrdinal(0);
                DataTable dt = imp.GetDTImport_FIH(datas1, "CheckImport_" + MenuId, "CD", userId, aprvLst, AppID, Cols);

                if (dt.Rows.Count > 0)
                {
                    List<GridProperty> GridPropertyList = new List<GridProperty>();
                    foreach (DataColumn drcol in dt.Columns)
                    {
                        GridProperty GridProperty = new GridProperty();
                        GridProperty.GridColHeader = drcol.ColumnName;
                        GridProperty.GridcssClass = "";
                        GridPropertyList.Add(GridProperty);
                    }
                    System.Web.Script.Serialization.JavaScriptSerializer serializer = new System.Web.Script.Serialization.JavaScriptSerializer();
                    serializer.MaxJsonLength = int.MaxValue;
                    string strJson = imp.GetJsonImport_FIH(datas1, "CheckImport_" + MenuId, "ID", userId, aprvLst, AppID, Cols, FormData);
                    retObj.Add(GridPropertyList);
                    retObj.Add(strJson);
                    retObj.Add("No");
                    retObj.Add(Session["NewPID"]);
                    return base.BuildJsonLarge(true, 200, "success", retObj);
                }
                else
                {
                    return base.BuildJson(false, 200, "Failed", "Error While CheckImport " + MenuId);
                }
            }
            catch (Exception ex)
            {
                return base.BuildJson(false, 200, "Error", ex.Message.ToString());
            }
        }


        public JsonResult PEntryUpload(string Empid, string MenuId, List<string> Lst, List<string> aprvLst, string AppID)
        {
            try
            {

                List<object> retObj = new List<object>();
                List<string> retError = new List<string>();
                List<string> FormData = new List<string>();
                string userId = Session["UserID"].ToString(); //TempData.Peek("UserID") as string;
                string FormDatas = Lst[0].ToString();
                string[] strValues = FormDatas.Split('~');
                string Cols = "";

                //DataSet datas1 = readXL(path);

                Import imp = new Import();
                DataTable DATAT = new DataTable();
                DATAT.TableName = "PO";
                DATAT.Columns.Add("PONumber", System.Type.GetType("System.String"));
                DATAT.Rows.Add(strValues[3].ToString());

                DataSet datas1 = new DataSet();
                datas1.Tables.Add(DATAT);
                //datas1.Tables[0].Columns.Add("PONumber", System.Type.GetType("System.String"));
                try
                {
                    Lst.ForEach(d =>
                    {
                        Cols = d;
                    });
                }
                catch (Exception ex)
                {
                    return base.BuildJson(false, 200, "Doesn't Match Excel Import Columns : Dev Issue", ex.Message.ToString());
                }

                DataColumn Col = datas1.Tables[0].Columns.Add("ImportStatus", System.Type.GetType("System.String"));
                Col.SetOrdinal(0);
                DataTable dt = imp.GetDTImport_FIH(datas1.Tables[0], "CheckImport_" + MenuId, "CD", userId, aprvLst, AppID, Cols);

                if (dt.Rows.Count > 0)
                {
                    List<GridProperty> GridPropertyList = new List<GridProperty>();
                    foreach (DataColumn drcol in dt.Columns)
                    {
                        GridProperty GridProperty = new GridProperty();
                        GridProperty.GridColHeader = drcol.ColumnName;
                        GridProperty.GridcssClass = "";
                        GridPropertyList.Add(GridProperty);
                    }
                    System.Web.Script.Serialization.JavaScriptSerializer serializer = new System.Web.Script.Serialization.JavaScriptSerializer();
                    serializer.MaxJsonLength = int.MaxValue;
                    string strJson = imp.GetJsonImport_FIH(datas1.Tables[0], "CheckImport_" + MenuId, "ID", userId, aprvLst, AppID, Cols, FormData);
                    retObj.Add(GridPropertyList);
                    retObj.Add(strJson);
                    retObj.Add("No");
                    retObj.Add(Session["NewPID"]);
                    return base.BuildJsonLarge(true, 200, "success", retObj);
                }
                else
                {
                    return base.BuildJson(false, 200, "Failed", "Error While CheckImport " + MenuId);
                }
            }
            catch (Exception ex)
            {
                return base.BuildJson(false, 200, "Error", ex.Message.ToString());
            }
        }

        public JsonResult GEntryUpload(string Empid, string MenuId, List<string> Lst, List<string> GLst, string AppID)
        {
            try
            {
                WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                MasterModel ms = new MasterModel(Session["UserID"].ToString());
                List<object> retObj = new List<object>();
                List<string> aprvLst = new List<string>();
                List<string> retError = new List<string>();
                List<string> FormData = new List<string>();
                string userId = Session["UserID"].ToString(); //TempData.Peek("UserID") as string;
                string FormDatas = Lst[0].ToString();
                string[] strValues = FormDatas.Split('~');
                string Cols = "";

                //Grid data

                DataTable Result = new DataTable();
                DataTable PIDList = new DataTable();
                PIDList.TableName = "PID";
                PIDList = ConvertListToDataTable(GLst);

                //select data

                Import imp = new Import();
                //DataTable DATAT = new DataTable();
                //DATAT.TableName = "GUpload";
                //DATAT.Rows.Add(strValues[3].ToString());


                //DataSet datas1 = new DataSet();
                //datas1.Tables.Add(DATAT);
                //datas1.Tables[0].Columns.Add("PONumber", System.Type.GetType("System.String"));
                try
                {
                    Lst.ForEach(d =>
                    {
                        Cols = d;
                    });
                }
                catch (Exception ex)
                {
                    return base.BuildJson(false, 200, "Doesn't Match Excel Import Columns : Dev Issue", ex.Message.ToString());
                }

                DataColumn Col = PIDList.Columns.Add("ImportStatus", System.Type.GetType("System.String"));
                Col.SetOrdinal(0);
                DataTable dt = imp.GetDTImport_FIH(PIDList, "CheckImport_" + MenuId, "CD", userId, aprvLst, AppID, Cols);

                if (dt.Rows.Count >= 0)
                {
                    List<GridProperty> GridPropertyList = new List<GridProperty>();
                    foreach (DataColumn drcol in dt.Columns)
                    {
                        GridProperty GridProperty = new GridProperty();
                        GridProperty.GridColHeader = drcol.ColumnName;
                        GridProperty.GridcssClass = "";
                        GridPropertyList.Add(GridProperty);
                    }
                    System.Web.Script.Serialization.JavaScriptSerializer serializer = new System.Web.Script.Serialization.JavaScriptSerializer();
                    serializer.MaxJsonLength = int.MaxValue;
                    //string strJson = imp.GetJsonImport_FIH(PIDList, "CheckImport_" + MenuId, "ID", userId, aprvLst, AppID, Cols, FormData);
                    string strJson = tf.GetJsonImport_FIH(PIDList, "CheckImport_" + MenuId, "ID", userId, Cols, AppID);
                    string S = ms.GetVehicleAllocationSMS(strJson, AppID);
                    retObj.Add(GridPropertyList);
                    retObj.Add(strJson);
                    retObj.Add("No");
                    retObj.Add(Session["NewPID"]);
                    return base.BuildJsonLarge(true, 200, "success", retObj);
                }
                else
                {
                    return base.BuildJson(false, 200, "Failed", "Error While CheckImport " + MenuId);
                }
            }
            catch (Exception ex)
            {
                return base.BuildJson(false, 200, "Error", ex.Message.ToString());
            }
        }

        public JsonResult MasEntryUpload(string Empid, string MenuId, List<string> Lst, string MASTBL)
        {
            try
            {

                List<object> retObj = new List<object>();
                List<string> retError = new List<string>();
                List<string> FormData = new List<string>();
                string userId = Session["UserID"].ToString(); //TempData.Peek("UserID") as string;
                string FormDatas = Lst[0].ToString();
                string[] strValues = FormDatas.Split('~');
                string Cols = "";
                Import imp = new Import();
                try
                {
                    Lst.ForEach(d =>
                    {
                        Cols = d;
                    });
                }
                catch (Exception ex)
                {
                    return base.BuildJson(false, 200, "Doesn't Match Import Columns : Dev Issue", ex.Message.ToString());
                }

                DataTable dt = imp.GetDTImport_MASTER("CheckImport_" + MenuId, "CD", userId, Cols, MASTBL);

                if (dt.Rows.Count > 0)
                {
                    List<GridProperty> GridPropertyList = new List<GridProperty>();
                    foreach (DataColumn drcol in dt.Columns)
                    {
                        GridProperty GridProperty = new GridProperty();
                        GridProperty.GridColHeader = drcol.ColumnName;
                        GridProperty.GridcssClass = "";
                        GridPropertyList.Add(GridProperty);
                    }
                    System.Web.Script.Serialization.JavaScriptSerializer serializer = new System.Web.Script.Serialization.JavaScriptSerializer();
                    serializer.MaxJsonLength = int.MaxValue;
                    string strJson = "Success";
                    retObj.Add(GridPropertyList);
                    retObj.Add(strJson);
                    return base.BuildJsonLarge(true, 200, "success", retObj);
                }
                else
                {
                    return base.BuildJson(false, 200, "Failed", "Error While CheckImport " + MenuId);
                }
            }
            catch (Exception ex)
            {
                return base.BuildJson(false, 200, "Error", ex.Message.ToString());
            }
        }

        public JsonResult CEntryUpload(List<string> tbl, string Empid, string MenuId, List<string> Lst, List<string> aprvLst, string AppID)
        {
            try
            {
                WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
                TeamplateFacade.TeamplateFacade TW = new TeamplateFacade.TeamplateFacade();
               // TeamplateFacade.TeamplateFacadeSoapClient TW = new TeamplateFacade.TeamplateFacadeSoapClient();

                List<object> retObj = new List<object>();
                List<string> retError = new List<string>();
                List<string> FormData = new List<string>();
                string userId = Session["UserID"].ToString(); //TempData.Peek("UserID") as string;
                string FormDatas = Lst[0].ToString();
                string[] strValues = FormDatas.Split('~');
                string Cols = "";

                Import imp = new Import();

                DataTable datas1 = new DataTable();
                datas1.TableName = "Master";
                datas1.Columns.Add("PID", System.Type.GetType("System.String"));
                datas1.Columns.Add("ApplicationType", System.Type.GetType("System.String"));
                datas1.Columns.Add("CDate", System.Type.GetType("System.String"));
                datas1.Columns.Add("CancellationReason_TB", System.Type.GetType("System.String"));
                try
                {
                    Lst.ForEach(d =>
                    {
                        Cols = d;
                    });

                    tbl.ForEach(drt =>
                    {
                        string[] Colst = drt.Split('$');
                        DataRow dr = datas1.NewRow();
                        //dr["Empid"] = Empid;
                        foreach (string strt in Colst)
                        {
                            string[] rwdata = strt.Split('~');
                            dr[rwdata[0]] = rwdata[1];
                        }
                        datas1.Rows.Add(dr);
                    });
                }
                catch (Exception ex)
                {
                    return base.BuildJson(false, 200, "Doesn't Match Excel Import Columns : Dev Issue", ex.Message.ToString());
                }

                DataColumn Col = datas1.Columns.Add("ImportStatus", System.Type.GetType("System.String"));
                Col.SetOrdinal(0);
                DataTable dt = imp.GetDTImport_FIH(datas1, "CheckImport_" + MenuId, "CD", userId, aprvLst, AppID, Cols);

                if (dt.Rows.Count > 0)
                {
                    dt = imp.GetDTImport_FIH(datas1, "CheckImport_" + MenuId, "ID", userId, aprvLst, AppID, Cols);
                    retObj.Add("PID");
                    bool ac = true;

                    object[] TIDs = TW.GetNextTaskIDList(Convert.ToInt32(datas1.Rows[0]["PID"].ToString()));
                    if (TIDs != null || TIDs.Length != 0)
                    {
                        ac = TW.SetTaskStatus(Convert.ToInt32(datas1.Rows[0]["PID"].ToString()), Convert.ToInt32(TIDs[0]), "InActive");
                    }

                    string msgs = wf.Sendsms(dt.Rows[0]["ContactNo"].ToString(), dt.Rows[0]["Msg"].ToString());


                    return base.BuildJsonLarge(true, 200, "success", retObj);
                }
                else
                {
                    return base.BuildJson(false, 200, "Failed", "Error While CheckImport " + MenuId);
                }
            }
            catch (Exception ex)
            {
                return base.BuildJson(false, 200, "Error", ex.Message.ToString());
            }
        }

        public JsonResult NEntryUpload(List<string> tbl, string Empid, string MenuId, List<string> Lst, List<string> aprvLst, string AppID)
        {
            try
            {

                List<object> retObj = new List<object>();
                List<string> retError = new List<string>();
                List<string> FormData = new List<string>();
                string userId = Session["UserID"].ToString(); //TempData.Peek("UserID") as string;
                string FormDatas = Lst[0].ToString();
                string[] strValues = FormDatas.Split('~');
                string Cols = "";

                //DataSet datas1 = readXL(path);

                Import imp = new Import();
                //DataTable DATAT = new DataTable();
                //DATAT.TableName = "Master";
                //DATAT.Columns.Add("Position", System.Type.GetType("System.String"));
                //DATAT.Columns.Add("EmpID", System.Type.GetType("System.String"));
                //DATAT.Columns.Add("EmpName", System.Type.GetType("System.String"));
                //DATAT.Columns.Add("Score", System.Type.GetType("System.String"));
                //DATAT.Rows.Add("");


                DataTable datas1 = new DataTable();
                datas1.TableName = "Master";
                datas1.Columns.Add("SNo", System.Type.GetType("System.String"));
                datas1.Columns.Add("Position", System.Type.GetType("System.String"));
                datas1.Columns.Add("EmployeeID_TB", System.Type.GetType("System.String"));
                datas1.Columns.Add("EmployeeName_TB", System.Type.GetType("System.String"));
                datas1.Columns.Add("Department_TB", System.Type.GetType("System.String"));
                datas1.Columns.Add("Contribution_TB", System.Type.GetType("System.String"));
                datas1.Columns.Add("Score", System.Type.GetType("System.String"));
                try
                {
                    Lst.ForEach(d =>
                    {
                        Cols = d;
                    });

                    tbl.ForEach(drt =>
                    {
                        string[] Colst = drt.Split('$');
                        DataRow dr = datas1.NewRow();
                        //dr["Empid"] = Empid;
                        foreach (string strt in Colst)
                        {
                            string[] rwdata = strt.Split('~');
                            dr[rwdata[0]] = rwdata[1];
                        }
                        datas1.Rows.Add(dr);
                    });
                }
                catch (Exception ex)
                {
                    return base.BuildJson(false, 200, "Doesn't Match Excel Import Columns : Dev Issue", ex.Message.ToString());
                }

                DataColumn Col = datas1.Columns.Add("ImportStatus", System.Type.GetType("System.String"));
                Col.SetOrdinal(0);
                DataTable dt = imp.GetDTImport_FIH(datas1, "CheckImport_" + MenuId, "CD", userId, aprvLst, AppID, Cols);

                if (dt.Rows.Count > 0)
                {
                    List<GridProperty> GridPropertyList = new List<GridProperty>();
                    foreach (DataColumn drcol in dt.Columns)
                    {
                        GridProperty GridProperty = new GridProperty();
                        GridProperty.GridColHeader = drcol.ColumnName;
                        GridProperty.GridcssClass = "";
                        GridPropertyList.Add(GridProperty);
                    }
                    System.Web.Script.Serialization.JavaScriptSerializer serializer = new System.Web.Script.Serialization.JavaScriptSerializer();
                    serializer.MaxJsonLength = int.MaxValue;
                    string strJson = imp.GetJsonImport_FIH(datas1, "CheckImport_" + MenuId, "ID", userId, aprvLst, AppID, Cols, FormData);
                    retObj.Add(GridPropertyList);
                    retObj.Add(strJson);
                    retObj.Add("No");
                    retObj.Add(Session["NewPID"]);
                    return base.BuildJsonLarge(true, 200, "success", retObj);
                }
                else
                {
                    return base.BuildJson(false, 200, "Failed", "Error While CheckImport " + MenuId);
                }
            }
            catch (Exception ex)
            {
                return base.BuildJson(false, 200, "Error", ex.Message.ToString());
            }
        }

        public JsonResult ISEntryUpload(List<string> tbl, string Empid, string MenuId, List<string> Lst, List<string> aprvLst, string AppID)
        {
            try
            {

                List<object> retObj = new List<object>();
                List<string> retError = new List<string>();
                List<string> FormData = new List<string>();
                string userId = Session["UserID"].ToString(); //TempData.Peek("UserID") as string;
                string FormDatas = Lst[0].ToString();
                string[] strValues = FormDatas.Split('~');
                string Cols = "";

                //DataSet datas1 = readXL(path);

                Import imp = new Import();


                DataTable datas1 = new DataTable();
                datas1.TableName = "Master";
                datas1.Columns.Add("EmpID", System.Type.GetType("System.String"));
                datas1.Columns.Add("Model", System.Type.GetType("System.String"));
                datas1.Columns.Add("Variant", System.Type.GetType("System.String"));
                datas1.Columns.Add("UnitPrice", System.Type.GetType("System.String"));
                datas1.Columns.Add("AvailableQty", System.Type.GetType("System.String"));
                datas1.Columns.Add("ModelFreezeQty", System.Type.GetType("System.String"));
                datas1.Columns.Add("PurchasedQty", System.Type.GetType("System.String"));
                datas1.Columns.Add("InterestedQty_TB", System.Type.GetType("System.String"));
                datas1.Columns.Add("AllocatedQty_TB", System.Type.GetType("System.String"));
                datas1.Columns.Add("Amount", System.Type.GetType("System.String"));
                try
                {
                    Lst.ForEach(d =>
                    {
                        Cols = d;
                    });

                    tbl.ForEach(drt =>
                    {
                        string[] Colst = drt.Split('$');
                        DataRow dr = datas1.NewRow();
                        //dr["Empid"] = Empid;
                        foreach (string strt in Colst)
                        {
                            string[] rwdata = strt.Split('~');
                            dr[rwdata[0]] = rwdata[1];
                        }
                        datas1.Rows.Add(dr);
                    });
                }
                catch (Exception ex)
                {
                    return base.BuildJson(false, 200, "Doesn't Match Excel Import Columns : Dev Issue", ex.Message.ToString());
                }

                DataColumn Col = datas1.Columns.Add("ImportStatus", System.Type.GetType("System.String"));
                Col.SetOrdinal(0);
                DataTable dt = imp.GetDTImport_FIH(datas1, "CheckImport_" + MenuId, "CD", userId, aprvLst, AppID, Cols);

                if (dt.Rows.Count == 0)
                {
                    List<GridProperty> GridPropertyList = new List<GridProperty>();
                    foreach (DataColumn drcol in dt.Columns)
                    {
                        GridProperty GridProperty = new GridProperty();
                        GridProperty.GridColHeader = drcol.ColumnName;
                        GridProperty.GridcssClass = "";
                        GridPropertyList.Add(GridProperty);
                    }
                    System.Web.Script.Serialization.JavaScriptSerializer serializer = new System.Web.Script.Serialization.JavaScriptSerializer();
                    serializer.MaxJsonLength = int.MaxValue;
                    string strJson = imp.GetJsonImport_FIH(datas1, "CheckImport_" + MenuId, "ID", userId, aprvLst, AppID, Cols, FormData);
                    retObj.Add(GridPropertyList);
                    retObj.Add(strJson);
                    retObj.Add("No");
                    retObj.Add(Session["NewPID"]);
                    return base.BuildJsonLarge(true, 200, "success", retObj);
                }
                else
                {
                    return base.BuildJson(false, 200, "Check current available quantity", "Check");
                }
            }
            catch (Exception ex)
            {
                return base.BuildJson(false, 200, "Error", ex.Message.ToString());
            }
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

            return table;

        }

        private DataSet readXL(string sourceFile)
        {
            string strConn = ComValue.GetXLOldebConnection(sourceFile);
            DataSet datas = new DataSet();
            OleDbConnection conn;
            OleDbCommand cmd;
            conn = new OleDbConnection(strConn);
            conn.Open();
            DataTable Sheets = conn.GetOleDbSchemaTable(OleDbSchemaGuid.Tables, null);
            try
            {
                for (int i = 0; i < Sheets.Rows.Count; i++)
                {
                    string worksheets = Sheets.Rows[i]["TABLE_NAME"].ToString();
                    if (!worksheets.EndsWith("$") && !worksheets.EndsWith("$'"))
                        continue;
                    string sqlQuery = String.Format("SELECT * FROM [{0}]", worksheets);
                    Console.WriteLine(worksheets);
                    cmd = new OleDbCommand(sqlQuery, conn);
                    cmd.CommandType = CommandType.Text;
                    OleDbDataAdapter da = new OleDbDataAdapter(cmd);
                    DataTable dt = new DataTable();
                    da.Fill(dt);
                    dt.TableName = worksheets;
                    datas.Tables.Add(dt);
                    //var filteredRows = uploadDataTable.Rows.Cast<DataRow>().Where(
                    // row => row.ItemArray.Any(field => !(field is System.DBNull)));

                    //for (int x = 0; x < dt.Rows.Count; x++)
                    //{
                    //    string rowString = "";
                    //    for (int y = 0; y < dt.Columns.Count; y++)
                    //    {
                    //        rowString += "\"" + dt.Rows[x][y].ToString() + "\",";
                    //    }
                    //    Console.WriteLine(rowString);
                    //    //  wrtr.WriteLine(rowString);
                    //}
                }
            }
            catch (Exception ex)
            {

            }
            finally
            {
                if (conn.State == ConnectionState.Open)
                    conn.Close();
                conn.Dispose();

            }
            return datas;

        }


        private DataSet readXL(string sourceFile, DataTable customTable)
        {
            string strConn = ComValue.GetXLOldebConnection(sourceFile);
            DataSet datas = new DataSet();
            OleDbConnection conn;
            OleDbCommand cmd;
            conn = new OleDbConnection(strConn);
            conn.Open();
            DataTable Sheets = conn.GetOleDbSchemaTable(OleDbSchemaGuid.Tables, null);
            try
            {
                for (int i = 0; i < Sheets.Rows.Count; i++)
                {
                    string worksheets = Sheets.Rows[i]["TABLE_NAME"].ToString();
                    if (!worksheets.EndsWith("$") && !worksheets.EndsWith("$'"))
                        continue;
                    string sqlQuery = String.Format("SELECT * FROM [{0}]", worksheets);
                    Console.WriteLine(worksheets);
                    cmd = new OleDbCommand(sqlQuery, conn);
                    cmd.CommandType = CommandType.Text;
                    OleDbDataAdapter da = new OleDbDataAdapter(cmd);
                    // DataTable dt = new DataTable();


                    da.Fill(customTable);
                    customTable.TableName = worksheets;
                    datas.Tables.Add(customTable);
                    //var filteredRows = uploadDataTable.Rows.Cast<DataRow>().Where(
                    // row => row.ItemArray.Any(field => !(field is System.DBNull)));

                    //for (int x = 0; x < dt.Rows.Count; x++)
                    //{
                    //    string rowString = "";
                    //    for (int y = 0; y < dt.Columns.Count; y++)
                    //    {
                    //        rowString += "\"" + dt.Rows[x][y].ToString() + "\",";
                    //    }
                    //    Console.WriteLine(rowString);
                    //    //  wrtr.WriteLine(rowString);
                    //}
                }
            }
            catch (Exception ex)
            {

            }
            finally
            {
                if (conn.State == ConnectionState.Open)
                    conn.Close();
                conn.Dispose();

            }
            return datas;

        }


        #region"ePaymentSystem"


        public JsonResult ProcessImport_FIH(string MenuId, jsonXlImport xlImport, List<string> aprvLst, string AppID, string TableQuery, List<string> FormData)
        {
            try
            {
                MenuId = MenuId.Replace("#P_", "Excel_");
                string Action = string.Empty;
                if (MenuId.Contains("Excel_Modify"))
                {
                    string[] Data = MenuId.Split('&');
                    MenuId = Data[0].ToString();
                    Action = "&" + Data[1].ToString();
                }
                else
                {
                    Action = "";
                }
                List<object> retObj = new List<object>();
                List<string> retError = new List<string>();
                string userId = Session["UserID"].ToString(); //TempData.Peek("UserID") as string;
                var path = Path.Combine(Server.MapPath("~/ExcelImportData/" + userId + "/" + Convert.ToString(xlImport.fileId)), xlImport.fileName);


                //DataSet datas = readXL(path);

                //string _FileName = Path.GetFileName(xlImport.fileName);
                //string _path = Path.Combine(Server.MapPath("~/Content"), _FileName);
                //xlImport.SaveAs(_path);



                //DataTable table = new DataTable();

                //table.Columns.Add("MaterialCode/AssetNo", typeof(string));
                //table.Columns.Add("Description", typeof(string));
                //table.Columns.Add("Specification", typeof(string));
                //table.Columns.Add("Quantity", typeof(string));
                //table.Columns.Add("EstimatedUnitPrice", typeof(string));
                //table.Columns.Add("Unit", typeof(string));
                //table.Columns.Add("Remarks", typeof(string));



                //DataSet datas = readXL(path, table);
                //Need to check Is it correct template

                string ExcelTemplatePath = string.Empty;
                ExcelTemplatePath = Path.Combine(Server.MapPath("~/Content/ExcelTemplate"), MenuId + ".xlsx");
                DataSet ETdatas = readXL(ExcelTemplatePath);

                DataTable table = new DataTable();
                foreach (DataColumn dc in ETdatas.Tables[0].Columns)
                {
                    table.Columns.Add(dc.ColumnName, typeof(string));
                }
                DataSet datas = readXL(path, table);


                if (datas.Tables.Count > 0 && ETdatas.Tables.Count > 0)
                {
                    if (datas.Tables[0].Columns.Count == ETdatas.Tables[0].Columns.Count)
                    {
                        for (int col = 0; col < ETdatas.Tables[0].Columns.Count; col++)
                        {
                            if (ETdatas.Tables[0].Columns[col].ColumnName != datas.Tables[0].Columns[col].ColumnName)
                            {
                                return base.BuildJson(false, 200, "Excel Columns :" + Convert.ToString(col + 1) + "(" + datas.Tables[0].Columns[col].ColumnName + ") doesn't match. Please verify!!", "");
                            }
                        }
                    }
                    else
                    {
                        return base.BuildJson(false, 200, "Invalid Excel Template doesn't Match Columns count. Please verify!!", "");
                    }
                }

                Import imp = new Import();

                DataColumn Col = datas.Tables[0].Columns.Add("ImportStatus", System.Type.GetType("System.String"));
                Col.SetOrdinal(0);

                try
                {
                    FormData.ForEach(d =>
                    {
                        TableQuery = d;
                    });
                }
                catch (Exception ex)
                {
                    return base.BuildJson(false, 200, "Doesn't Match Excel Import Columns : Dev Issue", ex.Message.ToString());
                }



                DataTable dt = imp.GetDTImport_FIH(datas.Tables[0], "CheckImport_" + MenuId, "CD" + Action, userId, aprvLst, AppID, TableQuery);
                if (dt.Rows.Count > 0)
                {
                    List<GridProperty> GridPropertyList = new List<GridProperty>();
                    foreach (DataColumn drcol in dt.Columns)
                    {
                        GridProperty GridProperty = new GridProperty();
                        GridProperty.GridColHeader = drcol.ColumnName;
                        GridProperty.GridcssClass = "";
                        GridPropertyList.Add(GridProperty);
                    }
                    System.Web.Script.Serialization.JavaScriptSerializer serializer = new System.Web.Script.Serialization.JavaScriptSerializer();
                    serializer.MaxJsonLength = int.MaxValue;
                    string strJson = imp.GetJsonImport_FIH(datas.Tables[0], "CheckImport_" + MenuId, "CD" + Action, userId, aprvLst, AppID, TableQuery, FormData);
                    retObj.Add(GridPropertyList);
                    //object tt = new object();
                    //tt = strJson;  retObj.Add(dt);  //
                    retObj.Add(strJson);

                    if (dt.Rows.Count > 0)
                    {
                        DataRow[] foundRows = dt.Select("ImportStatus like  '%error%'");
                        if (foundRows.Length > 0)
                            retObj.Add("No"); //Submit Visable
                        else
                            retObj.Add("Yes"); //Submit Visable
                    }
                    else
                        retObj.Add("No"); //Submit Visable

                    if (MenuId == "Excel_InternalTransfer_WF")
                    {
                        retObj.Add("0");
                        MasterModel mas = new MasterModel(FormData[1].ToString());
                        string strAppID = mas.Get_AppID(AppID, FormData[1].ToString());
                        retObj.Add(strAppID);

                    }
                    else
                    {
                        retObj.Add(dt.Rows[0]["INRTotal"].ToString());
                        if (FormData.Count > 0)
                        {
                            string[] strValues = FormData[0].Split('~');
                            MasterModel mas = new MasterModel(Session["UserID"].ToString());
                            string strAppID = mas.Get_AppID(AppID, FormData[0].ToString());
                            retObj.Add(strAppID);
                        }
                    }
                    return base.BuildJsonLarge(true, 200, "success", retObj);
                }
                else
                {
                    return base.BuildJson(false, 200, "Failed", "Error While CheckImport " + MenuId);
                }
            }
            catch (Exception ex)
            {
                return base.BuildJson(false, 200, "Error", ex.Message.ToString());
            }
        }


        public JsonResult ePaymentEntryCheckData(string Empid, string MenuId, jsonXlImport xlImport, List<string> Lst, List<string> aprvLst, string AppID)
        {
            try
            {

                List<object> retObj = new List<object>();
                List<string> retError = new List<string>();
                string userId = Session["UserID"].ToString(); //TempData.Peek("UserID") as string;


                MenuId = MenuId.Replace("#P_", "Excel_");
                string Action = string.Empty;
                if (MenuId.Contains("Excel_Modify"))
                {
                    string[] Data = MenuId.Split('&');
                    MenuId = Data[0].ToString();
                    Action = "&" + Data[1].ToString();
                }
                else
                {
                    Action = "";
                }

                Import imp = new Import();

                string ExcelTemplatePath = string.Empty;
                ExcelTemplatePath = Path.Combine(Server.MapPath("~/Content/ExcelTemplate"), MenuId + ".xlsx");
                DataSet ETdatas = readXL(ExcelTemplatePath);

                DataTable datas = new DataTable();
                datas.TableName = "ExcelUpload";
                datas = ETdatas.Tables[0];

                try
                {
                    if (Lst != null)
                    {
                        Lst.ForEach(d =>
                        {
                            string[] Cols = d.Split('$');
                            DataRow dr = datas.NewRow();
                            dr["Empid"] = Empid;
                            foreach (string str in Cols)
                            {
                                string[] rwdata = str.Split('~');
                                dr[rwdata[0]] = rwdata[1];
                            }
                            datas.Rows.Add(dr);

                        });
                    }
                }
                catch (Exception ex)
                {
                    return base.BuildJson(false, 200, "Doesn't Match Excel Import Columns : Dev Issue", ex.Message.ToString());
                }

                DataColumn Col = datas.Columns.Add("ImportStatus", System.Type.GetType("System.String"));
                Col.SetOrdinal(0);

                DataTable dt = imp.GetDTImport(datas, "CheckImport_" + MenuId, "CD", userId, aprvLst, AppID);
                if (dt.Rows.Count > 0)
                {
                    List<GridProperty> GridPropertyList = new List<GridProperty>();
                    foreach (DataColumn drcol in dt.Columns)
                    {
                        GridProperty GridProperty = new GridProperty();
                        GridProperty.GridColHeader = drcol.ColumnName;
                        GridProperty.GridcssClass = "";
                        GridPropertyList.Add(GridProperty);
                    }
                    System.Web.Script.Serialization.JavaScriptSerializer serializer = new System.Web.Script.Serialization.JavaScriptSerializer();
                    serializer.MaxJsonLength = int.MaxValue;
                    string strJson = imp.GetJsonImport(datas, "CheckImport_" + MenuId, "CD", userId, aprvLst, AppID);
                    retObj.Add(GridPropertyList);
                    retObj.Add(strJson);

                    if (dt.Rows.Count > 0)
                    {
                        DataRow[] foundRows = dt.Select("ImportStatus like  '%error%'");
                        if (foundRows.Length > 0)
                            retObj.Add("No"); //Submit Visable
                        else
                            retObj.Add("Yes"); //Submit Visable
                    }
                    else
                        retObj.Add("No"); //Submit Visable

                    return base.BuildJsonLarge(true, 200, "success", retObj);
                }
                else
                {
                    return base.BuildJson(false, 200, "Failed", "Error While CheckImport " + MenuId);
                }
            }
            catch (Exception ex)
            {
                return base.BuildJson(false, 200, "Error", ex.Message.ToString());
            }
        }

        public JsonResult ePaymentEntryUpload(string Empid, string MenuId, List<string> Lst, List<string> aprvLst, string AppID, jsonXlImport xlImport)
        {
            try
            {

                List<object> retObj = new List<object>();
                List<string> retError = new List<string>();
                List<string> FormData = new List<string>();
                string userId = Session["UserID"].ToString(); //TempData.Peek("UserID") as string;

                string Cols = "";
                var path = Path.Combine(Server.MapPath("~/ExcelImportData/" + userId + "/" + Convert.ToString(xlImport.fileId)), xlImport.fileName);

                DataSet datas1 = readXL(path);

                Import imp = new Import();
                string ExcelTemplatePath = string.Empty;
                ExcelTemplatePath = Path.Combine(Server.MapPath("~/Content/ExcelTemplate"), MenuId + ".xlsx");
                DataSet ETdatas = readXL(ExcelTemplatePath);
                DataTable datas = new DataTable();
                datas.TableName = "ExcelUpload";
                datas = ETdatas.Tables[0];
                DataColumn Col = datas1.Tables[0].Columns.Add("ImportStatus", System.Type.GetType("System.String"));
                Col.SetOrdinal(0);
                DataTable dt = imp.GetDTImport_FIH(datas1.Tables[0], "CheckImport_" + MenuId, "CD", userId, aprvLst, AppID, Cols);

                try
                {
                    Lst.ForEach(d =>
                    {
                        Cols = d;
                    });
                }
                catch (Exception ex)
                {
                    return base.BuildJson(false, 200, "Doesn't Match Excel Import Columns : Dev Issue", ex.Message.ToString());
                }

                if (dt.Rows.Count > 0)
                {
                    List<GridProperty> GridPropertyList = new List<GridProperty>();
                    foreach (DataColumn drcol in dt.Columns)
                    {
                        GridProperty GridProperty = new GridProperty();
                        GridProperty.GridColHeader = drcol.ColumnName;
                        GridProperty.GridcssClass = "";
                        GridPropertyList.Add(GridProperty);
                    }
                    System.Web.Script.Serialization.JavaScriptSerializer serializer = new System.Web.Script.Serialization.JavaScriptSerializer();
                    serializer.MaxJsonLength = int.MaxValue;
                    string strJson = imp.GetJsonImport_FIH(datas1.Tables[0], "CheckImport_" + MenuId, "ID", userId, aprvLst, AppID, Cols, FormData);
                    retObj.Add(GridPropertyList);
                    retObj.Add(strJson);
                    retObj.Add("No");
                    return base.BuildJsonLarge(true, 200, "success", retObj);
                }
                else
                {
                    return base.BuildJson(false, 200, "Failed", "Error While CheckImport " + MenuId);
                }
            }
            catch (Exception ex)
            {
                return base.BuildJson(false, 200, "Error", ex.Message.ToString());
            }
        }
        #region "PurchaseInfo"
        public JsonResult PInfoUpload(string Empid, string MenuId, List<string> Lst, List<string> aprvLst, string AppID, jsonXlImport xlImport)
        {
            try
            {
                string CType = null;
                if (Lst[0].ToString().IndexOf("Create") > 0)
                {
                    CType = "Create";
                }
                else if (Lst[0].ToString().IndexOf("Change") > 0)
                {
                    CType = "Change";
                }
                else if (Lst[0].ToString().IndexOf("Extn") > 0)
                {
                    CType = "Extn";
                }


                List<object> retObj = new List<object>();
                List<string> retError = new List<string>();
                List<string> FormData = new List<string>();
                string userId = Session["UserID"].ToString(); //TempData.Peek("UserID") as string;

                string Cols = "";
                var path = Path.Combine(Server.MapPath("~/ExcelImportData/" + userId + "/" + Convert.ToString(xlImport.fileId)), xlImport.fileName);

                //DataSet datas1 = readXL(path);

                Import imp = new Import();
                string ExcelTemplatePath = string.Empty;

                if (CType == "Create")
                {

                    ExcelTemplatePath = Path.Combine(Server.MapPath("~/Content/ExcelTemplate"), MenuId + ".xlsx");
                }
                else if (CType == "Change" || CType == "Extn")
                {
                    ExcelTemplatePath = Path.Combine(Server.MapPath("~/Content/ExcelTemplate"), "Excel_PurchaseInfoChange_WF" + ".xlsx");
                }

                DataSet ETdatas = readXL(ExcelTemplatePath);
                DataTable datas = new DataTable();
                datas.TableName = "ExcelUpload";
                datas = ETdatas.Tables[0];


                DataTable table = new DataTable();
                foreach (DataColumn dc in ETdatas.Tables[0].Columns)
                {
                    table.Columns.Add(dc.ColumnName, typeof(string));
                }
                DataSet datas1 = readXL(path, table);

                DataColumn Col = datas1.Tables[0].Columns.Add("ImportStatus", System.Type.GetType("System.String"));
                Col.SetOrdinal(0);
                DataTable dt = null;
                if (CType == "Create")
                {
                    dt = imp.GetDTImport_FIH(datas1.Tables[0], "CheckImport_" + MenuId, "CD", userId, aprvLst, AppID, Cols);
                }
                else if (CType == "Change" || CType == "Extn")
                {
                    dt = imp.GetDTImport_FIH(datas1.Tables[0], "CheckImport_" + "Excel_PurchaseInfoChange_WF", "CD", userId, aprvLst, AppID, Cols);

                }
                try
                {
                    Lst.ForEach(d =>
                    {
                        Cols = d;
                    });
                }
                catch (Exception ex)
                {
                    return base.BuildJson(false, 200, "Doesn't Match Excel Import Columns : Dev Issue", ex.Message.ToString());
                }

                if (dt.Rows.Count > 0)
                {
                    List<GridProperty> GridPropertyList = new List<GridProperty>();
                    foreach (DataColumn drcol in dt.Columns)
                    {
                        GridProperty GridProperty = new GridProperty();
                        GridProperty.GridColHeader = drcol.ColumnName;
                        GridProperty.GridcssClass = "";
                        GridPropertyList.Add(GridProperty);
                    }
                    System.Web.Script.Serialization.JavaScriptSerializer serializer = new System.Web.Script.Serialization.JavaScriptSerializer();
                    serializer.MaxJsonLength = int.MaxValue;
                    string strJson = null;
                    if (CType == "Create")
                    {
                        strJson = imp.GetJsonImport_FIH(datas1.Tables[0], "CheckImport_" + MenuId, "ID", userId, aprvLst, AppID, Cols, FormData);
                    }
                    else if (CType == "Change" || CType == "Extn")
                    {
                        strJson = imp.GetJsonImport_FIH(datas1.Tables[0], "CheckImport_" + "Excel_PurchaseInfoChange_WF", "ID", userId, aprvLst, AppID, Cols, FormData);
                    }
                    retObj.Add(GridPropertyList);
                    retObj.Add(strJson);
                    retObj.Add("No");
                    retObj.Add(Session["NewPID"]);
                    return base.BuildJsonLarge(true, 200, "success", retObj);
                }
                else
                {
                    return base.BuildJson(false, 200, "Failed", "Error While CheckImport " + MenuId);
                }
            }
            catch (Exception ex)
            {
                return base.BuildJson(false, 200, "Error", ex.Message.ToString());
            }
        }

        public JsonResult PurchaseInfoUpload(string MenuId, jsonXlImport xlImport, List<string> aprvLst, string AppID, string TableQuery, List<string> FormData)
        {
            try
            {

                string CType = string.Empty;
                if (FormData[0].ToString().IndexOf("Create") > 0)
                {
                    CType = "Create";
                }
                else if (FormData[0].ToString().IndexOf("Change") > 0)
                {
                    CType = "Change";
                }
                else if (FormData[0].ToString().IndexOf("Extn") > 0)
                {
                    CType = "Extn";
                }



                MenuId = MenuId.Replace("#P_", "Excel_");
                string Action = string.Empty;
                if (MenuId.Contains("Excel_Modify"))
                {
                    string[] Data = MenuId.Split('&');
                    MenuId = Data[0].ToString();
                    Action = "&" + Data[1].ToString();
                }
                else
                {
                    Action = "";
                }
                List<object> retObj = new List<object>();
                List<string> retError = new List<string>();
                string userId = Session["UserID"].ToString(); //TempData.Peek("UserID") as string;
                var path = Path.Combine(Server.MapPath("~/ExcelImportData/" + userId + "/" + Convert.ToString(xlImport.fileId)), xlImport.fileName);
                string ExcelTemplatePath = string.Empty;
                if (CType == "Create")
                {
                    ExcelTemplatePath = Path.Combine(Server.MapPath("~/Content/ExcelTemplate"), MenuId + ".xlsx");
                }
                else if (CType == "Change" || CType == "Extn")
                {
                    ExcelTemplatePath = Path.Combine(Server.MapPath("~/Content/ExcelTemplate"), "Excel_PurchaseInfoChange_WF" + ".xlsx");
                }

                DataSet ETdatas = readXL(ExcelTemplatePath);

                DataTable table = new DataTable();
                foreach (DataColumn dc in ETdatas.Tables[0].Columns)
                {
                    table.Columns.Add(dc.ColumnName, typeof(string));
                }
                DataSet datas = readXL(path, table);


                if (datas.Tables.Count > 0 && ETdatas.Tables.Count > 0)
                {
                    if (datas.Tables[0].Columns.Count == ETdatas.Tables[0].Columns.Count)
                    {
                        for (int col = 0; col < ETdatas.Tables[0].Columns.Count; col++)
                        {
                            if (ETdatas.Tables[0].Columns[col].ColumnName != datas.Tables[0].Columns[col].ColumnName)
                            {
                                return base.BuildJson(false, 200, "Excel Columns :" + Convert.ToString(col + 1) + "(" + datas.Tables[0].Columns[col].ColumnName + ") doesn't match. Please verify!!", "");
                            }
                        }
                    }
                    else
                    {
                        return base.BuildJson(false, 200, "Invalid Excel Template doesn't Match Columns count. Please verify!!", "");
                    }
                }

                Import imp = new Import();

                DataColumn Col = datas.Tables[0].Columns.Add("ImportStatus", System.Type.GetType("System.String"));
                Col.SetOrdinal(0);

                try
                {
                    FormData.ForEach(d =>
                    {
                        TableQuery = d;
                    });
                }
                catch (Exception ex)
                {
                    return base.BuildJson(false, 200, "Doesn't Match Excel Import Columns : Dev Issue", ex.Message.ToString());
                }
                DataTable dt = null;
                if (CType == "Create")
                {

                    dt = imp.GetDTImport_PInfo(datas.Tables[0], "CheckImport_" + MenuId, "CD" + Action, userId, aprvLst, AppID, TableQuery);
                }
                else if (CType == "Change" || CType == "Extn")
                {
                    dt = imp.GetDTImport_PInfo(datas.Tables[0], "CheckImport_" + "Excel_PurchaseInfoChange_WF", "CD" + Action, userId, aprvLst, AppID, TableQuery);
                }

                if (dt.Rows.Count > 0)
                {
                    List<GridProperty> GridPropertyList = new List<GridProperty>();
                    foreach (DataColumn drcol in dt.Columns)
                    {
                        GridProperty GridProperty = new GridProperty();
                        GridProperty.GridColHeader = drcol.ColumnName;
                        GridProperty.GridcssClass = "";
                        GridPropertyList.Add(GridProperty);
                    }
                    System.Web.Script.Serialization.JavaScriptSerializer serializer = new System.Web.Script.Serialization.JavaScriptSerializer();
                    serializer.MaxJsonLength = maxValue;
                    string strJson = null;
                    if (CType == "Create")
                    {
                        strJson = imp.GetJsonImport_PInfo(datas.Tables[0], "CheckImport_" + MenuId, "CD" + Action, userId, aprvLst, AppID, TableQuery, FormData);
                    }
                    else if (CType == "Change" || CType == "Extn")
                    {
                        strJson = imp.GetJsonImport_PInfo(datas.Tables[0], "CheckImport_" + "Excel_PurchaseInfoChange_WF", "CD" + Action, userId, aprvLst, AppID, TableQuery, FormData);
                    }
                    retObj.Add(GridPropertyList);
                    //object tt = new object();
                    //tt = strJson;  retObj.Add(dt);  //
                    retObj.Add(strJson);

                    if (dt.Rows.Count > 0)
                    {
                        DataRow[] foundRows = dt.Select("ImportStatus like  '%error%'");
                        if (foundRows.Length > 0)
                            retObj.Add("No"); //Submit Visable
                        else
                            retObj.Add("Yes"); //Submit Visable
                    }
                    else
                        retObj.Add("No"); //Submit Visable

                    if (MenuId == "Excel_CreateRFC")
                    {
                        retObj.Add("0");
                        MasterModel mas = new MasterModel(FormData[1].ToString());
                        string strAppID = mas.Get_AppID(AppID, FormData[1].ToString());
                        retObj.Add(strAppID);

                    }
                    else
                    {
                        //retObj.Add(dt.Rows[0]["INRTotal"].ToString());
                        if (FormData.Count > 0)
                        {
                            string[] strValues = FormData[0].Split('~');
                            MasterModel mas = new MasterModel(Session["UserID"].ToString());
                            string strAppID = mas.Get_AppID(AppID, FormData[0].ToString());
                            retObj.Add(strAppID);
                        }
                    }
                    return base.BuildJsonLarge(true, 200, "success", retObj);
                }
                else
                {
                    return base.BuildJson(false, 200, "Failed", "Error While CheckImport " + MenuId);
                }
            }
            catch (Exception ex)
            {
                return base.BuildJson(false, 200, "Error", ex.Message.ToString());
            }
        }
        #endregion
        public JsonResult ePurchaseEntryUpload(string Empid, string MenuId, List<string> Lst, List<string> aprvLst, string AppID, jsonXlImport xlImport)
        {
            try
            {

                List<object> retObj = new List<object>();
                List<string> retError = new List<string>();
                List<string> FormData = new List<string>();
                string userId = Session["UserID"].ToString(); //TempData.Peek("UserID") as string;

                string Cols = "";
                var path = Path.Combine(Server.MapPath("~/ExcelImportData/" + userId + "/" + Convert.ToString(xlImport.fileId)), xlImport.fileName);

                //DataSet datas1 = readXL(path);

                Import imp = new Import();
                string ExcelTemplatePath = string.Empty;
                ExcelTemplatePath = Path.Combine(Server.MapPath("~/Content/ExcelTemplate"), MenuId + ".xlsx");


                DataSet ETdatas = readXL(ExcelTemplatePath);
                DataTable datas = new DataTable();
                datas.TableName = "ExcelUpload";
                datas = ETdatas.Tables[0];


                DataTable table = new DataTable();
                foreach (DataColumn dc in ETdatas.Tables[0].Columns)
                {
                    table.Columns.Add(dc.ColumnName, typeof(string));
                }
                DataSet datas1 = readXL(path, table);

                DataColumn Col = datas1.Tables[0].Columns.Add("ImportStatus", System.Type.GetType("System.String"));
                Col.SetOrdinal(0);
                DataTable dt = imp.GetDTImport_FIH(datas1.Tables[0], "CheckImport_" + MenuId, "CD", userId, aprvLst, AppID, Cols);

                try
                {
                    Lst.ForEach(d =>
                    {
                        Cols = d;
                    });
                }
                catch (Exception ex)
                {
                    return base.BuildJson(false, 200, "Doesn't Match Excel Import Columns : Dev Issue", ex.Message.ToString());
                }

                if (dt.Rows.Count > 0)
                {
                    List<GridProperty> GridPropertyList = new List<GridProperty>();
                    foreach (DataColumn drcol in dt.Columns)
                    {
                        GridProperty GridProperty = new GridProperty();
                        GridProperty.GridColHeader = drcol.ColumnName;
                        GridProperty.GridcssClass = "";
                        GridPropertyList.Add(GridProperty);
                    }
                    System.Web.Script.Serialization.JavaScriptSerializer serializer = new System.Web.Script.Serialization.JavaScriptSerializer();
                    serializer.MaxJsonLength = int.MaxValue;
                    string strJson = imp.GetJsonImport_FIH(datas1.Tables[0], "CheckImport_" + MenuId, "ID", userId, aprvLst, AppID, Cols, FormData);
                    retObj.Add(GridPropertyList);
                    retObj.Add(strJson);
                    retObj.Add("No");
                    retObj.Add(Session["NewPID"]);
                    return base.BuildJsonLarge(true, 200, "success", retObj);
                }
                else
                {
                    return base.BuildJson(false, 200, "Failed", "Error While CheckImport " + MenuId);
                }
            }
            catch (Exception ex)
            {
                return base.BuildJson(false, 200, "Error", ex.Message.ToString());
            }
        }

        public JsonResult InternalEntryUpload(string Empid, string MenuId, List<string> Lst, List<string> aprvLst, string AppID, jsonXlImport xlImport)
        {
            try
            {

                List<object> retObj = new List<object>();
                List<string> retError = new List<string>();
                List<string> FormData = new List<string>();
                string userId = Session["UserID"].ToString(); //TempData.Peek("UserID") as string;

                string Cols = "";
                var path = Path.Combine(Server.MapPath("~/ExcelImportData/" + userId + "/" + Convert.ToString(xlImport.fileId)), xlImport.fileName);

                //DataSet datas1 = readXL(path);

                Import imp = new Import();
                string ExcelTemplatePath = string.Empty;
                ExcelTemplatePath = Path.Combine(Server.MapPath("~/Content/ExcelTemplate"), MenuId + ".xlsx");


                DataSet ETdatas = readXL(ExcelTemplatePath);
                DataTable datas = new DataTable();
                datas.TableName = "ExcelUpload";
                datas = ETdatas.Tables[0];


                DataTable table = new DataTable();
                foreach (DataColumn dc in ETdatas.Tables[0].Columns)
                {
                    table.Columns.Add(dc.ColumnName, typeof(string));
                }
                DataSet datas1 = readXL(path, table);


                DataTable dtInter = datas1.Tables[0].Select("EmployeeID='" + Empid + "'").CopyToDataTable();
                dtInter.TableName = "ExcelUpload";//arul change


                DataColumn Col = dtInter.Columns.Add("ImportStatus", System.Type.GetType("System.String"));
                Col.SetOrdinal(0);
                DataTable dt = imp.GetDTImport_FIH(dtInter, "CheckImport_" + MenuId, "CD", userId, aprvLst, AppID, Cols);

                try
                {
                    Lst.ForEach(d =>
                    {
                        Cols = d;
                    });
                }
                catch (Exception ex)
                {
                    return base.BuildJson(false, 200, "Doesn't Match Excel Import Columns : Dev Issue", ex.Message.ToString());
                }

                if (dt.Rows.Count > 0)
                {
                    List<GridProperty> GridPropertyList = new List<GridProperty>();
                    foreach (DataColumn drcol in dt.Columns)
                    {
                        GridProperty GridProperty = new GridProperty();
                        GridProperty.GridColHeader = drcol.ColumnName;
                        GridProperty.GridcssClass = "";

                        GridPropertyList.Add(GridProperty);
                    }
                    System.Web.Script.Serialization.JavaScriptSerializer serializer = new System.Web.Script.Serialization.JavaScriptSerializer();
                    serializer.MaxJsonLength = int.MaxValue;
                    string strJson = imp.GetJsonImport_FIH(dtInter, "CheckImport_" + MenuId, "ID", userId, aprvLst, AppID, Cols, FormData);
                    retObj.Add(GridPropertyList);
                    retObj.Add(strJson);
                    retObj.Add("No");
                    retObj.Add(Session["NewPID"]);
                    return base.BuildJsonLarge(true, 200, "success", retObj);
                }
                else
                {
                    return base.BuildJson(false, 200, "Failed", "Error While CheckImport " + MenuId);
                }
            }
            catch (Exception ex)
            {
                return base.BuildJson(false, 200, "Error", ex.Message.ToString());
            }
        }
        #endregion
        #region "Employee Profile"
        public ActionResult GetDropdown(string Dropdown)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string res = Masmodel.GetJsonDropdownData(Dropdown);
            return BuidJsonResult(true, res);
        }

        public ActionResult GetEmpProfile()
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonData("SP_EmpProfile_Select", Session["UserID"].ToString());
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
        public ActionResult GetSelectedEmpProfile(string empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonData("SP_EmpProfile_Select", empid);
            // Session["UserID"] = strJson == "[]" ? Session["UserID"] : empid;
            return base.BuildJsonLarge(strJson == "[]" ? false : true, 200, Session["UserID"].ToString(), strJson);
        }
        public ActionResult SaveEmpProfile(string Tab, string Query)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            bool Jsonresult = Masmodel.SaveJsonData(Session["UserID"].ToString(), Tab, Query.TrimEnd(','));
            return base.BuidJsonResult(Jsonresult, "");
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
                    string EmpID = Request.Form[0];
                    string DocType = Request.Form[1];
                    if (fileContent != null && fileContent.ContentLength > 0)
                    {
                        if (DocType == "profile")
                        {
                            DocType = EmpID + "_" + DocType + ".jpg";
                        }
                        else
                        {
                            DocType = EmpID + "_" + DocType + ".pdf";
                        }
                        // get a stream
                        var stream = fileContent.InputStream;
                        // and optionally write the file to disk
                        var fileName = Path.GetFileName(file);
                        string DocPath = ConfigurationManager.AppSettings["DocumentUpload"].ToString();
                        var path = Path.Combine((DocPath + "\\" + EmpID), DocType);
                        if (!System.IO.Directory.Exists(Path.Combine(DocPath + "\\" + EmpID)))
                        {
                            System.IO.Directory.CreateDirectory(System.IO.Path.GetDirectoryName(path));
                        }
                        using (var fileStream = System.IO.File.Create(path))
                        {
                            stream.CopyTo(fileStream);
                        }

                        xlimport.fileName = fileName;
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

        #endregion

        #region "Document List"
        public ActionResult GetDocumentList(string EmpID)
        {
            return BuidJsonResult(true, DocumentList(EmpID));
        }

        public string DocumentList(string EmpID)
        {
            string userId = Session["UserID"].ToString(); //TempData.Peek("UserID") as string;
            List<object> retObj = new List<object>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<GridProperty> GridPropertyList = new List<GridProperty>();
            string DocPath = ConfigurationManager.AppSettings["DocumentUpload"].ToString();
            string HtmlCode = string.Empty;
            if (System.IO.Directory.Exists(DocPath + "\\" + EmpID))
            {
                HtmlCode = "<div><div class='' style='font-size:large;padding-left: 5%;'>";
                string FileList = string.Empty;
                string[] filePaths = Directory.GetFiles(DocPath + "\\" + EmpID);
                string filetype = string.Empty;
                foreach (string str in filePaths)
                {
                    if (Path.GetExtension(str).ToLower() == ".jpg" || Path.GetExtension(str).ToLower() == ".pdf")
                    {
                        if (str.Contains("profile"))
                        {
                            filetype = "image";
                        }
                        else
                        {
                            filetype = "pdf";
                        }
                        FileList = FileList + "<div><a id='" + Path.GetFileName(str) + "' href='javascript:void(0)' class='Docfile col-md-5'> <i class='icon fa fa-file-" + filetype + "-o' aria-hidden='true'></i> <span class='fontClassName'>" + System.Globalization.CultureInfo.CurrentCulture.TextInfo.ToTitleCase(Path.GetFileName(str.Replace(EmpID + "_", ""))) + " </span></a><a id='" + Path.GetFileName(str) + "' href='#' class='DocDeletefile'> <i class='icon fa fa-remove' aria-hidden='true'></i></a></div>";
                    }
                }
                HtmlCode = HtmlCode + FileList + "</div></div>";
            }
            return HtmlCode;

        }

        public ActionResult DownloadProfileData(string EmpID, string FileId)
        {
            string DocPath = ConfigurationManager.AppSettings["DocumentUpload"].ToString();
            string fullPath = string.Empty;
            if (!String.IsNullOrEmpty(EmpID) && !String.IsNullOrEmpty(FileId))
            {
                Session["EmpID_Download"] = EmpID;
                Session["FileId_Download"] = FileId;

                fullPath = Path.Combine((DocPath + "\\" + EmpID), FileId);
            }
            else
            {
                EmpID = Session["EmpID_Download"].ToString();
                FileId = Session["FileId_Download"].ToString();
                fullPath = Path.Combine((DocPath + "\\" + EmpID), FileId);
            }
            return File(fullPath, FileId.Contains("Profile") ? System.Web.MimeMapping.GetMimeMapping(FileId) : "application/pdf", FileId);

        }

        public ActionResult RemoveProfileData(string EmpID, string FileId)
        {
            string DocPath = ConfigurationManager.AppSettings["DocumentUpload"].ToString();
            string fullPath = string.Empty;
            fullPath = Path.Combine((DocPath + "\\" + EmpID), FileId);
            if (System.IO.File.Exists(fullPath))
            {
                System.IO.File.Delete(fullPath);
            }
            return BuidJsonResult(true, "");

        }

        #endregion

        #region "RTV EDCS"

        public DataTable GetEDCSMMLoc(DataTable DT)
        {

            List<string> retObj = new List<string>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataTable SAPDT = ClearApiCache_EDCSLoc(DT);
            return SAPDT;
        }


        public DataTable ClearApiCache_EDCSLoc(DataTable dt)
        {
            DataTable SAPBDT = new DataTable();
            try
            {

                MasterModel MasM = new MasterModel("");
                var webApiBase = (string)ConfigurationManager.AppSettings["WEBSocialAPIURL"];
                var apiPath = "api//EDCS//EDCSLocDownload";
                using (var client = new WebClient())
                {

                    for (int i = 0; i < dt.Rows.Count; i++)
                    {
                        var values = new NameValueCollection();

                        values["Plant"] = dt.Rows[i]["Plant"].ToString();
                        values["MaterialNo"] = dt.Rows[i]["PartNo"].ToString();
                        values["StrLoc"] = dt.Rows[i]["StorageLocation"].ToString();

                        var response = client.UploadValues(webApiBase + apiPath, values);
                        var responseString = Encoding.Default.GetString(response);
                        responseString = responseString.Substring(0, responseString.LastIndexOf("]") + 1);

                    }

                    return SAPBDT;

                }

            }
            catch (Exception ex)
            {

            }
            return SAPBDT;
        }

        public DataTable GetBOE(DataTable DT)
        {

            List<string> retObj = new List<string>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataTable SAPDT = ClearApiCache_BOE(DT);
            return SAPDT;
        }


        public DataTable ClearApiCache_BOE(DataTable dt)
        {
            DataTable SAPBDT = new DataTable();
            try
            {

                MasterModel MasM = new MasterModel("");
                var webApiBase = (string)ConfigurationManager.AppSettings["WEBSocialAPIURL"];
                var apiPath = "api//POBOE//POBOEDownload";
                using (var client = new WebClient())
                {

                    for (int i = 0; i < dt.Rows.Count; i++)
                    {
                        var values = new NameValueCollection();

                        values["BOENo"] = dt.Rows[i]["BOE"].ToString();
                        values["MaterialNo"] = dt.Rows[i]["PartNo"].ToString();

                        var response = client.UploadValues(webApiBase + apiPath, values);
                        var responseString = Encoding.Default.GetString(response);
                        responseString = responseString.Substring(0, responseString.LastIndexOf("]") + 1);

                    }

                    return SAPBDT;

                }

            }
            catch (Exception ex)
            {

            }
            return SAPBDT;
        }


        #endregion
        #region "P2P"

        public DataTable GetUpdateP2PUnitPrice(DataTable DT)
        {

            Session["DOCGUID"] = "";
            List<string> retObj = new List<string>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataTable SAPDT = ClearApiCache_P2PUnitPrice(DT);
            return SAPDT;
        }

        public ActionResult GetPostUpdateP2PUnitPrice(string PID)
        {
            Session["DOCGUID"] = ""; DataTable dt = new DataTable();
            List<string> retObj = new List<string>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            dt = Masmodel.GetData("SP_CheckP2PUnitPrice", "PID@" + PID);
            DataTable SAPDT = ClearApiCache_P2PUnitPrice(dt);
            retObj = Masmodel.GetJsonDataList("SP_GetPostingP2PUnitPrice", "PID@" + PID);
            return base.BuidJsonResult(true, retObj);
        }

        public DataTable ClearApiCache_P2PUnitPrice(DataTable dt)
        {
            DataTable SAPBDT = new DataTable();
            try
            {

                MasterModel MasM = new MasterModel("");
                var webApiBase = (string)ConfigurationManager.AppSettings["WEBSocialAPIURL"];
                var apiPath = "api//ExpenseUnitPrice//SAPExpenseUnitPriceNewDownload";
                using (var client = new WebClient())
                {

                    for (int i = 0; i < dt.Rows.Count; i++)
                    {
                        var values = new NameValueCollection();
                        //dt.Columns["Plant"].ToString();
                        values["Plant"] = dt.Rows[i]["IssuingPlant"].ToString();
                        values["MaterialNo"] = dt.Rows[i]["PartNo"].ToString();
                        values["strloc"] = dt.Rows[i]["IssuingStorageLocation"].ToString();

                        var response = client.UploadValues(webApiBase + apiPath, values);
                        var responseString = Encoding.Default.GetString(response);
                        responseString = responseString.Substring(0, responseString.LastIndexOf("]") + 1);
                        if (responseString != "")
                        {
                            SAPBDT = (DataTable)JsonConvert.DeserializeObject(responseString, (typeof(DataTable)));
                            SAPBDT.TableName = "SAPData";
                            SAPBDT = MasM.GetSaveListWithPara("CheckImport_Save_SAP_ExpenseUnitPrice", SAPBDT, "Upload", "");

                        }
                    }

                    for (int i = 0; i < dt.Rows.Count; i++)
                    {
                        var values = new NameValueCollection();
                        //dt.Columns["Plant"].ToString();
                        values["Plant"] = dt.Rows[i]["ReceivingPlant"].ToString();
                        values["MaterialNo"] = dt.Rows[i]["PartNo"].ToString();
                        values["strloc"] = dt.Rows[i]["ReceivingStorageLocation"].ToString();

                        var response = client.UploadValues(webApiBase + apiPath, values);
                        var responseString = Encoding.Default.GetString(response);
                        responseString = responseString.Substring(0, responseString.LastIndexOf("]") + 1);
                        if (responseString != "")
                        {
                            SAPBDT = (DataTable)JsonConvert.DeserializeObject(responseString, (typeof(DataTable)));
                            SAPBDT.TableName = "SAPData";
                            SAPBDT = MasM.GetSaveListWithPara("CheckImport_Save_SAP_ExpenseUnitPrice", SAPBDT, "Upload", "");

                        }
                    }

                    return SAPBDT;

                }

            }
            catch (Exception ex)
            {

            }
            return SAPBDT;
        }


        #endregion
        public string Convert_DT_Json(DataTable dt)
        {
            System.Web.Script.Serialization.JavaScriptSerializer serializer = new System.Web.Script.Serialization.JavaScriptSerializer();
            serializer.MaxJsonLength = int.MaxValue;
            List<Dictionary<string, object>> rows = new List<Dictionary<string, object>>();
            Dictionary<string, object> row;
            foreach (DataRow dr in dt.Rows)
            {
                row = new Dictionary<string, object>();
                foreach (DataColumn col in dt.Columns)
                {
                    row.Add(col.ColumnName, dr[col]);
                }
                rows.Add(row);
            }
            return serializer.Serialize(rows);
        }

        #region "Expense Forms"

        public DataTable GetUpdateEUnitPrice(DataTable DT, string compcode)
        {


            List<string> retObj = new List<string>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataTable SAPDT = ClearApiCache_EUnitPrice(DT, compcode);
            return SAPDT;
        }

        public ActionResult GetPostUpdateEUnitPrice(string PID)
        {
            DataTable dt = new DataTable();
            List<string> retObj = new List<string>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            dt = Masmodel.GetData("SP_CheckExpenseUnitPrice", "PID@" + PID);
            string compcode = dt.Rows[0][15].ToString();
            DataTable SAPDT = ClearApiCache_EUnitPrice(dt, compcode);
            retObj = Masmodel.GetJsonDataList("SP_GetPostingExpUnitPrice", "PID@" + PID);
            return base.BuidJsonResult(true, retObj);
        }

        public DataTable ClearApiCache_EUnitPrice(DataTable dt, string compcode)
        {
            DataTable SAPBDT = new DataTable();
            try
            {

                MasterModel MasM = new MasterModel("");
                var webApiBase = (string)ConfigurationManager.AppSettings["WEBSocialAPIURL"];
                var apiPath = "api//ExpenseUnitPrice//SAPExpenseUnitPriceNewDownload";
                using (var client = new WebClient())
                {

                    for (int i = 0; i < dt.Rows.Count; i++)
                    {
                        var values = new NameValueCollection();
                        //dt.Columns["Plant"].ToString();
                        values["Plant"] = dt.Rows[i]["Plant"].ToString();
                        values["MaterialNo"] = dt.Rows[i]["PartNo"].ToString();
                        values["strloc"] = dt.Rows[i]["StorageLocation"].ToString();
                        values["LegalEntity"] = compcode;

                        var response = client.UploadValues(webApiBase + apiPath, values);
                        var responseString = Encoding.Default.GetString(response);
                        responseString = responseString.Substring(0, responseString.LastIndexOf("]") + 1);
                        if (responseString != "")
                        {
                            SAPBDT = (DataTable)JsonConvert.DeserializeObject(responseString, (typeof(DataTable)));
                            SAPBDT.TableName = "SAPData";
                            SAPBDT = MasM.GetSaveListWithPara("CheckImport_Save_SAP_ExpenseUnitPrice", SAPBDT, "Upload", "");

                        }
                    }

                    return SAPBDT;

                }

            }
            catch (Exception ex)
            {

            }
            return SAPBDT;
        }

        public DataTable ClearApiCache_PInfo(DataTable dt, string TYPE)
        {
            DataTable SAPBDT = new DataTable();
            try
            {
                //var apiPath = "api//PurchaseInfo//SAPPurchaseInfoCreate";

                MasterModel MasM = new MasterModel("");
                var webApiBase = (string)ConfigurationManager.AppSettings["WEBSocialAPIURL"];
                string apiPath = null;

                using (var client = new WebClient())
                {
                    var values = new NameValueCollection();
                    //var sapValues = new NameValueCollection[dt.Rows.Count];
                    //List<object> rtn = new List<object>();
                    for (int i = 0; i < dt.Rows.Count; i++)
                    {


                        if (TYPE == "Create")
                        {
                            apiPath = "api//PurchaseInfo//SAPPurchaseInfoCreate";
                            values = SetCreateValue(dt.Rows[i]);

                        }
                        else if (TYPE == "Change" || TYPE == "Extn")
                        {
                            apiPath = "api//PurchaseInfo//SAPPurchaseInfoChange";
                            values = SetChangeValue(dt.Rows[i]);
                        }
                        // sapValues[i] = values;
                        var response = client.UploadValues(webApiBase + apiPath, values);
                        var responseString = Encoding.Default.GetString(response);
                        if (responseString != "")
                        {
                            SAPBDT = (DataTable)JsonConvert.DeserializeObject(responseString, (typeof(DataTable)));

                            DataColumn newColumn = new System.Data.DataColumn("PID", typeof(System.String));
                            newColumn.DefaultValue = dt.Rows[0]["PID"].ToString();
                            SAPBDT.Columns.Add(newColumn);
                            SAPBDT.TableName = "SAPData";

                            SAPBDT = MasM.GetSaveListWithPara("CheckImport_Save_SAP_ChangeInfo", SAPBDT, TYPE, "");
                        }
                    }
                }
            }
            catch (Exception ex)
            {

            }
            return SAPBDT;
        }



        #endregion

        #region "MM PriceInfo"

        public DataTable GetUpdateMMPrice(DataTable DT, string Status)
        {

            List<string> retObj = new List<string>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataTable SAPDT = ClearApiCache_RSMMPrice(DT, Status);
            //SAPDT = ClearApiCache_LFMMPrice(DT);
            return SAPDT;
        }


        public ActionResult GetPostUpdateMMPrice(string PID, string compcode)
        {
            DataTable dt = new DataTable();
            List<string> retObj = new List<string>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            dt = Masmodel.GetData("SP_CheckExpenseUnitPrice", "PID@" + PID);
            DataTable SAPDT = ClearApiCache_EUnitPrice(dt, compcode);
            retObj = Masmodel.GetJsonDataList("SP_GetPostingExpUnitPrice", "PID@" + PID);
            return base.BuidJsonResult(true, retObj);
        }

        public ActionResult GetPurchaseInfo(string PID, string TYPE)
        {
            DataTable dt = new DataTable();
            List<string> retObj = new List<string>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            dt = Masmodel.GetData("SP_CheckPurchaseInfo", "PID@" + PID + "~" + "TYPE@" + TYPE);
            DataTable SAPDT = ClearApiCache_PInfo(dt, TYPE);
            // retObj = Masmodel.GetJsonDataList("SP_GetPostingExpUnitPrice", "PID@" + PID);
            return base.BuidJsonResult(true, retObj);
        }

        public DataTable ClearApiCache_RSMMPrice(DataTable dt, string Status)
        {
            DataTable SAPBDT = new DataTable();

            try
            {

                MasterModel MasM = new MasterModel("");
                var webApiBase = (string)ConfigurationManager.AppSettings["WEBSocialAPIURL"];
                var apiPath = "api//MMInfoPrice//MMInfoPriceDownload";
                using (var client = new WebClient())
                {

                    for (int i = 0; i < dt.Rows.Count; i++)
                    {
                        var values = new NameValueCollection();
                        string Plant = string.Empty;
                        string VendorCode = string.Empty;
                        //dt.Columns["Plant"].ToString();
                        if (Status == "MM")
                        {
                            Plant = dt.Rows[i]["Plant"].ToString();
                        }
                        else
                        {
                            VendorCode = dt.Rows[i]["VendorCode"].ToString();
                        }
                        values["Plant"] = Plant;
                        values["MaterialNo"] = dt.Rows[i]["PartNo"].ToString();
                        values["VendorCode"] = VendorCode;
                        values["CompanyCode"] = dt.Rows[i]["CompanyCode"].ToString(); ;

                        var response = client.UploadValues(webApiBase + apiPath, values);
                        var responseString = Encoding.Default.GetString(response);
                        responseString = responseString.Substring(0, responseString.LastIndexOf("]") + 1);
                        //if (responseString != "")
                        //{
                        //    SAPBDT = (DataTable)JsonConvert.DeserializeObject(responseString, (typeof(DataTable)));
                        //    SAPBDT.TableName = "SAPData";
                        //    SAPBDT = MasM.GetSaveListWithPara("CheckImport_Save_SAP_MMInfoPrice", SAPBDT, "Upload", "");

                        //}
                    }

                    return SAPBDT;

                }

            }
            catch (Exception ex)
            {

            }
            return SAPBDT;
        }

        public class LFPRICE
        {
            public string Matnr { get; set; }
        }

        public DataTable ClearApiCache_LFMMPrice(DataTable dt)
        {
            DataTable SAPBDT = new DataTable();
            try
            {
                MasterModel MasM = new MasterModel("");
                string ResponseString = "";
                HttpWebResponse response = null;
                try
                {
                    var request = (HttpWebRequest)WebRequest.Create(ConfigurationManager.AppSettings["LFAPIURL"]);
                    request.Accept = "application/json"; //"application/xml";
                    request.Method = "POST";
                    for (int i = 0; i < dt.Rows.Count; i++)
                    {
                        LFPRICE obj = new LFPRICE() { Matnr = dt.Rows[i]["PartNo"].ToString() };

                        List<LFPRICE> objlist = new List<LFPRICE>();
                        objlist.Add(obj);

                        JavaScriptSerializer jss = new JavaScriptSerializer();
                        // serialize into json string
                        var myContent = jss.Serialize(objlist);

                        var data = Encoding.ASCII.GetBytes(myContent);

                        request.ContentType = "application/json";
                        request.ContentLength = data.Length;

                        using (var stream = request.GetRequestStream())
                        {
                            stream.Write(data, 0, data.Length);
                        }

                        response = (HttpWebResponse)request.GetResponse();

                        ResponseString = new StreamReader(response.GetResponseStream()).ReadToEnd();

                        if (ResponseString != "")
                        {
                            HeaderPrice res = new HeaderPrice();
                            SAPBDT = ConvertJsonToDatatable_Object(FixApiResponseString(ResponseString), res);
                            SAPBDT.TableName = "SAPData";
                            SAPBDT = MasM.GetSaveListWithPara("CheckImport_Save_LF_MMInfoPrice", SAPBDT, "Upload", "");
                        }
                    }

                }
                catch (WebException ex)
                {
                    if (ex.Status == WebExceptionStatus.ProtocolError)
                    {
                        response = (HttpWebResponse)ex.Response;
                        ResponseString = "Some error occured: " + response.StatusCode.ToString();
                    }
                    else
                    {
                        ResponseString = "Some error occured: " + ex.Status.ToString();
                    }
                }

            }
            catch (Exception ex)
            {

            }
            return SAPBDT;
        }

        public string FixApiResponseString(string input)
        {
            input = input.Replace("\\", string.Empty);
            input = input.Trim('"');
            return input;
        }
        public class HeaderPrice
        {
            public bool succeeded { get; set; }
            public string errors { get; set; }
            public List<MatnrPrice> MatnrPrice { get; set; }

        }

        public class MatnrPrice
        {

            public string KUNNR { get; set; }
            public string MATNR { get; set; }
            public string FLAG { get; set; }
            public string KBETR { get; set; }
            public string KPEIN { get; set; }
            public string WAERS { get; set; }
            public string MFRPN { get; set; }
            public string NORMT { get; set; }
            public string LIFNR { get; set; }
            public string NAME1 { get; set; }
            public string EBELN { get; set; }
            public string EBELP { get; set; }
            public string BEDAT { get; set; }
            public string MAKTX { get; set; }
            public string PLIFZ { get; set; }
            public string BSTMI { get; set; }
            public string BSTRF { get; set; }

        }

        public static DataTable ConvertJsonToDatatable(string jsonString)
        {
            var jsonLinq = JObject.Parse(jsonString);
            // Find the first array using Linq
            var linqArray = jsonLinq.Descendants().Where(x => x is JArray).First();
            var jsonArray = new JArray();
            foreach (JObject row in linqArray.Children<JObject>())
            {
                var createRow = new JObject();
                foreach (JProperty column in row.Properties())
                {
                    // Only include JValue types
                    if (column.Value is JValue)
                    {
                        createRow.Add(column.Name, column.Value);
                    }
                }
                jsonArray.Add(createRow);
            }
            return JsonConvert.DeserializeObject<DataTable>(jsonArray.ToString());
        }

        public static DataTable ConvertJsonToDatatable_Object(string jsonString, HeaderPrice res)
        {
            var settings = new JsonSerializerSettings
            {
                NullValueHandling = NullValueHandling.Ignore,
                MissingMemberHandling = MissingMemberHandling.Ignore
            };
            res = Newtonsoft.Json.JsonConvert.DeserializeObject<HeaderPrice>(jsonString, settings);
            var jsonLinq = JObject.Parse(jsonString);
            // Find the first array using Linq
            var linqArray = jsonLinq.Descendants().Where(x => x is JArray).First();
            var jsonArray = new JArray();
            foreach (JObject row in linqArray.Children<JObject>())
            {
                var createRow = new JObject();
                foreach (JProperty column in row.Properties())
                {
                    // Only include JValue types
                    if (column.Value is JValue)
                    {
                        createRow.Add(column.Name, column.Value);
                    }
                }
                jsonArray.Add(createRow);
            }
            return JsonConvert.DeserializeObject<DataTable>(jsonArray.ToString());
        }

        #endregion

        #region "GetAppID"
        public ActionResult GetAppID_Dynamic(string AppID, string strVal)
        {
            string strAppID = string.Empty;
            MasterModel mas = new MasterModel(Session["UserID"].ToString());
            strAppID = mas.Get_AppID(AppID, strVal);
            return BuidJsonResult(true, strAppID);
        }

        #endregion

        #region"Resignation"

        [HttpGet]
        public ActionResult RegDownloadDOC(string file, string PID)
        {


            string DocPath = "";

            if (PID == "Help" || Session["DowloadType"].ToString() == "Help")
            {

                DocPath = ConfigurationManager.AppSettings["HelpDocumentUpload"].ToString();
            }           
            else
            {

                DocPath = ConfigurationManager.AppSettings["RegDocumentUpload"].ToString();
            }
            
            


            //if (Session["FORM"].ToString().Equals("ResignationFormReqForm"))
            //{
            //    DocPath = ConfigurationManager.AppSettings["RegDocumentUpload"].ToString();
            //}

            //string DocPath = ConfigurationManager.AppSettings["FIHDocumentUpload"].ToString();
            string fullPath = string.Empty;
            if (!String.IsNullOrEmpty(file))
            {
                Session["DowloadPDF"] = file;
                Session["DowloadType"] = PID;
                fullPath = Path.Combine(DocPath, file);
            }
            else
            {
                file = Session["DowloadPDF"].ToString();
                fullPath = Path.Combine(DocPath, file);
            }
            return File(fullPath, "application/vnd.pdf", file);


        }

        public ActionResult GetEmpPhoto(string employeeid)
        {

            List<object> retObj = new List<object>();
            string DocPath = ConfigurationManager.AppSettings["DocumentUpload"].ToString();
            string ProfilePath = DocPath + "\\" + employeeid + "\\" + employeeid + "_profile.jpg";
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
            Session["EmpPhoto"] = String.Format("data:image/gif;base64,{0}", base64);
            retObj.Add(Session["EmpPhoto"].ToString());
            return BuidJsonResult(true, retObj);
        }

        public string EmpPhoto(string employeeid)
        {

            List<object> retObj = new List<object>();
            string DocPath = ConfigurationManager.AppSettings["DocumentUpload"].ToString();
            string ProfilePath = DocPath + "\\" + employeeid + "\\" + employeeid + "_profile.jpg";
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
            //Session["EmpPhoto"] = String.Format("data:image/gif;base64,{0}", base64);

            return "http:" + ProfilePath.ToString();
        }

        public ActionResult GetEmployeeResgnation_Form(string userId)
        {
            List<object> retObj = new List<object>();
            MasterModel mas = new MasterModel(Session["UserID"].ToString());

            if (!String.IsNullOrEmpty(userId))
            {
                Session["DowloadPDFUserID"] = userId;

            }

            //DataTable dt1 = mas.GetData("proc_DORMPMSCLService", "Empid@" +"");
            DataSet ds = mas.GetDataSet("GetEmployeeResginationForm", "Empid@" + Session["DowloadPDFUserID"].ToString());
            //MasterController mc = new MasterController();
            //var Jsondata = mc.Convert_DT_Json(ds.Tables[0]);
            //var Jsondata1 = mc.Convert_DT_Json(ds.Tables[1]);
            ////var Jsondata = GetJsonPIDList(userId, "GetAppPIDMap_N", "Inbox", Convert.ToInt32(appId));
            //retObj.Add(Jsondata);
            //retObj.Add(Jsondata1);

            try
            {

                //string imagePath = @"E:\DEV HRMS\Res\Timeoffice\TOMS\admin-lte\img\001.jpg";
                LocalReport LocalReport = new LocalReport();
                string rPath = Path.GetDirectoryName(new System.Uri(System.Reflection.Assembly.GetExecutingAssembly().CodeBase).LocalPath) + "\\Views\\Report\\ResignationReport.rdlc";

                string from = ConfigurationManager.AppSettings["Photofrom"].ToString();

                from = from.Replace("RSxxxx", Session["DowloadPDFUserID"].ToString());
                from = from.Replace("RSxxxx", Session["DowloadPDFUserID"].ToString());

                string to = ConfigurationManager.AppSettings["PhotoTo"].ToString();
                try
                {
                    System.IO.File.Copy(from, to + Session["DowloadPDFUserID"].ToString() + ".jpg", true);

                    using (StreamReader rdlcSR = new StreamReader(rPath))
                    {
                        LocalReport.LoadReportDefinition(rdlcSR);
                        LocalReport.EnableExternalImages = true;
                        string imagePath = new Uri(Server.MapPath("~/Content/ImageTemp/" + Session["DowloadPDFUserID"].ToString() + ".jpg")).AbsoluteUri; //EmpPhoto(Session["DowloadPDFUserID"].ToString()); new Uri(Server.MapPath("~/admin-lte/img/001.jpg")).AbsoluteUri;

                        ReportParameter parameter = new ReportParameter("Photo", imagePath);
                        LocalReport.SetParameters(parameter);
                        LocalReport.Refresh();
                    }



                    int i = 1;
                    foreach (DataTable dt in ds.Tables)
                    {
                        //if (i <= 3)
                        //{
                        ReportDataSource datasourceSummary = new ReportDataSource();
                        datasourceSummary.Name = "Dt" + i.ToString();
                        datasourceSummary.Value = (object)dt;
                        LocalReport.DataSources.Add(datasourceSummary);
                        //}

                        i++;

                    }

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

                    filename = string.Format("{0}.{1}", "Resignation - " + Session["DowloadPDFUserID"].ToString() + "", "pdf");
                    Response.ClearHeaders();
                    Response.Clear();
                    Response.AddHeader("Content-Disposition", "attachment;filename=" + filename);
                    Response.ContentType = mimeType;
                    Response.BinaryWrite(bytes);
                    Response.Flush();
                    Response.End();
                    LocalReport.Dispose();
                    System.IO.File.Delete(to + Session["DowloadPDFUserID"].ToString() + ".jpg");
                }
                catch (System.IO.FileNotFoundException r)
                {
                    Console.WriteLine(r); // Write error
                }


            }
            catch (Exception ex)
            {

            }

            return BuidJsonResult(true, Response);
        }


        public ActionResult GetVMFQueryReport(string userId)
        {
            try
            {
                //if (!String.IsNullOrEmpty(PID))
                //{
                //    Session["DowloadPID"] = PID;
                //}
                //else
                //{
                //    PID = Session["DowloadPID"].ToString();
                //}
                MasterModel mas = new MasterModel(Session["UserID"].ToString());
                DataSet ds = mas.GetDataSet("GetEmployeeResginationForm", "Empid@" + userId);

                LocalReport LocalReport = new LocalReport();
                //ReportDataSource datasourceSummary = new ReportDataSource();
                string rPath = Path.GetDirectoryName(new System.Uri(System.Reflection.Assembly.GetExecutingAssembly().CodeBase).LocalPath) + "\\Views\\Report\\ResignationForm.rdlc";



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
                    i = 4;
                }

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
            }
            catch (Exception ex)
            {

            }
            return BuidJsonResult(true, Response);


        }



        #endregion

      

        #region"HouseKeeping"

        public JsonResult SingleEntryCheckData_Common(string Empid, string MenuId, List<string> Lst, List<string> aprvLst, string AppID)
        {
            try

            {

                List<object> retObj = new List<object>();
                List<string> retError = new List<string>();
                string userId = Session["UserID"].ToString(); //TempData.Peek("UserID") as string;


                Import imp = new Import();

                string ExcelTemplatePath = string.Empty;
                ExcelTemplatePath = Path.Combine(Server.MapPath("~/Content/ExcelTemplate"), MenuId + ".xlsx");
                DataSet ETdatas = readXL(ExcelTemplatePath);

                DataTable datas = new DataTable();
                datas.TableName = "ExcelUpload";
                foreach (DataColumn dc in ETdatas.Tables[0].Columns)
                {
                    datas.Columns.Add(dc.ColumnName, typeof(string));
                }
         
                try
                {
                    Lst.ForEach(d =>
                    {
                        string[] Cols = d.Split('$');
                        DataRow dr = datas.NewRow();                        
                        foreach (string str in Cols)
                        {
                            string[] rwdata = str.Split('~');
                            dr[rwdata[0]] = rwdata[1];
                        }
                        datas.Rows.Add(dr);                        
                    });
                }
                catch (Exception ex)
                {
                    return base.BuildJson(false, 200, "Doesn't Match Excel Import Columns : Dev Issue", ex.Message.ToString());
                }

                DataColumn Col = datas.Columns.Add("ImportStatus", System.Type.GetType("System.String"));
                Col.SetOrdinal(0);

                  DataTable dt = imp.GetDTImport(datas, "CheckImport_" + MenuId, "CD", userId, aprvLst, AppID);
                if (dt.Rows.Count > 0)
                {
                    List<GridProperty> GridPropertyList = new List<GridProperty>();
                    foreach (DataColumn drcol in dt.Columns)
                    {
                        GridProperty GridProperty = new GridProperty();
                        GridProperty.GridColHeader = drcol.ColumnName;
                        GridProperty.GridcssClass = "";
                        GridPropertyList.Add(GridProperty);
                    }
                    //System.Web.Script.Serialization.JavaScriptSerializer serializer = new System.Web.Script.Serialization.JavaScriptSerializer();
                    //serializer.MaxJsonLength = int.MaxValue;
                    //string strJson = imp.GetJsonImport(datas, "CheckImport_" + MenuId, "CD", userId, aprvLst, AppID);
                    string strJson = Convert_DT_Json(dt);
                    retObj.Add(GridPropertyList);
                    //object tt = new object();
                    //tt = strJson;  retObj.Add(dt);  //
                    retObj.Add(strJson);

                    if (dt.Rows.Count > 0)
                    {
                        DataRow[] foundRows = dt.Select("ImportStatus like  '%error%'");
                        if (foundRows.Length > 0)
                            retObj.Add("No"); //Submit Visable
                        else
                            retObj.Add("Yes"); //Submit Visable
                    }
                    else
                        retObj.Add("No"); //Submit Visable

                    return base.BuildJsonLarge(true, 200, "success", retObj);
                }
                else
                {
                    return base.BuildJson(false, 200, "Failed", "Error While CheckImport " + MenuId);
                }
            }
            catch (Exception ex)
            {
                return base.BuildJson(false, 200, "Error", ex.Message.ToString());
            }
        }

        public JsonResult SingleEntryUpload_Common(string Empid, string MenuId, List<string> Lst, List<string> aprvLst, string AppID)
        {
            try
            {

                List<object> retObj = new List<object>();
                List<string> retError = new List<string>();
                string userId = Session["UserID"].ToString(); //TempData.Peek("UserID") as string;


                Import imp = new Import();

                string ExcelTemplatePath = string.Empty;
                ExcelTemplatePath = Path.Combine(Server.MapPath("~/Content/ExcelTemplate"), MenuId + ".xlsx");
                DataSet ETdatas = readXL(ExcelTemplatePath);

                DataTable datas = new DataTable();
                datas.TableName = "ExcelUpload";
                foreach (DataColumn dc in ETdatas.Tables[0].Columns)
                {
                    datas.Columns.Add(dc.ColumnName, typeof(string));
                }
             

                try
                {
                    Lst.ForEach(d =>
                    {
                        string[] Cols = d.Split('$');
                        DataRow dr = datas.NewRow();                       
                        foreach (string str in Cols)
                        {
                            string[] rwdata = str.Split('~');
                            dr[rwdata[0]] = rwdata[1];
                        }
                        datas.Rows.Add(dr);
                      
                    });
                }
                catch (Exception ex)
                {
                    return base.BuildJson(false, 200, "Doesn't Match Excel Import Columns : Dev Issue", ex.Message.ToString());
                }

                DataColumn Col = datas.Columns.Add("ImportStatus", System.Type.GetType("System.String"));
                Col.SetOrdinal(0);

                DataTable dt = imp.GetDTImport(datas, "CheckImport_" + MenuId, "CD", userId, aprvLst, AppID);
                if (dt.Rows.Count > 0)
                {
                    List<GridProperty> GridPropertyList = new List<GridProperty>();
                    foreach (DataColumn drcol in dt.Columns)
                    {
                        GridProperty GridProperty = new GridProperty();
                        GridProperty.GridColHeader = drcol.ColumnName;
                        GridProperty.GridcssClass = "";
                        GridPropertyList.Add(GridProperty);
                    }
                    System.Web.Script.Serialization.JavaScriptSerializer serializer = new System.Web.Script.Serialization.JavaScriptSerializer();
                    serializer.MaxJsonLength = int.MaxValue;

                    List<string> aprvLst_L = new List<string>();
                    string preAprv = string.Empty;


                    string strJson = imp.GetJsonImport(datas, "CheckImport_" + MenuId, "ID", userId, aprvLst, AppID);
                    retObj.Add(GridPropertyList);
                    retObj.Add(strJson);
                    retObj.Add("No");
                    retObj.Add(Session["NewPID"]);
                    return base.BuildJsonLarge(true, 200, "success", retObj);
                }
                else
                {
                    return base.BuildJson(false, 200, "Failed", "Error While CheckImport " + MenuId);
                }
            }
            catch (Exception ex)
            {
                return base.BuildJson(false, 200, "Error", ex.Message.ToString());
            }
        }

        #endregion

        public NameValueCollection SetChangeValue(DataRow dt)
        {
            var values = new NameValueCollection();
            values["SNO"] = dt["ID"].ToString();
            values["VENDOR"] = dt["VENDOR"].ToString();
            values["MATERIAL"] = dt["MATERIAL"].ToString();
            values["PUR_ORG"] = dt["PUR_ORG"].ToString();
            values["PLANT"] = dt["PLANT"].ToString();
            if (dt["PO_INFO_CAT"] == null || dt["PO_INFO_CAT"].ToString() == string.Empty)
            {
                values["PO_INFO_CAT"] = "0";
            }
            else
            {
                values["PO_INFO_CAT"] = dt["PO_INFO_CAT"].ToString(); ;
            }

            values["PLN_DEL_TIM"] = dt["PLN_DEL_TIM"].ToString();
            values["VAL_FRM"] = dt["VAL_FRM"].ToString();
            values["NETPRICE"] = dt["NETPRICE"].ToString();
            values["PRICE_UNIT"] = dt["PRICE_UNIT"].ToString();
            values["SHIP_INSTR"] = dt["SHIP_INSTR"].ToString();
            values["CERT_CAT"] = dt["CERT_CAT"].ToString();
            values["CONF_CTRL_KEY"] = dt["CONF_CTRL_KEY"].ToString();
            values["MIN_PO_QTY"] = dt["MIN_PO_QTY"].ToString();
            values["NO_OF_DAY_FIR_REM"] = dt["NO_OF_DAY_FIR_REM"].ToString();
            values["NO_OF_DAY_SEC_REM"] = dt["NO_OF_DAY_SEC_REM"].ToString();
            values["NO_OF_DAY_THIR_REM"] = dt["NO_OF_DAY_THIR_REM"].ToString();
            values["ROUND_PRF"] = dt["ROUND_PRF"].ToString();
            values["MATNO_SUPP"] = dt["MATNO_SUPP"].ToString();
            values["MFR_NO"] = dt["MFR_NO"].ToString();
            values["PROCEDURE"] = dt["PROCEDURE"].ToString();
            values["VAL_TO"] = dt["VAL_TO"].ToString();
            values["PUR_GRP"] = dt["PUR_GRP"].ToString();
            values["LONG_TEXT"] = dt["LONG_TEXT"].ToString();
            values["INCO1"] = dt["INCO1"].ToString();
            values["INCO2_1"] = dt["INCO2_1"].ToString();
            values["PO_UOM"] = dt["PO_UOM"].ToString();
            values["NUMER_UOM"] = dt["NUMER_UOM"].ToString();
            values["DENO_UOM"] = dt["DENO_UOM"].ToString();
            values["AUTO_SOURCE"] = dt["AUTO_SOURCE"].ToString();
            values["CURR"] = dt["CURR"].ToString();
            values["TAX_CODE"] = dt["TAX_CODE"].ToString();
            values["UOM"] = dt["UOM"].ToString();
            values["GPMA_SUPP"] = dt["GPMA_SUPP"].ToString();
            values["GPMA_MANU"] = dt["GPMA_MANU"].ToString();
            return values;
        }
        public NameValueCollection SetCreateValue(DataRow dt)
        {
            var values = new NameValueCollection();
            values["SNO"] = dt["ID"].ToString();
            values["VENDOR"] = dt["VENDOR"].ToString();
            values["MATERIAL"] = dt["MATERIAL"].ToString();
            values["PUR_ORG"] = dt["PUR_ORG"].ToString();
            values["PLANT"] = dt["PLANT"].ToString();
            if (dt["PO_INFO_CAT"] == null || dt["PO_INFO_CAT"].ToString() == string.Empty)
            {
                values["PO_INFO_CAT"] = "0";
            }
            else
            {
                values["PO_INFO_CAT"] = dt["PO_INFO_CAT"].ToString();
            }
            values["MATNO_SUPP"] = dt["MATNO_SUPP"].ToString();
            values["SALEPERSON"] = dt["SALEPERSON"].ToString();
            values["TELNO"] = dt["TELNO"].ToString();
            values["PLN_DEL_TIM"] = dt["PLN_DEL_TIM"].ToString();
            values["PUR_GRP"] = dt["PUR_GRP"].ToString();
            values["MIN_PO_QTY"] = dt["MIN_PO_QTY"].ToString();
            values["GR_INV_VERF_INDI"] = dt["GR_INV_VERF_INDI"].ToString();
            values["ORD_ACK_REQ"] = dt["ORD_ACK_REQ"].ToString();
            values["CONF_CTRL_KEY"] = dt["CONF_CTRL_KEY"].ToString();
            values["VAL_FRM"] = dt["VAL_FRM"].ToString();
            values["VAL_TO"] = dt["VAL_TO"].ToString();
            values["NETPRICE"] = dt["NETPRICE"].ToString();
            values["CURR_KEY"] = dt["CURR_KEY"].ToString();
            values["PRICE_UNIT"] = dt["PRICE_UNIT"].ToString();
            values["ORD_PRICE_UNIT"] = dt["ORD_PRICE_UNIT"].ToString();
            values["DENO_QTY_CONV"] = dt["DENO_QTY_CONV"].ToString();
            values["NUMER_QTY_CONV"] = dt["NUMER_QTY_CONV"].ToString();
            values["INCO1"] = dt["INCO1"].ToString();
            values["INCO2"] = dt["INCO2"].ToString();
            values["UOM"] = dt["UOM"].ToString();
            values["DENO_UOM"] = dt["DENO_UOM"].ToString();
            values["NUMER_UOM"] = dt["NUMER_UOM"].ToString();
            values["MFR_NO"] = dt["MFR_NO"].ToString();
            values["TAX_CODE"] = dt["TAX_CODE"].ToString();
            values["SHIP_INSTR"] = dt["SHIP_INSTR"].ToString();
            values["CERT_CAT"] = dt["CERT_CAT"].ToString();
            values["PRICE_DETER"] = dt["PRICE_DETER"].ToString();
            values["NO_OF_DAY_FIR_REM"] = dt["NO_OF_DAY_FIR_REM"].ToString();
            values["NO_OF_DAY_SEC_REM"] = dt["PRICE_DETER"].ToString();
            values["NO_OF_DAY_THIR_REM"] = dt["NO_OF_DAY_THIR_REM"].ToString();
            values["ROUND_PRF"] = dt["ROUND_PRF"].ToString();
            values["SHRT_TXT"] = dt["SHRT_TXT"].ToString();
            values["MAT_GRP"] = dt["MAT_GRP"].ToString();
            values["AUT_SOURCE"] = dt["AUT_SOURCE"].ToString();
            values["GPMA_SUPP"] = dt["GPMA_SUPP"].ToString();
            values["GPMA_MANU"] = dt["GPMA_MANU"].ToString();

            return values;
        }
    }

   

    #region "Helper Class"

    public class GridProperty
    {
        public string GridColHeader { get; set; }
        //public string GridColId { get; set; }
        public string GridcssClass { get; set; }
    }
    public static class ComValue
    {
        public static string GetXLOldebConnection(string sourceFile)
        {
            string strConn = "Provider=Microsoft.Jet.OLEDB.4.0;Data Source=" + sourceFile + ";Extended Properties=\"Excel 8.0;HDR=Yes;IMEX=1\"";
            if (sourceFile.Contains(".xlsx"))
                strConn = "Provider=Microsoft.ACE.OLEDB.12.0;Data Source=" + sourceFile + ";Extended Properties=\"Excel 12.0;HDR=Yes;IMEX=1\"";
            return strConn;
        }
    }

    public class jsonXlImport
    {
        public Guid fileId { get; set; }
        public string fileName { get; set; }


        internal void SaveAs(string _path)
        {
            throw new NotImplementedException();
        }
    }
    #endregion



}
