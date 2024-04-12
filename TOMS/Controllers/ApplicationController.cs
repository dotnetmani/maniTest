using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using TOMS.Models;
using System.Reflection;
using TOMS.Common;
using System.Data;
using System.Text;
using Newtonsoft.Json;
using System.Collections.Specialized;
using System.Net;
using System.Configuration;
using Microsoft.Reporting.WebForms;
using System.IO;


namespace TOMS.Controllers
{
    [AllowAnonymous]
    public class ApplicationController : BaseController
    {
        //
        // GET: /Application/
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

        public ActionResult GetDropdown(string Dropdown)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string res = Masmodel.GetePayJsonData(Dropdown);
            return BuidJsonResult(true, res);
        }

        #region"ePaymentSystem"


        public ActionResult GetPRVendorDetails(string strValue)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string res = Masmodel.GetPRVendorDetails(strValue);
            return BuidJsonResult(true, res);
        }

        public ActionResult GetPayVendordetails(string Site,string Vendor)
        {
           
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            DataTable dt = Masmodel.GetData("SP_GetPayVendorView", "Site@" + Site + "~Vendor@" + Vendor);
            MasterController mc = new MasterController();
            string strJson = mc.Convert_DT_Json(dt);
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }
        public ActionResult PaymentMasterData(string strValue)
        {
            WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            DataTable dtAppID = wf.GetData("GetPaymentMasterData", "Master@" + strValue);
            string strJson = DataTableToJsonObj(dtAppID);
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }
        #endregion

        #region"ePRSystem"

        public ActionResult GetUserDeptHead(string strValue)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string res = Masmodel.GetUserDeptHead(strValue);
            return BuidJsonResult(true, res);
        }
        public ActionResult GetPurchasingHead(string strValue)
        {
            List<object> retObj = new List<object>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataTable DT = Masmodel.GetData("SP_GetPurchaseHead", "DeptName@" + strValue);
            string res = Masmodel.Convert_DT_Json(DT);
            retObj.Add(res);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }
        public ActionResult GetUserDeptLeader(string strValue)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string res = Masmodel.GetUserDeptLeader(strValue);
            return BuidJsonResult(true, res);
        }
        public ActionResult GetEPRDeptCodeLeader(string strValue, string strValue1)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string res = Masmodel.GetEPRDeptCodeLeader(strValue, strValue1);
            return BuidJsonResult(true, res);
        }
        #endregion

        #region"ApplicationMaster"

        public ActionResult GetApplicationList()
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string res = Masmodel.GetApplicationName(0);
            return BuidJsonResult(true, res);
        }

        public ActionResult GetApplicantInformation(string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            string strJson = Masmodel.GetJsonData("SP_leaveRequest_Select", Empid);
            retObj.Add(strJson);
            string LType = Masmodel.GetJsonLeaveMaster();
            retObj.Add(LType);
            retObj.Add(Masmodel.GetJsonData("SP_EmpInfo_Select", Empid));
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }


        public ActionResult SaveApplicationMaster(WFServices.Application dataValue)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            dataValue.ModifiedAt = DateTime.Now;
            bool res = Masmodel.SaveApplicationMaster(dataValue);
            return BuidJsonResult(true, res);
        }

        public ActionResult GetSiteList()
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string res = Masmodel.GetSiteName(0);
            return BuidJsonResult(true, res);
        }
        public ActionResult GetGridDetail(string MenuId)
        {
            List<object> retObj = new List<object>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());

            List<GridProperty> GridPropertyList = new List<GridProperty>();
            switch (MenuId)
            {

                case "ApplicationMaster":
                    GridPropertyList = GetItem<WFServices.Application>();
                    AddSaveOption(GridPropertyList);
                    retObj.Add(GridPropertyList);
                    retObj.Add(Masmodel.GetApplicationList(0));
                    retObj.Add("Yes");  // Add & Save  Options                    
                    return BuidJsonResult(true, retObj);

                //case "ShiftChangeMaster":
                //    GridPropertyList = GetItem<WFServices.ShiftChange>();
                //    AddSaveOption(GridPropertyList);
                //    retObj.Add(GridPropertyList);
                //    retObj.Add(Masmodel.GetJsonShiftChange(0));
                //    retObj.Add("Yes");  // Add & Save  Options
                //    return BuidJsonResult(true, retObj);


                default:
                    return BuidJsonResult(false, "");

            }


        }
        public List<GridProperty> AddSaveOption(List<GridProperty> GridList)
        {
            //Action Column
            GridProperty GridPropertyAction = new GridProperty();
            GridPropertyAction.GridColHeader = "Action";
            GridPropertyAction.GridcssClass = "actionColumn";
            GridList.Add(GridPropertyAction);
            return GridList;
        }
        public List<GridProperty> GetItem<T>()
        {
            List<GridProperty> GridPropertyList = new List<GridProperty>();

            Type temp = typeof(T);
            T obj = Activator.CreateInstance<T>();
            foreach (PropertyInfo pro in temp.GetProperties())
            {
                if (pro.Name != "ExtensionData" && pro.Name != "strModifiedby" && pro.Name != "ModifiedAt")
                {
                    GridProperty GridProperty = new GridProperty();
                    if (pro.Name.Length > 3)
                        GridProperty.GridColHeader = pro.Name.Substring(0, 3) == "str" ? pro.Name.Substring(3, pro.Name.Count() - 3) : pro.Name;
                    else
                        GridProperty.GridColHeader = pro.Name;

                    GridProperty.GridcssClass = pro.Name.Substring(pro.Name.Length - 2, 2).ToLower() == "id" ? (pro.Name.ToLower() == "strempid" || pro.Name.ToLower() == "strHeadid") ? "" : "nodisp" : "";

                    if (pro.Name.ToLower() == "streligibleaccess" || pro.Name.ToLower() == "level") //RoleDetails
                        GridProperty.GridcssClass = "nodisp";

                    if (pro.Name.ToLower() == "strempid" && temp.Name == "RoleRights")
                    {
                        GridProperty.GridcssClass = "nodisp";

                    }


                    GridPropertyList.Add(GridProperty);
                }
            }
            ////Action Column
            //GridProperty GridPropertyAction = new GridProperty();
            //GridPropertyAction.GridColHeader = "Action";
            //GridPropertyAction.GridcssClass = "actionColumn";
            //GridPropertyList.Add(GridPropertyAction);

            return GridPropertyList;
        }
        #endregion

        #region"ShiftChangeMaster"
        public ActionResult SaveShiftChangeMaster(WFServices.ShiftChange dataValue, List<string> aprvLst, string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            dataValue.ModifiedAt = DateTime.Now;
            dataValue.strModifiedBy = Session["UserID"].ToString();
            bool res = Masmodel.SaveShiftChange(dataValue, Session["UserID"].ToString(), Session["UserPassword"].ToString(), aprvLst);
            return BuidJsonResult(true, Session["NewPID"].ToString());

        }

        #endregion

        #region"Approverdetails"

        public ActionResult GetApproverdetails(string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string res = Masmodel.GetApproverdetailsList(Empid);
            return BuidJsonResult(true, res);
        }

        
        #endregion

        #region "Vehicle"


        public ActionResult GetVehicleAllocation(string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string res = Masmodel.GetVehicleAllocation(Empid);
            return BuidJsonResult(true, res);
        }

        public ActionResult GetVehicleReport(string Filter, string ReportTypes, string Empid, string CabType, string BookingCategory, string Status, string Vendor, string FromDate, string ToDate, string RequestNo, string PID)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonVehicleReportData(Filter, ReportTypes, Empid, CabType, BookingCategory, Status, Vendor, FromDate, ToDate, RequestNo, PID);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }

        public ActionResult GetVehicleQueryFormData(string PID, string AllocationNo, string FromDate, string ToDate)
        {
            List<object> retObj = new List<object>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string res = Masmodel.GetVehicleQueryFormData(PID, AllocationNo, FromDate, ToDate);
            retObj.Add(res);
            return base.BuildJsonLarge(true, 200, "success", retObj);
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
        static string DataTableToJsonObj(DataTable dt)
        {
            DataSet ds = new DataSet();
            ds.Merge(dt);
            StringBuilder JsonString = new StringBuilder();
            if (ds != null && ds.Tables[0].Rows.Count > 0)
            {
                JsonString.Append("[");
                for (int i = 0; i < ds.Tables[0].Rows.Count; i++)
                {
                    JsonString.Append("{");
                    for (int j = 0; j < ds.Tables[0].Columns.Count; j++)
                    {
                        if (j < ds.Tables[0].Columns.Count - 1)
                        {
                            JsonString.Append("\"" + ds.Tables[0].Columns[j].ColumnName.ToString() + "\":" + "\"" + ds.Tables[0].Rows[i][j].ToString() + "\",");
                        }
                        else if (j == ds.Tables[0].Columns.Count - 1)
                        {
                            JsonString.Append("\"" + ds.Tables[0].Columns[j].ColumnName.ToString() + "\":" + "\"" + ds.Tables[0].Rows[i][j].ToString() + "\"");
                        }
                    }
                    if (i == ds.Tables[0].Rows.Count - 1)
                    {
                        JsonString.Append("}");
                    }
                    else
                    {
                        JsonString.Append("},");
                    }
                }
                JsonString.Append("]");
                return JsonString.ToString();
            }
            else
            {
                return null;
            }
        }
        public ActionResult GetVehicleReject(string Empid, string MenuId, List<string> Lst, List<string> GLst)
        {
            List<object> retObj = new List<object>();
            List<string> retError = new List<string>();
            string strJson = ""; bool ac = true;
            try
            {
                TeamplateFacade.TeamplateFacade TW = new TeamplateFacade.TeamplateFacade();
                //TeamplateFacade.TeamplateFacadeSoapClient TW = new TeamplateFacade.TeamplateFacadeSoapClient();

                WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                MasterModel ms = new MasterModel(Session["UserID"].ToString());
                string FormDatas = Lst[0].ToString();
                string[] strValues = FormDatas.Split('~');
                string Cols = "";
                string userId = Session["UserID"].ToString();
                DataTable Result = new DataTable();
                DataTable PIDList = new DataTable();
                PIDList.TableName = "PID";
                PIDList = ConvertListToDataTable(GLst);
                string IP = GetClientIPAddr();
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

                if (PIDList.Rows.Count > 0)
                {
                    for (int i = 0; i < PIDList.Rows.Count; i++)
                    {
                        DataSet ds = ms.GetDataSet(MenuId, "PID@" + PIDList.Rows[i]["PID"].ToString() + "~ModifiedBy@" + Session["UserID"].ToString() + "~IP@" + IP + "~TblQuery@" + Lst);
                        object[] TIDs = TW.GetNextTaskIDList(Convert.ToInt32(PIDList.Rows[i]["PID"].ToString()));
                        if (TIDs != null)
                        {
                            if (TIDs.Length != 0)
                            {
                                ac = TW.SetTaskStatus(Convert.ToInt32(PIDList.Rows[i]["PID"].ToString()), Convert.ToInt32(TIDs[0]), "InActive");

                            }
                        }
                    }

                }
            }
            catch (Exception ex)
            {
                return base.BuildJson(false, 200, "Error", ex.Message.ToString());
            }
            return base.BuildJsonLarge(true, 200, "success", ac);

        }



        #endregion

        #region "Dynamic"

        public ActionResult IProud_GetToken()
        {
            try
            {
                IProudmsg.IProudmsg IPmsg = new IProudmsg.IProudmsg();
                string strToken = IPmsg.IProud_Token();
                return BuidJsonResult(true, strToken);
            }
            catch (Exception ex)
            {
                return BuidJsonResult(true, "");
            }

        }
        public ActionResult IProud_Msg(string strTitle, List<string> strEmp, string strMsg)
        {
            try
            {
                IProudmsg.IProudmsg IPmsg = new IProudmsg.IProudmsg();
                string strToken = IPmsg.IProud_Msg(strTitle, strMsg, strEmp);
                return BuidJsonResult(true, strToken);
            }
            catch (Exception ex)
            {
                return BuidJsonResult(true, "");
            }
        }
        public ActionResult Dynamicaccess(string SP_Name, string Parameters, string app)
        {
            MasterModel mas = new MasterModel(Session["UserID"].ToString());
            DataTable dt = mas.GetDynamicData(SP_Name, Parameters, app);
            MasterController mc = new MasterController();
            string strJson = mc.Convert_DT_Json(dt);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }


        public ActionResult DynamicaccessList(string SP_Name, string Parameters, string app)
        {
            List<object> res = new List<object>();
            MasterModel mas = new MasterModel(Session["UserID"].ToString());
            res = mas.GetDynamicDataList(SP_Name, Parameters, app);          
            return base.BuildJsonLarge(true, 200, "success", res);
        }

        #endregion

        #region "Report Types"
        public ActionResult GetWFReportTypes(string strValue)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string res = Masmodel.GetWFReportTypes(strValue);
            return BuidJsonResult(true, res);
        }
        #endregion

        #region "Food"

        public ActionResult FoodCancelData(string PID)
        {
            bool ac = true;
            HRServices.PMSServicesSoapClient hr = new HRServices.PMSServicesSoapClient();
            TeamplateFacade.TeamplateFacade TW = new TeamplateFacade.TeamplateFacade();
            //TeamplateFacade.TeamplateFacadeSoapClient TW = new TeamplateFacade.TeamplateFacadeSoapClient();
            string IP = GetClientIPAddr();//hr.GetClintIP();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataSet ds = Masmodel.GetDataSet("GetFoodRequestCancelData", "PID@" + PID + "~ModifiedBy@" + Session["UserID"].ToString() + "~IP@" + IP);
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

        public ActionResult GetFoodQueryFormData(string PID, string AllocationNo, string FromDate, string ToDate)
        {
            List<object> retObj = new List<object>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string res = Masmodel.GetFoodQueryFormData(PID, AllocationNo, FromDate, ToDate);
            retObj.Add(res);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }


        public ActionResult GetFoodReport(string Filter, string ReportTypes, string Empid, string Status, string FromDate, string ToDate, string Site, string PID)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonFoodReportData(Filter, ReportTypes, Empid, Status, FromDate, ToDate, Site, PID);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }


        #endregion
        #region"HouseKeepingReport"
        public ActionResult GetHouseKeepingReport( string EmpId, string PID,string Status, string FromDate, string ToDate,string Site, string RequestCategory_Type,string Request_Type)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonHouseKeepingReportData(EmpId, PID,Status, FromDate, ToDate,Site, RequestCategory_Type, Request_Type);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
        #endregion

       

        //#region
        ////public ActionResult GetHouseKeepingReport(string Filter, string ReportTypes, string Empid, string Status, string FromDate, string ToDate,string PID)
        ////{
        ////    MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
        ////    string strJson = Masmodel.GetJsonHouseKeepingReportData(Filter, ReportTypes, Empid, Status, FromDate, ToDate,PID);
        ////    return base.BuildJsonLarge(true, 200, "success", strJson);
        ////}
        //#endregion


        #region "Kaizen"

        public JsonResult AppsHeaderUpdate(string PID, string strQuery)
        {
            string res = string.Empty;
            List<object> retObj = new List<object>();
            try
            {
                MasterModel mas = new MasterModel(Session["UserID"].ToString());
                DataTable dt = mas.GetData("SP_AppsHeaderUpdate", "PID@" + PID + "~strQuery@" + strQuery);
            }
            catch (Exception ex)
            {

            }
            return base.BuildJsonLarge(true, 200, "success", res);
        }

        public ActionResult GetKaizenScoreCard(string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            DataTable dt = Masmodel.GetMasJsonData("SP_GetKaizenScoreCard", Session["UserID"].ToString());
            MasterController mc = new MasterController();
            string strJson = mc.Convert_DT_Json(dt);
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult KZPORemoveData(string PID)
        {
            bool ac = true;
            HRServices.PMSServicesSoapClient hr = new HRServices.PMSServicesSoapClient();
            TeamplateFacade.TeamplateFacade TW = new TeamplateFacade.TeamplateFacade();
            //TeamplateFacade.TeamplateFacadeSoapClient TW = new TeamplateFacade.TeamplateFacadeSoapClient();
            string IP = GetClientIPAddr();//hr.GetClintIP();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataSet ds = Masmodel.GetDataSet("GetKZPORemoveData", "PID@" + PID + "~ModifiedBy@" + Session["UserID"].ToString() + "~IP@" + IP);

            return base.BuidJsonResult(true, "success");
        }

        public ActionResult KZHeadRemoveData(string PID)
        {
            bool ac = true;
            HRServices.PMSServicesSoapClient hr = new HRServices.PMSServicesSoapClient();
            //TeamplateFacade.TeamplateFacadeSoapClient TW = new TeamplateFacade.TeamplateFacadeSoapClient();
            TeamplateFacade.TeamplateFacade TW = new TeamplateFacade.TeamplateFacade();
            string IP = GetClientIPAddr();//hr.GetClintIP();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataSet ds = Masmodel.GetDataSet("GetKZHeadRemoveData", "PID@" + PID + "~ModifiedBy@" + Session["UserID"].ToString() + "~IP@" + IP);

            return base.BuidJsonResult(true, "success");
        }

        public ActionResult GetKaizenProcessOwner(string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            DataTable dt = Masmodel.GetMasJsonData("GetKaizenProcessOwner", Session["UserID"].ToString());
            MasterController mc = new MasterController();
            string strJson = mc.Convert_DT_Json(dt);
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult GetKaizenHead(string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            DataTable dt = Masmodel.GetMasJsonData("GetKaizenHead", Session["UserID"].ToString());
            MasterController mc = new MasterController();
            string strJson = mc.Convert_DT_Json(dt);
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult GetKaizenCoOrdinator(string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            DataTable dt = Masmodel.GetMasJsonData("GetKaizenCoOrdinator", Session["UserID"].ToString());
            MasterController mc = new MasterController();
            string strJson = mc.Convert_DT_Json(dt);
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult GetSiteInfo(string strValue)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            DataTable strJson = Masmodel.Get_Site_Info("SP_GetSite_Info", strValue);
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult GetSectionInfo(string strValue)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string res = Masmodel.GetSectionInfo(strValue);
            return BuidJsonResult(true, res);
        }

        public ActionResult GetDepartmentInfo(string strValue)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string res = Masmodel.GetDepartmentInfo(strValue);
            return BuidJsonResult(true, res);
        }

        public ActionResult GetKQueryFormData(string PID, string Department, string KaizenNo, string Deliverable, string Site, string Plant, string Status, string FromDate, string ToDate)
        {
            List<object> retObj = new List<object>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string res = Masmodel.GetKQueryFormData(PID, Department, KaizenNo, Deliverable, Site, Plant, Status, FromDate, ToDate);
            retObj.Add(res);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult KZCancelData(string PID)
        {
            bool ac = true;
            HRServices.PMSServicesSoapClient hr = new HRServices.PMSServicesSoapClient();
            TeamplateFacade.TeamplateFacade TW = new TeamplateFacade.TeamplateFacade();
            //TeamplateFacade.TeamplateFacadeSoapClient TW = new TeamplateFacade.TeamplateFacadeSoapClient();
            string IP = GetClientIPAddr();//hr.GetClintIP();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataSet ds = Masmodel.GetDataSet("GetKaizenCancelData", "PID@" + PID + "~ModifiedBy@" + Session["UserID"].ToString() + "~IP@" + IP);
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

        public ActionResult GetKZReport(string Filter, string ReportTypes, string Deliverable, string UserDepartment, string Status, string UserPlant, string BusinessUnit,
              string FromDate, string ToDate, string KaizenNo, string PID, string KZEmpID, string Site, string UserID)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonKZReportData(Filter, ReportTypes, Deliverable, UserDepartment, Status, UserPlant, BusinessUnit, FromDate, ToDate, KaizenNo, PID, KZEmpID, Site, UserID);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }

        #endregion

        #region "VMF"

        public ActionResult GetVMFMasterData(string strValue)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string res = Masmodel.GetVMFMasterData(strValue);
            return BuidJsonResult(true, res);
        }

        public ActionResult GetVMFQueryReport(string PID)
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
                DataSet ds = mas.GetDataSet("GetVMFData", "PID@" + PID);
                LocalReport LocalReport = new LocalReport();
                //ReportDataSource datasourceSummary = new ReportDataSource();
                string rPath = Path.GetDirectoryName(new System.Uri(System.Reflection.Assembly.GetExecutingAssembly().CodeBase).LocalPath) + "\\Views\\Report\\VMF.rdlc";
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

                filename = string.Format("{0}.{1}", "VMF-" + PID, "pdf");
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

        public DataTable GetUpdateVMFPost(string PID)
        {
            DataTable PODT = new DataTable();
            DataTable DT = new DataTable(); DataTable TDT = new DataTable();
            
            List<string> retObj = new List<string>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            TDT.TableName = "TempPost";
            TDT.Columns.Add("VendorCode", System.Type.GetType("System.String"));
            TDT.Columns.Add("ErrMsg1", System.Type.GetType("System.String"));
            TDT.Columns.Add("ErrMsg2", System.Type.GetType("System.String"));
            TDT.Rows.Add("0");
            if (PID.Length > 5)
            {
                MasterModel mas = new MasterModel(Session["UserID"].ToString());
                string[] strVal = PID.Split('^');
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
            DT = Masmodel.GetSaveListWithPara("SP_GetVMFPostDetails", TDT, PID.Substring(0, PID.IndexOf('|')), Session["UserID"].ToString());

            DataTable SAPDT = ClearApiCache_VMFPost(DT);
            SAPDT.TableName = "SAPData";
            PODT = Masmodel.GetSaveListWithPara("SP_GetVMFPostDetails", SAPDT, PID.Substring(0, PID.IndexOf('|')), Session["UserID"].ToString());

            return PODT;
        }

        public DataTable ClearApiCache_VMFPost(DataTable dt)
        {
            DataTable SAPBDT = new DataTable();
            try
            {

                MasterModel MasM = new MasterModel("");
                var webApiBase = (string)ConfigurationManager.AppSettings["WEBSocialAPIURL"];
                var apiPath = "api//VMF//SAPVMFDownload";
                using (var client = new WebClient())
                {

                    for (int i = 0; i < dt.Rows.Count; i++)
                    {
                        var values = new NameValueCollection();

                        //values["VendorCode"] = dt.Rows[i]["VendorCode"].ToString();
                        //values["CompanyCode"] = dt.Rows[i]["CompanyCode"].ToString();
                        //values["Purorg"] = dt.Rows[i]["Purorg"].ToString();
                        //values["AccountGroup"] = dt.Rows[i]["AccountGroup"].ToString();
                        //values["Title"] = dt.Rows[i]["Title"].ToString();
                        //values["Name"] = dt.Rows[i]["Name"].ToString();
                        //values["SortField"] = dt.Rows[i]["SortField"].ToString();
                        //values["HouseNo"] = dt.Rows[i]["HouseNo"].ToString();
                        //values["PostalCode"] = dt.Rows[i]["PostalCode"].ToString();
                        //values["City"] = dt.Rows[i]["City"].ToString();
                        //values["Countrykey"] = dt.Rows[i]["Countrykey"].ToString();
                        //values["Region"] = dt.Rows[i]["Region"].ToString();
                        //values["POBox"] = dt.Rows[i]["POBox"].ToString();
                        //values["LanguageKey"] = dt.Rows[i]["LanguageKey"].ToString();
                        //values["TelephoneNo"] = dt.Rows[i]["TelephoneNo"].ToString();
                        //values["DataCommLineno"] = dt.Rows[i]["DataCommLineno"].ToString();
                        //values["Taxnumber1"] = dt.Rows[i]["Taxnumber1"].ToString();
                        //values["Taxnumber2"] = dt.Rows[i]["Taxnumber2"].ToString();
                        //values["Taxnumber3"] = dt.Rows[i]["Taxnumber3"].ToString();
                        //values["Taxnumber4"] = dt.Rows[i]["Taxnumber4"].ToString();
                        //values["Taxnumberoffice"] = dt.Rows[i]["Taxnumberoffice"].ToString();
                        //values["ReconcAccount"] = dt.Rows[i]["ReconcAccount"].ToString();
                        //values["Sortkey"] = dt.Rows[i]["Sortkey"].ToString();
                        //values["Paymentkey"] = dt.Rows[i]["Paymentkey"].ToString();
                        //values["CreditMemos"] = dt.Rows[i]["CreditMemos"].ToString();
                        //values["PaymentMethods"] = dt.Rows[i]["PaymentMethods"].ToString();
                        //values["TaxCountryKey"] = dt.Rows[i]["TaxCountryKey"].ToString();
                        //values["Taxtype1"] = dt.Rows[i]["Taxtype1"].ToString();
                        //values["Taxtype2"] = dt.Rows[i]["Taxtype2"].ToString();
                        //values["Taxcode"] = dt.Rows[i]["Taxcode"].ToString();
                        //values["SubjectTax"] = dt.Rows[i]["SubjectTax"].ToString();
                        //values["Taxidnumber"] = dt.Rows[i]["Taxidnumber"].ToString();
                        //values["CurrencyKey"] = dt.Rows[i]["CurrencyKey"].ToString();
                        //values["paymentkey1"] = dt.Rows[i]["paymentkey1"].ToString();
                        //values["Incoterms1"] = dt.Rows[i]["Incoterms1"].ToString();
                        //values["Incoterms2"] = dt.Rows[i]["Incoterms2"].ToString();
                        //values["IndicatorGR"] = dt.Rows[i]["IndicatorGR"].ToString();
                        //values["AckReq"] = dt.Rows[i]["AckReq"].ToString();
                        //values["PurchaseOrder"] = dt.Rows[i]["PurchaseOrder"].ToString();

                        values["VendorCode"] = dt.Rows[i]["VendorCode"].ToString();
                        values["CompanyCode"] = dt.Rows[i]["CompanyCode"].ToString();
                        values["Purorg"] = dt.Rows[i]["Purorg"].ToString();
                        values["AccountGroup"] = dt.Rows[i]["AccountGroup"].ToString();
                        values["Title"] = dt.Rows[i]["Title"].ToString();
                        values["Name"] = dt.Rows[i]["Name"].ToString();
                        values["Name2"] = dt.Rows[i]["Name2"].ToString();
                        values["SortField"] = dt.Rows[i]["SortField"].ToString();
                        values["HouseNo"] = dt.Rows[i]["HouseNo"].ToString();
                        values["street2"] = dt.Rows[i]["street2"].ToString();
                        values["street3"] = dt.Rows[i]["street3"].ToString();
                        values["street4"] = dt.Rows[i]["street4"].ToString();
                        values["street5"] = dt.Rows[i]["street5"].ToString();
                        values["PostalCode"] = dt.Rows[i]["PostalCode"].ToString();
                        values["City"] = dt.Rows[i]["City"].ToString();
                        values["Countrykey"] = dt.Rows[i]["Countrykey"].ToString();
                        values["Region"] = dt.Rows[i]["Region"].ToString();
                        values["POBox"] = dt.Rows[i]["POBox"].ToString();
                        values["LanguageKey"] = dt.Rows[i]["LanguageKey"].ToString();
                        values["TelephoneNo"] = dt.Rows[i]["TelephoneNo"].ToString();
                        values["DataCommLineno"] = dt.Rows[i]["DataCommLineno"].ToString();
                        values["Taxnumber1"] = dt.Rows[i]["Taxnumber1"].ToString();
                        values["TaxType1"] = dt.Rows[i]["TaxType1"].ToString();
                        values["Taxnumber2"] = dt.Rows[i]["Taxnumber2"].ToString();
                        values["TaxType2"] = dt.Rows[i]["TaxType2"].ToString();
                        values["Taxnumber3"] = dt.Rows[i]["Taxnumber3"].ToString();
                        values["TaxType3"] = dt.Rows[i]["TaxType3"].ToString();
                        values["Taxnumber4"] = dt.Rows[i]["Taxnumber4"].ToString();
                        values["TaxType4"] = dt.Rows[i]["TaxType4"].ToString();
                        values["Taxnumberoffice"] = dt.Rows[i]["Taxnumberoffice"].ToString();
                        values["ReconcAccount"] = dt.Rows[i]["ReconcAccount"].ToString();
                        values["Sortkey"] = dt.Rows[i]["Sortkey"].ToString();
                        values["Paymentkey"] = dt.Rows[i]["Paymentkey"].ToString();
                        values["CreditMemos"] = dt.Rows[i]["CreditMemos"].ToString();
                        values["PaymentMethods"] = dt.Rows[i]["PaymentMethods"].ToString();
                        values["TaxCountryKey"] = dt.Rows[i]["TaxCountryKey"].ToString();
                        values["TaxtypeWT1"] = dt.Rows[i]["TaxtypeWT1"].ToString();
                        values["TaxtypeWT2"] = dt.Rows[i]["TaxtypeWT2"].ToString();
                        values["Taxcode"] = dt.Rows[i]["Taxcode"].ToString();
                        values["SubjectTax"] = dt.Rows[i]["SubjectTax"].ToString();
                        values["Taxidnumber"] = dt.Rows[i]["Taxidnumber"].ToString();
                        values["CurrencyKey"] = dt.Rows[i]["CurrencyKey"].ToString();
                        values["paymentkey1"] = dt.Rows[i]["paymentkey1"].ToString();
                        values["Incoterms1"] = dt.Rows[i]["Incoterms1"].ToString();
                        values["Incoterms2"] = dt.Rows[i]["Incoterms2"].ToString();
                        values["IndicatorGR"] = dt.Rows[i]["IndicatorGR"].ToString();
                        values["AckReq"] = dt.Rows[i]["AckReq"].ToString();
                        values["PurchaseOrder"] = dt.Rows[i]["PurchaseOrder"].ToString();
                        values["GSTClassification"] = dt.Rows[i]["GSTClassification"].ToString();


                        var response = client.UploadValues(webApiBase + apiPath, values);
                        var responseString = Encoding.Default.GetString(response);
                        responseString = responseString.Substring(0, responseString.LastIndexOf("]") + 1);
                        SAPBDT = (DataTable)JsonConvert.DeserializeObject(responseString, (typeof(DataTable)));

                    }

                }

            }
            catch (Exception ex)
            {

            }
            return SAPBDT;
        }

        public ActionResult GetVMFReport(string Filter, string ReportTypes, string VendorName, string VendorCode, string Country, string City, string PostalCode, string Status,
                string FromDate, string ToDate, string VMFNo, string PID)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonVMFReportData(Filter, ReportTypes, VendorName, VendorCode, Country, City, PostalCode, Status, FromDate, ToDate, VMFNo, PID);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }

        public ActionResult GetVMFQueryFormData(string FromDate, string ToDate, string VendorCode, string Status, string PID, string VMFNo)
        {
            List<object> retObj = new List<object>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string res = Masmodel.GetVMFQueryFormData(FromDate, ToDate, VendorCode, Status, PID, VMFNo);
            retObj.Add(res);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult VMFCancelData(string PID)
        {
            bool ac = true;
            HRServices.PMSServicesSoapClient hr = new HRServices.PMSServicesSoapClient();
            TeamplateFacade.TeamplateFacade TW = new TeamplateFacade.TeamplateFacade();
            //TeamplateFacade.TeamplateFacadeSoapClient TW = new TeamplateFacade.TeamplateFacadeSoapClient();
            string IP = GetClientIPAddr();//hr.GetClintIP();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataSet ds = Masmodel.GetDataSet("GetVMFRequestCancelData", "PID@" + PID + "~ModifiedBy@" + Session["UserID"].ToString() + "~IP@" + IP);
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

        public ActionResult GetCopyVC(string VendorCode)
        {
            List<string> retObj = new List<string>();
            //HRServices.PMSServicesSoapClient hr = new HRServices.PMSServicesSoapClient();          
            //string IP = WFC.GetClientIPAddr();//hr.GetClintIP();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            retObj = Masmodel.GetJsonDataList("SP_GetVMFHeader_CopiedVCNO", "VendorCode@" + VendorCode);
            return base.BuidJsonResult(true, retObj);
        }


        #endregion

        #region "MaterialExpense"

        public ActionResult GetMaterialExpenseMaster(string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            DataTable dt = Masmodel.GetMasJsonData("GetMaterialExpenseMaster", Session["UserID"].ToString());
            MasterController mc = new MasterController();
            string strJson = mc.Convert_DT_Json(dt);
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult GetGLMasterData(string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            DataTable dt = Masmodel.GetMasJsonData("GetGLMasterData", Session["UserID"].ToString());
            MasterController mc = new MasterController();
            string strJson = mc.Convert_DT_Json(dt);
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult ExpenseApproverRemoveData(string PID)
        {
            bool ac = true;
            HRServices.PMSServicesSoapClient hr = new HRServices.PMSServicesSoapClient();
            TeamplateFacade.TeamplateFacade TW = new TeamplateFacade.TeamplateFacade();
            //TeamplateFacade.TeamplateFacadeSoapClient TW = new TeamplateFacade.TeamplateFacadeSoapClient();
            string IP = GetClientIPAddr();//hr.GetClintIP();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataSet ds = Masmodel.GetDataSet("GetExpApproverRemoveData", "PID@" + PID + "~ModifiedBy@" + Session["UserID"].ToString() + "~IP@" + IP);

            return base.BuidJsonResult(true, "success");
        }


        public ActionResult GetCopyEI(string EINO)
        {
            List<string> retObj = new List<string>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            retObj = Masmodel.GetJsonDataList("SP_GetEIHeader_CopiedEINO", "EINo@" + EINO);
            return base.BuidJsonResult(true, retObj);
        }

        public ActionResult GetExpenseQuery(string Site, string Plant, string Department, string BU, string CostCenter, string ExpenseType,
            string FromDate, string ToDate, string Status, string EIRNo, string PID)
        {
            List<object> retObj = new List<object>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string res = Masmodel.GetExpenseQueryFormData(Site, Plant, Department, BU, CostCenter, ExpenseType,
             FromDate, ToDate, Status, EIRNo, PID);
            retObj.Add(res);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult ExpenseMasterData(string strValue)
        {
            WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            DataTable dtAppID = wf.GetData("GetExpenseMasterData", "Master@" + strValue);
            string strJson = DataTableToJsonObj(dtAppID);
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult GetExpenseDoc(string PID)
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
                DataSet ds = mas.GetDataSet("GetEIRData", "PID@" + PID);
                LocalReport LocalReport = new LocalReport();
                //ReportDataSource datasourceSummary = new ReportDataSource();
                string rPath = Path.GetDirectoryName(new System.Uri(System.Reflection.Assembly.GetExecutingAssembly().CodeBase).LocalPath) + "\\Views\\Report\\Expense.rdlc";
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

                filename = string.Format("{0}.{1}", "MaterialExpense-" + PID, "pdf");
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
                errLog.LogError_WithMethod(ex, "GetExpenseDoc_" + PID);
            }
            return BuidJsonResult(true, Response);
        }

        public ActionResult ExpenseCancel(string PID)
        {
            bool ac = true;
            HRServices.PMSServicesSoapClient hr = new HRServices.PMSServicesSoapClient();
            TeamplateFacade.TeamplateFacade TW = new TeamplateFacade.TeamplateFacade();
            //TeamplateFacade.TeamplateFacadeSoapClient TW = new TeamplateFacade.TeamplateFacadeSoapClient();
            string IP = GetClientIPAddr();//hr.GetClintIP();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataSet ds = Masmodel.GetDataSet("GetExpenseEICancelData", "PID@" + PID + "~ModifiedBy@" + Session["UserID"].ToString() + "~IP@" + IP);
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

        public DataTable GetUpdateEIAutoPost(string PID)
        {
            DataTable PODT = new DataTable();
            DataTable DT = new DataTable(); DataTable TDT = new DataTable();
            List<string> retObj = new List<string>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            TDT.TableName = "TempPost";
            TDT.Columns.Add("PostingNo", System.Type.GetType("System.String"));
            TDT.Columns.Add("DocYear", System.Type.GetType("System.String"));
            TDT.Columns.Add("Message", System.Type.GetType("System.String"));
            if (PID.Length > 5)
            {
                MasterModel mas = new MasterModel(Session["UserID"].ToString());
                string[] strVal = PID.Split('^');
                DataTable dtSave = new DataTable();
                dtSave.Columns.Add("PostQty");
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
            DataTable SAPDT = ClearApiCache_EIAutoPost(PID.Substring(0, PID.IndexOf('|')), Session["UserID"].ToString());
            SAPDT.TableName = "SAPData";
            PODT = Masmodel.GetSaveListWithPara("SP_GetExpenseAutoPostDetails", SAPDT, PID.Substring(0, PID.IndexOf('|')), Session["UserID"].ToString());
            return PODT;
        }
        public DataTable GetUpdateEIMaterialHan(string PID)
        {
            DataTable PODT = new DataTable();
            List<string> retObj = new List<string>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            if (PID.Length > 5)
            {
                MasterModel mas = new MasterModel(Session["UserID"].ToString());
                string[] strVal = PID.Split('^');
                DataTable dtSave = new DataTable();
                dtSave.Columns.Add("PostQty");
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
            return PODT;
        }

        public DataTable ClearApiCache_EIAutoPost(string PID, string UserID)
        {
            DataTable SAPBDT = new DataTable();
            try
            {

                MasterModel MasM = new MasterModel("");
                var webApiBase = (string)ConfigurationManager.AppSettings["WEBSocialAPIURL"];
                var apiPath = "api//ExpenseAutoPost//SAPExpenseAutoPostDownload";
                using (var client = new WebClient())
                {
                    var values = new NameValueCollection();
                    //for (int i = 0; i < dt.Rows.Count; i++)
                    //{
                    //    values["MaterialNo"] = dt.Rows[i]["MaterialNo"].ToString();
                    //    values["NofExMaterialSlip"] = dt.Rows[i]["NofExMaterialSlip"].ToString();
                    //    values["DocHeaderTxt"] = dt.Rows[i]["DocHeaderTxt"].ToString();
                    //    values["MovementType"] = dt.Rows[i]["MovementType"].ToString();
                    //    values["Plant"] = dt.Rows[i]["Plant"].ToString();
                    //    values["strloc"] = dt.Rows[i]["strloc"].ToString();
                    //    values["Qty"] = dt.Rows[i]["Qty"].ToString();
                    //    values["GLAccNo"] = dt.Rows[i]["GLAccNo"].ToString();
                    //    values["CostCenter"] = dt.Rows[i]["CostCenter"].ToString();
                    //    values["Reason"] = dt.Rows[i]["Reason"].ToString();
                    //    values["Item"] = dt.Rows[i]["Item"].ToString();

                    //    var response = client.UploadValues(webApiBase + apiPath, values);
                    //    var responseString = Encoding.Default.GetString(response);
                    //    responseString = responseString.Substring(0, responseString.LastIndexOf("]") + 1);
                    //    SAPBDT = (DataTable)JsonConvert.DeserializeObject(responseString, (typeof(DataTable)));
                    //}
                    values["PID"] = PID;
                    values["UserID"] = UserID;

                    var response = client.UploadValues(webApiBase + apiPath, values);
                    var responseString = Encoding.Default.GetString(response);
                    responseString = responseString.Substring(0, responseString.LastIndexOf("]") + 1);
                    SAPBDT = (DataTable)JsonConvert.DeserializeObject(responseString, (typeof(DataTable)));
                }

            }
            catch (Exception ex)
            {

            }
            return SAPBDT;
        }

        public ActionResult GetExpenseReport(string Filter, string ReportTypes, string Site, string Plant, string BU, string CostCenter, string ExpenseType, string Status,
                string FromDate, string ToDate, string ExpenseNo, string PID)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonExpenseReportData(Filter, ReportTypes, Site, Plant, BU, CostCenter, ExpenseType, Status, FromDate, ToDate, ExpenseNo, PID);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }


        #endregion

        #region "IT SERVICE"
        public ActionResult GetSimReqData(string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            DataTable dt = Masmodel.GetMasJsonData("SP_SimReqData", Session["UserID"].ToString());
            MasterController mc = new MasterController();
            string strJson = mc.Convert_DT_Json(dt);
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult GetNewSimReqData(string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            DataTable dt = Masmodel.GetMasJsonData("SP_NewSimReqData", Session["UserID"].ToString());
            MasterController mc = new MasterController();
            string strJson = mc.Convert_DT_Json(dt);
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult GetSIMMasterUploadData(string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            DataTable dt = Masmodel.GetMasJsonData("SP_SimUploadData", Session["UserID"].ToString());
            MasterController mc = new MasterController();
            string strJson = mc.Convert_DT_Json(dt);
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }
        public ActionResult GetITSERVICEMasterData(string strValue)
        {
            WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            DataTable dtAppID = wf.GetData("GetITSERVICEMasterData", "Master@" + strValue);
            string strJson = DataTableToJsonObj(dtAppID);
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult ITServiceSuperNotes(string PID)
        {
            WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = "";
            string a = string.Empty;
            bool flag = false;

            DataSet ds = Masmodel.GetDataSet("GetITServicePDSSData", "Appname@" + "SuperNotesReq" + "~PID@" + PID);
            int i = 0;
            ITServices.TRequestServiceSoapClient rs = new ITServices.TRequestServiceSoapClient();
            ITServices.CReqNotesMain mainNotes = new ITServices.CReqNotesMain();
            ITServices.CReqNotesDetail detail = new ITServices.CReqNotesDetail();
            System.Collections.Generic.List<ITServices.CApproveLog> logs = new System.Collections.Generic.List<ITServices.CApproveLog>();
            ITServices.CApproveLog log = new ITServices.CApproveLog();

            foreach (DataTable dt in ds.Tables)
            {
                ReportDataSource datasourceSummary = new ReportDataSource();
                datasourceSummary.Name = "Dt" + i.ToString();
                datasourceSummary.Value = (object)dt;

                if (i == 0)
                {
                    //Req Content
                    mainNotes.ReqDept = dt.Rows[0]["CostCenter"].ToString(); //"RB9T77";
                    mainNotes.ReqDeptName = dt.Rows[0]["DeptName"].ToString(); //"IT-TN";
                    mainNotes.FeeCode = dt.Rows[0]["CostCenter"].ToString(); //"RB9T77";
                    mainNotes.Deputy = dt.Rows[0]["Empid"].ToString(); //"RS0001356";
                    mainNotes.DeputyPhone = dt.Rows[0]["ExtnNo"].ToString(); //"566-36297";
                    mainNotes.DirectorNo = dt.Rows[0]["DeptHeadID"].ToString(); //"RS0001356";
                    mainNotes.DirectorEmail = dt.Rows[0]["DeptHeadEmailID"].ToString(); //"Muthiah.V@mail.foxconn.com";
                    mainNotes.ApproverDirectorEmail = dt.Rows[0]["DeptHeadEmailID"].ToString(); //"ganesan@foxconn.com";
                    
                    //Details Content
                    detail.EmpNo = dt.Rows[0]["Empid"].ToString(); //"RS0001356";
                    detail.EmpName = dt.Rows[0]["Empname"].ToString(); //"Muthiah.V";
                    detail.Position = dt.Rows[0]["SectionName"].ToString(); //"Software Developer";
                    detail.Phone = dt.Rows[0]["ExtnNo"].ToString(); //"566-36297";
                    detail.ReqType = "1";
                    detail.DoType = dt.Rows[0]["SuperNotesAcc"].ToString(); //"Add";
                    detail.MailType = "Mutual";
                    detail.FirstName = dt.Rows[0]["FirstName"].ToString(); //"";
                    detail.LastName = dt.Rows[0]["LastName"].ToString(); //"Muthiah.V";
                    detail.ReqEmail = dt.Rows[0]["SuperNotesMail"].ToString(); //"";
                    detail.CopyToEmail = dt.Rows[0]["SuperNotesMail"].ToString(); //"";
                    detail.Size = Convert.ToInt32(dt.Rows[0]["Size"].ToString()); //100;
                    detail.Memo = dt.Rows[0]["Purpose"].ToString(); //"test";

                }
                if (i == 1)
                {

                    //Approver Content
                    log.TID = 5;
                    log.ApproverID = dt.Rows[0]["ApproverID"].ToString(); //"RS0001356";
                    log.ApproverDisName = dt.Rows[0]["ApproverName"].ToString(); //"MUTHIAH V";
                    log.ApproveComment = dt.Rows[0]["Comment"].ToString(); //"";
                    log.ApproveDate = Convert.ToDateTime(dt.Rows[0]["ApprovedDate"].ToString()); //DateTime.Now;
                    logs.Add(log);

                    log = new ITServices.CApproveLog();
                    log.TID = 6;
                    log.ApproverID = dt.Rows[1]["ApproverID"].ToString(); //"RS0001356";
                    log.ApproverDisName = dt.Rows[1]["ApproverName"].ToString(); //"MUTHIAH V";
                    log.ApproveComment = dt.Rows[1]["Comment"].ToString(); //"";
                    log.ApproveDate = Convert.ToDateTime(dt.Rows[1]["ApprovedDate"].ToString()); //DateTime.Now;
                    logs.Add(log);

                    log = new ITServices.CApproveLog();
                    log.TID = 7;
                    log.ApproverID = dt.Rows[2]["ApproverID"].ToString(); //"RS0001356";
                    log.ApproverDisName = dt.Rows[2]["ApproverName"].ToString(); //"MUTHIAH V";
                    log.ApproveComment = dt.Rows[2]["Comment"].ToString(); //"";
                    log.ApproveDate = Convert.ToDateTime(dt.Rows[2]["ApprovedDate"].ToString()); //DateTime.Now;
                    logs.Add(log);

                    log = new ITServices.CApproveLog();
                    log.TID = 23;
                    log.ApproverID = dt.Rows[3]["ApproverID"].ToString(); //"RS0001356";
                    log.ApproverDisName = dt.Rows[3]["ApproverName"].ToString(); //"MUTHIAH V";
                    log.ApproveComment = dt.Rows[3]["Comment"].ToString(); //"";
                    log.ApproveDate = Convert.ToDateTime(dt.Rows[3]["ApprovedDate"].ToString()); //DateTime.Now;
                    logs.Add(log);

                }

                i++;

            }

            flag = rs.ThrowSuperNotes(mainNotes, detail, logs.ToArray(), out a);
            if (flag)
            {
                ds = Masmodel.GetDataSet("GetITServicePDSSData", "Appname@" + "SuperNotesReqSts" + "~PID@" + PID);
            }

            List<object> retObj = new List<object>();
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);

        }

        public ActionResult ITServiceInternetSuperNotes(string PID)
        {
            WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = "";
            string a = string.Empty;
            bool flag = false;

            DataSet ds = Masmodel.GetDataSet("GetITServicePDSSData", "Appname@" + "SuperNotesInternetReq" + "~PID@" + PID);
            int i = 0;
            ITServices.TRequestServiceSoapClient rs = new ITServices.TRequestServiceSoapClient();
            ITServices.CReqMainEmail mainEmail = new ITServices.CReqMainEmail();
            ITServices.CReqDetail detail = new ITServices.CReqDetail();
            System.Collections.Generic.List<ITServices.CApproveLog> logs = new System.Collections.Generic.List<ITServices.CApproveLog>();
            ITServices.CApproveLog log = new ITServices.CApproveLog();

            foreach (DataTable dt in ds.Tables)
            {
                ReportDataSource datasourceSummary = new ReportDataSource();
                datasourceSummary.Name = "Dt" + i.ToString();
                datasourceSummary.Value = (object)dt;

                if (i == 0)
                {
                    //Req Content
                    mainEmail.Category = dt.Rows[0]["InternetMailAcc"].ToString(); //"use";
                    mainEmail.ReqNote = dt.Rows[0]["Empid"].ToString(); //"test";
                    mainEmail.Account = dt.Rows[0]["InternetMailAccID"].ToString(); //"Muthiah.V";
                    mainEmail.EmailNotesType = "SuperNotes";
                    mainEmail.EmailNotesStyle = "Mutual";
                    mainEmail.EmailNotes = dt.Rows[0]["InternetMailAccID"].ToString(); //"Muthiah.V@mail.foxconn.com";
                    mainEmail.ApporvelDirectorEmail = dt.Rows[0]["DeptHeadEmailID"].ToString(); //"Muthiah.V@mail.foxconn.com";

                    //Details Content
                    detail.EmpNO = dt.Rows[0]["Empid"].ToString(); //"RS0001356";
                    detail.EmpName = dt.Rows[0]["Empname"].ToString(); //"Muthiah.V";
                    detail.Duty = dt.Rows[0]["SectionName"].ToString(); //"Software Developer";
                    detail.Longevity = dt.Rows[0]["SalaryGrade"].ToString(); //"E2";
                    detail.FeeCode = dt.Rows[0]["CostCenter"].ToString(); //"RB9T77";
                    detail.ReqDept = dt.Rows[0]["DeptName"].ToString(); //"IT-TN";
                    detail.Phone = dt.Rows[0]["ExtnNo"].ToString(); //"566-36297";
                    detail.NotesID = dt.Rows[0]["InternetMailAccID"].ToString(); //"Muthiah.V@mail.foxconn.com";

                }
                if (i == 1)
                {

                    //Approver Content
                    log.TID = 2;
                    log.ApproverID = dt.Rows[0]["ApproverID"].ToString(); //"RS0001356";
                    log.ApproverDisName = dt.Rows[0]["ApproverName"].ToString(); //"MUTHIAH V";
                    log.ApproveComment = dt.Rows[0]["Comment"].ToString(); //"";
                    log.ApproveDate = Convert.ToDateTime(dt.Rows[0]["ApprovedDate"].ToString()); //DateTime.Now;
                    logs.Add(log);

                    log = new ITServices.CApproveLog();
                    log.TID = 3;
                    log.ApproverID = dt.Rows[0]["ApproverID"].ToString(); //"RS0001356";
                    log.ApproverDisName = dt.Rows[0]["ApproverName"].ToString(); //"MUTHIAH V";
                    log.ApproveComment = dt.Rows[0]["Comment"].ToString(); //"";
                    log.ApproveDate = Convert.ToDateTime(dt.Rows[0]["ApprovedDate"].ToString()); //DateTime.Now;
                    logs.Add(log);

                    log = new ITServices.CApproveLog();
                    log.TID = 5;
                    log.ApproverID = dt.Rows[0]["ApproverID"].ToString(); //"RS0001356";
                    log.ApproverDisName = dt.Rows[0]["ApproverName"].ToString(); //"MUTHIAH V";
                    log.ApproveComment = dt.Rows[0]["Comment"].ToString(); //"";
                    log.ApproveDate = Convert.ToDateTime(dt.Rows[0]["ApprovedDate"].ToString()); //DateTime.Now;
                    logs.Add(log);

                    log = new ITServices.CApproveLog();
                    log.TID = 8;
                    log.ApproverID = dt.Rows[0]["ApproverID"].ToString(); //"RS0001356";
                    log.ApproverDisName = dt.Rows[0]["ApproverName"].ToString(); //"MUTHIAH V";
                    log.ApproveComment = dt.Rows[0]["Comment"].ToString(); //"";
                    log.ApproveDate = Convert.ToDateTime(dt.Rows[0]["ApprovedDate"].ToString()); //DateTime.Now;
                    logs.Add(log);

                    log = new ITServices.CApproveLog();
                    log.TID = 9;
                    log.ApproverID = dt.Rows[0]["ApproverID"].ToString(); //"RS0001356";
                    log.ApproverDisName = dt.Rows[0]["ApproverName"].ToString(); //"MUTHIAH V";
                    log.ApproveComment = dt.Rows[0]["Comment"].ToString(); //"";
                    log.ApproveDate = Convert.ToDateTime(dt.Rows[0]["ApprovedDate"].ToString()); //DateTime.Now;
                    logs.Add(log);

                }

                i++;

            }

            flag = rs.ThrowInternetEmail(mainEmail, detail, logs.ToArray(), out a);
            if (flag)
            {
                ds = Masmodel.GetDataSet("GetITServicePDSSData", "Appname@" + "SuperNotesInternetReqSts" + "~PID@" + PID);
            }
            List<object> retObj = new List<object>();
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);

        }

        public ActionResult ITServiceInternetAcc(string PID)
        {

            WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = "";
            string a = string.Empty;
            bool flag = false;

            DataSet ds = Masmodel.GetDataSet("GetITServicePDSSData", "Appname@" + "InternetAccountReq" + "~PID@" + PID);
            int i = 0;
            ITServices.TRequestServiceSoapClient rs = new ITServices.TRequestServiceSoapClient();
            ITServices.CReqMainWWW mainWWW = new ITServices.CReqMainWWW();
            ITServices.CReqDetail detail = new ITServices.CReqDetail();
            System.Collections.Generic.List<ITServices.CApproveLog> logs = new System.Collections.Generic.List<ITServices.CApproveLog>();
            ITServices.CApproveLog log = new ITServices.CApproveLog();
            foreach (DataTable dt in ds.Tables)
            {
                ReportDataSource datasourceSummary = new ReportDataSource();
                datasourceSummary.Name = "Dt" + i.ToString();
                datasourceSummary.Value = (object)dt;

                if (i == 0)
                {

                    //Req Content
                    mainWWW.Category = dt.Rows[0]["Category"].ToString(); //"use";
                    mainWWW.ReqNote = dt.Rows[0]["ReqNote"].ToString(); //"test";
                    mainWWW.UserID = dt.Rows[0]["UserID"].ToString(); //"RS0001356";
                    mainWWW.ReqLevel = dt.Rows[0]["ReqLevel"].ToString(); //"B";
                    mainWWW.GetTypes = dt.Rows[0]["GetTypes"].ToString(); //"1";

                    //Details Content
                    detail.EmpNO = dt.Rows[0]["Empid"].ToString(); //"RS0001356";
                    detail.EmpName = dt.Rows[0]["Empname"].ToString(); //"Muthiah.V";
                    detail.Duty = dt.Rows[0]["SectionName"].ToString(); //"Software Developer";
                    detail.Longevity = dt.Rows[0]["SalaryGrade"].ToString(); //"E2";
                    detail.FeeCode = dt.Rows[0]["CostCenter"].ToString(); //"RB9T77";
                    detail.ReqDept = dt.Rows[0]["DeptName"].ToString(); //"IT-TN";
                    detail.Phone = dt.Rows[0]["ExtnNo"].ToString(); //"566-36297";
                    detail.Mobilephone = dt.Rows[0]["PhoneNo"].ToString(); //"7708950836";
                    detail.NotesID = dt.Rows[0]["InternetMailAccID"].ToString(); //"Muthiah.V@mail.foxconn.com";

                }
                if (i == 1)
                {

                    //Approver Content

                    log.TID = 2;
                    log.ApproverID = dt.Rows[0]["ApproverID"].ToString(); //"RS0001356";
                    log.ApproverDisName = dt.Rows[0]["ApproverName"].ToString(); //"MUTHIAH V";
                    log.ApproveComment = dt.Rows[0]["Comment"].ToString(); //"";
                    log.ApproveDate = Convert.ToDateTime(dt.Rows[0]["ApprovedDate"].ToString()); //DateTime.Now;
                    logs.Add(log);

                    log = new ITServices.CApproveLog();
                    log.TID = 3;
                    log.ApproverID = dt.Rows[0]["ApproverID"].ToString(); //"RS0001356";
                    log.ApproverDisName = dt.Rows[0]["ApproverName"].ToString(); //"MUTHIAH V";
                    log.ApproveComment = dt.Rows[0]["Comment"].ToString(); //"";
                    log.ApproveDate = Convert.ToDateTime(dt.Rows[0]["ApprovedDate"].ToString()); //DateTime.Now;
                    logs.Add(log);

                    log = new ITServices.CApproveLog();
                    log.TID = 5;
                    log.ApproverID = dt.Rows[0]["ApproverID"].ToString(); //"RS0001356";
                    log.ApproverDisName = dt.Rows[0]["ApproverName"].ToString(); //"MUTHIAH V";
                    log.ApproveComment = dt.Rows[0]["Comment"].ToString(); //"";
                    log.ApproveDate = Convert.ToDateTime(dt.Rows[0]["ApprovedDate"].ToString()); //DateTime.Now;
                    logs.Add(log);

                    log = new ITServices.CApproveLog();
                    log.TID = 8;
                    log.ApproverID = dt.Rows[0]["ApproverID"].ToString(); //"RS0001356";
                    log.ApproverDisName = dt.Rows[0]["ApproverName"].ToString(); //"MUTHIAH V";
                    log.ApproveComment = dt.Rows[0]["Comment"].ToString(); //"";
                    log.ApproveDate = Convert.ToDateTime(dt.Rows[0]["ApprovedDate"].ToString()); //DateTime.Now;
                    logs.Add(log);

                    log = new ITServices.CApproveLog();
                    log.TID = 9;
                    log.ApproverID = dt.Rows[0]["ApproverID"].ToString(); //"RS0001356";
                    log.ApproverDisName = dt.Rows[0]["ApproverName"].ToString(); //"MUTHIAH V";
                    log.ApproveComment = dt.Rows[0]["Comment"].ToString(); //"";
                    log.ApproveDate = Convert.ToDateTime(dt.Rows[0]["ApprovedDate"].ToString()); //DateTime.Now;
                    logs.Add(log);

                }

                i++;

            }

            flag = rs.ThrowWWW(mainWWW, detail, logs.ToArray(), out a);
            List<object> retObj = new List<object>();
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);

        }

        public ActionResult GetITSERVICEQuery(string Site, string FormType, string FromDate, string ToDate, string Status, string PID)
        {
            List<object> retObj = new List<object>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataTable DT = Masmodel.GetData("GetITSERVICEQuery", "Site@" + Site + "~FormType@" + FormType + "~FromDate@" + FromDate + "~ToDate@" + ToDate + "~Status@" + Status + "~PID@" + PID + "~ModifiedBy@" + Session["UserID"].ToString());
            string res = Masmodel.Convert_DT_Json(DT);
            retObj.Add(res);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult GetITServiceReport(string Filter, string ReportTypes, string Empid, string Status, string FromDate, string ToDate, string Site, string PID, string ITServiceForm)
        {
            List<object> retObj = new List<object>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataTable DT = Masmodel.GetData("GetITSERVICEReport", "Filter@" + Filter + "~ReportTypes@" + ReportTypes + "~Empid@" + Empid + "~Status@" + Status + "~FromDate@" + FromDate + "~ToDate@" + ToDate + "~Site@" + Site + "~PID@" + PID + "~ITServiceForm@" + ITServiceForm);
            string res = Masmodel.Convert_DT_Json(DT);
            retObj.Add(res);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }


        public ActionResult ITServiceCancel(string PID)
        {
            bool ac = true;
            HRServices.PMSServicesSoapClient hr = new HRServices.PMSServicesSoapClient();
            TeamplateFacade.TeamplateFacade TW = new TeamplateFacade.TeamplateFacade();
            //TeamplateFacade.TeamplateFacadeSoapClient TW = new TeamplateFacade.TeamplateFacadeSoapClient();
            string IP = GetClientIPAddr();//hr.GetClintIP();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataSet ds = Masmodel.GetDataSet("GetITServiceCancelData", "PID@" + PID + "~ModifiedBy@" + Session["UserID"].ToString() + "~IP@" + IP);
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


        #endregion

        #region "Get IP Address"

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

        public static bool IsIPAddress(string IPAddr)
        {
            System.Net.IPAddress IP;
            return System.Net.IPAddress.TryParse(IPAddr, out IP);
        }

        #endregion

        #region "Resignation"

        public ActionResult GetUserInformation(string Empid, string Type)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            //retObj.Add(Masmodel.GetJsonData("SP_EmpDetails_Select", Empid));

            List<string> EmpLeaveType = Masmodel.GetJsonDataList("SP_EmpDetails_Select", "Empid@" + Empid + "~Type@" + Type);
            retObj.Add(EmpLeaveType[0]);

            return base.BuildJsonLarge(true, 200, "success", retObj);
        }
        public ActionResult GetRegReasonMasterData(string strValue)
        {
            WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            DataTable dtAppID = wf.GetData("GetRegReasonMasterData", "Master@" + strValue);
            string strJson = DataTableToJsonObj(dtAppID);
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }
        #endregion

        #region "Payment FIH"

        public ActionResult GetPayVoucherQuery(string PID, string VoucherNo, string FromDate, string ToDate, string DocumentNo, string Vendor, string Status)
        {
            List<object> retObj = new List<object>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataTable DT = Masmodel.GetData("GetPaymentVoucherQueryData", "PID@" + PID + "~VoucherNo@" + VoucherNo + "~FromDate@" + FromDate + "~ToDate@" + ToDate + "~DocumentNo@" + DocumentNo + "~Vendor@" + Vendor + "~Status@" + Status + "~ModifiedBy@" + Session["UserID"].ToString());
            string res = Masmodel.Convert_DT_Json(DT);
            retObj.Add(res);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult GetPayVoucherReport(string Filter, string Report, string PID, string VoucherNo, string FromDate, string ToDate, string DocumentNo, string Vendor, string Status)
        {
            List<object> retObj = new List<object>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataTable DT = Masmodel.GetData("SP_TNSReport_Fetch", "Filter@" + Filter + "~Report@" + Report + "~PID@" + PID + "~VoucherNo@" + VoucherNo + "~FromDate@" + FromDate + "~ToDate@" + ToDate + "~DocumentNo@" + DocumentNo + "~Vendor@" + Vendor + "~Status@" + Status + "~ModifiedBy@" + Session["UserID"].ToString());
            string res = Masmodel.Convert_DT_Json(DT);
            retObj.Add(res);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult TNSPayCancelData(string PID)
        {
            bool ac = true;
            HRServices.PMSServicesSoapClient hr = new HRServices.PMSServicesSoapClient();
            //TeamplateFacade.TeamplateFacadeSoapClient TW = new TeamplateFacade.TeamplateFacadeSoapClient();
            TeamplateFacade.TeamplateFacade TW = new TeamplateFacade.TeamplateFacade();
            string IP = GetClientIPAddr();//hr.GetClintIP();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataSet ds = Masmodel.GetDataSet("GetPayVoucherCancelData", "PID@" + PID + "~ModifiedBy@" + Session["UserID"].ToString() + "~IP@" + IP);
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

        #endregion

        #region "MMPrice"

        //public ActionResult GetExpenseQuery(string Site, string Plant, string Department, string BU, string CostCenter, string ExpenseType,
        //    string FromDate, string ToDate, string Status, string EIRNo, string PID)
        //{
        //    List<object> retObj = new List<object>();
        //    MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
        //    string res = Masmodel.GetExpenseQueryFormData(Site, Plant, Department, BU, CostCenter, ExpenseType,
        //     FromDate, ToDate, Status, EIRNo, PID);
        //    retObj.Add(res);
        //    return base.BuildJsonLarge(true, 200, "success", retObj);
        //}

        public ActionResult GetMMPriceQueryData(string Site, string FromDate, string ToDate, string PurchaseOrg, string VendorType, string Status, string PID)
        {
            List<object> retObj = new List<object>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataTable DT = Masmodel.GetData("SP_GetPriceInfoQuery", "Site@" + Site + "~FromDate@" + FromDate + "~ToDate@" + ToDate +
                "~PurchaseOrg@" + PurchaseOrg + "~VendorType@" + VendorType + "~Status@" + Status + "~PID@" + PID + "~ModifiedBy@" + Session["UserID"].ToString());
            string res = Masmodel.Convert_DT_Json(DT);
            retObj.Add(res);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult GetMMPriceReport(string Filter, string Report, string Site, string FromDate, string ToDate, string PurchaseOrg, string VendorType, string Status, string PID)
        {
            List<object> retObj = new List<object>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataTable DT = Masmodel.GetData("SP_PriceInforReport_Fetch", "Filter@" + Filter + "~Report@" + Report + "~Site@" + Site + "~FromDate@" + FromDate +
                "~ToDate@" + ToDate + "~PurchaseOrg@" + PurchaseOrg + "~VendorType@" + VendorType + "~Status@" + Status + "~PID@" + PID + "~ModifiedBy@" + Session["UserID"].ToString());
            string res = Masmodel.Convert_DT_Json(DT);
            retObj.Add(res);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult MMPriceInfoCancel(string PID)
        {
            bool ac = true;
            HRServices.PMSServicesSoapClient hr = new HRServices.PMSServicesSoapClient();
            //TeamplateFacade.TeamplateFacadeSoapClient TW = new TeamplateFacade.TeamplateFacadeSoapClient();
            TeamplateFacade.TeamplateFacade TW = new TeamplateFacade.TeamplateFacade();
            string IP = GetClientIPAddr();//hr.GetClintIP();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataSet ds = Masmodel.GetDataSet("GetMMPriceInfoCancelData", "PID@" + PID + "~ModifiedBy@" + Session["UserID"].ToString() + "~IP@" + IP);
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

        public DataTable GetUpdateMMAutoPost(string PID)
        {
            DataTable SAPDT = new DataTable();
            try
            {
                SAPDT = ClearApiCache_MMAutoPost(PID, Session["UserID"].ToString());
                SAPDT.TableName = "SAPData";
            }
            catch (Exception ex)
            {

            }
            return SAPDT;
        }

        public DataTable ClearApiCache_MMAutoPost(string PID, string UserID)
        {
            DataTable SAPBDT = new DataTable();
            try
            {

                MasterModel MasM = new MasterModel("");
                var webApiBase = (string)ConfigurationManager.AppSettings["WEBSocialAPIURL"];
                var apiPath = "api//MMInfoPricePost//MMInfoPricePostDownload";
                using (var client = new WebClient())
                {
                    var values = new NameValueCollection();
                    //for (int i = 0; i < dt.Rows.Count; i++)
                    //{
                    //    values["MaterialNo"] = dt.Rows[i]["MaterialNo"].ToString();
                    //    values["NofExMaterialSlip"] = dt.Rows[i]["NofExMaterialSlip"].ToString();
                    //    values["DocHeaderTxt"] = dt.Rows[i]["DocHeaderTxt"].ToString();
                    //    values["MovementType"] = dt.Rows[i]["MovementType"].ToString();
                    //    values["Plant"] = dt.Rows[i]["Plant"].ToString();
                    //    values["strloc"] = dt.Rows[i]["strloc"].ToString();
                    //    values["Qty"] = dt.Rows[i]["Qty"].ToString();
                    //    values["GLAccNo"] = dt.Rows[i]["GLAccNo"].ToString();
                    //    values["CostCenter"] = dt.Rows[i]["CostCenter"].ToString();
                    //    values["Reason"] = dt.Rows[i]["Reason"].ToString();
                    //    values["Item"] = dt.Rows[i]["Item"].ToString();

                    //    var response = client.UploadValues(webApiBase + apiPath, values);
                    //    var responseString = Encoding.Default.GetString(response);
                    //    responseString = responseString.Substring(0, responseString.LastIndexOf("]") + 1);
                    //    SAPBDT = (DataTable)JsonConvert.DeserializeObject(responseString, (typeof(DataTable)));
                    //}
                    values["PID"] = PID;
                    values["UserID"] = UserID;

                    var response = client.UploadValues(webApiBase + apiPath, values);
                    var responseString = Encoding.Default.GetString(response);
                    responseString = responseString.Substring(0, responseString.LastIndexOf("]") + 1);
                    SAPBDT = (DataTable)JsonConvert.DeserializeObject(responseString, (typeof(DataTable)));
                }

            }
            catch (Exception ex)
            {

            }
            return SAPBDT;
        }

        public ActionResult GetMMPriceInfoReport(string Filter, string ReportTypes, string Site, string Plant, string BU, string CostCenter, string ExpenseType, string Status,
                string FromDate, string ToDate, string ExpenseNo, string PID)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonExpenseReportData(Filter, ReportTypes, Site, Plant, BU, CostCenter, ExpenseType, Status, FromDate, ToDate, ExpenseNo, PID);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }


        #endregion

        #region "PM"
        public ActionResult SalesMasCancel(string PID)
        {
            bool ac = true;
            HRServices.PMSServicesSoapClient hr = new HRServices.PMSServicesSoapClient();
            //TeamplateFacade.TeamplateFacadeSoapClient TW = new TeamplateFacade.TeamplateFacadeSoapClient();
            TeamplateFacade.TeamplateFacade TW = new TeamplateFacade.TeamplateFacade();
            string IP = GetClientIPAddr();//hr.GetClintIP();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataSet ds = Masmodel.GetDataSet("GetInternalSalesMasCancel", "PID@" + PID + "~ModifiedBy@" + Session["UserID"].ToString() + "~IP@" + IP);

            return base.BuidJsonResult(true, "success");
        }
        public ActionResult GetInternalSalesPlan(string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            DataTable dt = Masmodel.GetMasJsonData("GetInternalSalesPlanData", Session["UserID"].ToString());
            MasterController mc = new MasterController();
            string strJson = mc.Convert_DT_Json(dt);
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);
            //string strJson = Masmodel.GetJsonData("GetInternalSalesPlanData", Session["UserID"].ToString());
            //retObj.Add(strJson);
            //retObj.Add(Masmodel.GetJsonData("GetInternalSalesPlanDataInfo", Session["UserID"].ToString()));
            //return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult GetSalesNotifications(string PID)
        {
            WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            DataTable dt = Masmodel.GetData("GetSalesNotifications", "PID@" + PID);
            if (dt.Rows[0]["Active"].ToString() == "True")
            {
                string msgs = wf.Sendsms(dt.Rows[0]["ContactNo"].ToString(), dt.Rows[0]["Msg"].ToString());
            }
            return base.BuildJsonLarge(true, 200, "success", retObj);

        }

        public ActionResult GetInternalSalesReport(string Filter, string ReportTypes, string UserDepartment, string Status, string FromDate, string ToDate, string PID, string EmpID, string Site)
        {
            List<object> retObj = new List<object>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataTable DT = Masmodel.GetData("SP_InternalSalesReport_Fetch", "Filter@" + Filter + "~Report@" + ReportTypes + "~UserDepartment@" + UserDepartment + "~Status@" + Status +
                "~FromDate@" + FromDate + "~ToDate@" + ToDate + "~PID@" + PID + "~EmpID@" + EmpID + "~Site@" + Site + "~ModifiedBy@" + Session["UserID"].ToString());
            string res = Masmodel.Convert_DT_Json(DT);
            retObj.Add(res);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult GetInternalSalesMasPlan(string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            DataTable dt = Masmodel.GetMasJsonData("GetInternalSalesPlanMasterData", Session["UserID"].ToString());
            MasterController mc = new MasterController();
            string strJson = mc.Convert_DT_Json(dt);
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }
        public ActionResult GetInternalSalesMaster(string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            DataTable dt = Masmodel.GetMasJsonData("GetInternalSalesMaster", Session["UserID"].ToString());
            MasterController mc = new MasterController();
            string strJson = mc.Convert_DT_Json(dt);
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);
            //string strJson = Masmodel.GetJsonData("GetInternalSalesPlanData", Session["UserID"].ToString());
            //retObj.Add(strJson);
            //retObj.Add(Masmodel.GetJsonData("GetInternalSalesPlanDataInfo", Session["UserID"].ToString()));
            //return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        #endregion

      
        #region "RTV EDCS"

        public ActionResult GetEDCSReport(string Filter, string ReportTypes, string Site, string Project, string LegalEntity, string Status, string FromDate, string ToDate, string EDCSNo, string PID)
        {
            List<object> retObj = new List<object>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataTable DT = Masmodel.GetData("SP_EDCSReport_Fetch", "Filter@" + Filter + "~Report@" + ReportTypes + "~PID@" + PID + "~EDCSNo@" + EDCSNo + "~FromDate@" + FromDate + "~ToDate@" + ToDate + "~Project@" + Project + "~Site@" + Site + "~LegalEntity@" + LegalEntity + "~Status@" + Status + "~ModifiedBy@" + Session["UserID"].ToString());
            string res = Masmodel.Convert_DT_Json(DT);
            retObj.Add(res);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public JsonResult HeaderDataUpdate(string PID, string strQuery)
        {
            string res = string.Empty;
            List<object> retObj = new List<object>();
            try
            {
                MasterModel mas = new MasterModel(Session["UserID"].ToString());
                DataTable dt = mas.GetData("sp_HeaderDataUpdate", "strQuery@" + strQuery);


            }
            catch (Exception ex)
            {

            }
            return base.BuildJsonLarge(true, 200, "success", res);
        }
        public ActionResult GetRTVReport(string Filter, string ReportTypes, string Project, string Site, string Status, string ExternalProvider,
            string FromDate, string ToDate, string RTVNo, string EDCSNo, string PID)
        {
            List<object> retObj = new List<object>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataTable DT = Masmodel.GetData("SP_RTVReport_Fetch", "Filter@" + Filter + "~Report@" + ReportTypes + "~Project@" + Project + "~Site@" + Site +
                "~Status@" + Status + "~ExternalProvider@" + ExternalProvider + "~FromDate@" + FromDate + "~ToDate@" + ToDate + "~RTVNo@" + RTVNo +
                "~EDCSNo@" + EDCSNo + "~ModifiedBy@" + Session["UserID"].ToString());
            string res = Masmodel.Convert_DT_Json(DT);
            retObj.Add(res);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }
        public ActionResult RTVVendorRemoveData(string PID)
        {
            bool ac = true;
            HRServices.PMSServicesSoapClient hr = new HRServices.PMSServicesSoapClient();
            //TeamplateFacade.TeamplateFacadeSoapClient TW = new TeamplateFacade.TeamplateFacadeSoapClient();
            TeamplateFacade.TeamplateFacade TW = new TeamplateFacade.TeamplateFacade();
            string IP = GetClientIPAddr();//hr.GetClintIP();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataSet ds = Masmodel.GetDataSet("RTVVendorRemoveData", "PID@" + PID + "~ModifiedBy@" + Session["UserID"].ToString() + "~IP@" + IP);

            return base.BuidJsonResult(true, "success");
        }
        public ActionResult GetRTVVendorView(string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            DataTable dt = Masmodel.GetMasJsonData("GetRTVVendorView", Session["UserID"].ToString());
            MasterController mc = new MasterController();
            string strJson = mc.Convert_DT_Json(dt);
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }
        public ActionResult GetRTVMasterData(string strValue)
        {
            WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            DataTable dtAppID = wf.GetData("GetRTVMasterData", "Master@" + strValue);
            string strJson = DataTableToJsonObj(dtAppID);
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }
        public ActionResult GetEDCSMasterData(string strValue)
        {

            WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
            List<object> retObj = new List<object>();
            DataTable dtAppID = wf.GetData("GetEDCSMasterData", "Master@" + strValue);
            string strJson = DataTableToJsonObj(dtAppID);
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }
        public ActionResult GetEDCSQueryData(string PID, string EDCSNo, string Project, string Site, string ExternalProvider, string Status, string FromDate, string ToDate)
        {
            List<object> retObj = new List<object>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataTable DT = Masmodel.GetData("SP_GetEDCSQuery", "PID@" + PID + "~EDCSNo@" + EDCSNo + "~Project@" + Project + "~Site@" + Site +
            "~ExternalProvider@" + ExternalProvider + "~Status@" + Status + "~FromDate@" + FromDate + "~ToDate@" + ToDate + "~ModifiedBy@" + Session["UserID"].ToString());
            string res = Masmodel.Convert_DT_Json(DT);
            retObj.Add(res);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }
        public ActionResult EDCSCancel(string PID)
        {
            bool ac = true;
            HRServices.PMSServicesSoapClient hr = new HRServices.PMSServicesSoapClient();
            //TeamplateFacade.TeamplateFacadeSoapClient TW = new TeamplateFacade.TeamplateFacadeSoapClient();
            TeamplateFacade.TeamplateFacade TW = new TeamplateFacade.TeamplateFacade();
            string IP = GetClientIPAddr();//hr.GetClintIP();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataSet ds = Masmodel.GetDataSet("GetEDCSCancelData", "PID@" + PID + "~ModifiedBy@" + Session["UserID"].ToString() + "~IP@" + IP);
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
        public ActionResult GetRTVPODetails(string PONo)
        {

            Session["DOCGUID"] = "";
            List<string> retObj = new List<string>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataTable SAPDT = ClearApiCache_RTVPO(PONo);
            if (SAPDT.Rows.Count > 0)
            {
                string strJson = DataTableToJsonObj(SAPDT);
                retObj.Add(strJson);
            }
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }
        public DataTable ClearApiCache_RTVPO(string PONo)
        {
            DataTable SAPBDT = new DataTable();
            try
            {

                MasterModel MasM = new MasterModel("");
                var webApiBase = (string)ConfigurationManager.AppSettings["WEBSocialAPIURL"];
                var apiPath = "api//RTVPO//RTVPODownload";
                using (var client = new WebClient())
                {
                    var values = new NameValueCollection();
                    values["POPRNO"] = PONo;
                    var response = client.UploadValues(webApiBase + apiPath, values);
                    var responseString = Encoding.Default.GetString(response);
                    responseString = responseString.Substring(0, responseString.LastIndexOf("]") + 1);
                    SAPBDT = (DataTable)JsonConvert.DeserializeObject(responseString, (typeof(DataTable)));
                }

            }
            catch (Exception ex)
            {

            }
            return SAPBDT;
        }
        public ActionResult GetPOBOEDetails(string BOENo, string CompanyCode)
        {

            Session["DOCGUID"] = "";
            List<string> retObj = new List<string>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());

            DataTable SAPDT = ClearApiCache_POBOE(BOENo, CompanyCode);
            if (SAPDT.Rows.Count > 0)
            {
                string strJson = DataTableToJsonObj(SAPDT);
                retObj.Add(strJson);
            }
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }
        public DataTable ClearApiCache_POBOE(string BOENo, string CompanyCode)
        {
            DataTable SAPBDT = new DataTable();
            try
            {

                MasterModel MasM = new MasterModel("");
                var webApiBase = (string)ConfigurationManager.AppSettings["WEBSocialAPIURL"];
                var apiPath = "api//POBOE//POBOEDownload";
                using (var client = new WebClient())
                {
                    var values = new NameValueCollection();
                    values["BOENo"] = BOENo;
                    values["MaterialNo"] = "";
                    values["CompanyCode"] = CompanyCode;

                    var response = client.UploadValues(webApiBase + apiPath, values);
                    var responseString = Encoding.Default.GetString(response);
                    responseString = responseString.Substring(0, responseString.LastIndexOf("]") + 1);
                    SAPBDT = (DataTable)JsonConvert.DeserializeObject(responseString, (typeof(DataTable)));
                }

            }
            catch (Exception ex)
            {

            }
            return SAPBDT;
        }
        public ActionResult GetEDCSReqData(string Empid)
        {
            WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            DataTable dtAppID = wf.GetData("GetEDCSReqData", "Empid@" + Empid);
            string strJson = DataTableToJsonObj(dtAppID);
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult GetEDCSPdfReport(string PID)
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
                DataSet ds = mas.GetDataSet("GetEDCSData", "PID@" + PID);
                LocalReport LocalReport = new LocalReport();
                //ReportDataSource datasourceSummary = new ReportDataSource();
                string rPath = Path.GetDirectoryName(new System.Uri(System.Reflection.Assembly.GetExecutingAssembly().CodeBase).LocalPath) + "\\Views\\Report\\EDCS.rdlc";
                using (StreamReader rdlcSR = new StreamReader(rPath))
                {

                    LocalReport.LoadReportDefinition(rdlcSR);
                    LocalReport.Refresh();
                }
                int i = 1;
                foreach (DataTable dt in ds.Tables)
                {

                    ReportDataSource datasourceSummary = new ReportDataSource();
                    datasourceSummary.Name = "Dt" + i.ToString();
                    datasourceSummary.Value = (object)dt;
                    LocalReport.DataSources.Add(datasourceSummary);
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

                filename = string.Format("{0}.{1}", "EDCS-" + PID, "pdf");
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


        #endregion

        #region "AOD"
        public ActionResult GetAODDoc(string PID)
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
                DataSet ds = mas.GetDataSet("GetAODData", "PID@" + PID);
                LocalReport LocalReport = new LocalReport();
                //ReportDataSource datasourceSummary = new ReportDataSource();
                string rPath = Path.GetDirectoryName(new System.Uri(System.Reflection.Assembly.GetExecutingAssembly().CodeBase).LocalPath) + "\\Views\\Report\\AOD.rdlc";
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

                filename = string.Format("{0}.{1}", "AOD-" + PID, "pdf");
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

        public ActionResult GetAODMasterData(string strValue)
        {

            WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
            List<object> retObj = new List<object>();
            DataTable dtAppID = wf.GetData("GetAODMasterData", "Master@" + strValue);
            string strJson = DataTableToJsonObj(dtAppID);
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult GetAODQueryData(string Site, string Project, string Plant, string Department, string ExternalProvider, string Status, string FromDate, string ToDate, string AODNo, string PID)
        {
            List<object> retObj = new List<object>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataTable DT = Masmodel.GetData("SP_GetAODQuery", "PID@" + PID + "~AODNo@" + AODNo + "~Project@" + Project + "~Site@" + Site +
             "~Plant@" + Plant + "~Department@" + Department + "~ExternalProvider@" + ExternalProvider + "~Status@" + Status + "~FromDate@" + FromDate + "~ToDate@" + ToDate + "~ModifiedBy@" + Session["UserID"].ToString());
            string res = Masmodel.Convert_DT_Json(DT);
            retObj.Add(res);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }
        public ActionResult AODCancel(string PID)
        {
            bool ac = true;
            HRServices.PMSServicesSoapClient hr = new HRServices.PMSServicesSoapClient();
           // TeamplateFacade.TeamplateFacadeSoapClient TW = new TeamplateFacade.TeamplateFacadeSoapClient();
            TeamplateFacade.TeamplateFacade TW = new TeamplateFacade.TeamplateFacade();
            string IP = GetClientIPAddr();//hr.GetClintIP();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataSet ds = Masmodel.GetDataSet("GetAODCancelData", "PID@" + PID + "~ModifiedBy@" + Session["UserID"].ToString() + "~IP@" + IP);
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

        public ActionResult GetAODReport(string Filter, string ReportTypes, string Site, string Project, string Plant, string Department, string ExternalProvider, string Status, string FromDate, string ToDate, string AODNo, string PID)
        {
            List<object> retObj = new List<object>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataTable DT = Masmodel.GetData("SP_AODReport_Fetch", "Filter@" + Filter + "~Report@" + ReportTypes + "~PID@" + PID + "~AODNo@" + AODNo + "~Project@" + Project + "~Site@" + Site +
             "~Plant@" + Plant + "~Department@" + Department + "~ExternalProvider@" + ExternalProvider + "~Status@" + Status + "~FromDate@" + FromDate + "~ToDate@" + ToDate + "~ModifiedBy@" + Session["UserID"].ToString());
            string res = Masmodel.Convert_DT_Json(DT);
            retObj.Add(res);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult GetAODMaster(string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            DataTable dt = Masmodel.GetMasJsonData("GetAODMaster", Session["UserID"].ToString());
            MasterController mc = new MasterController();
            string strJson = mc.Convert_DT_Json(dt);
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult AODApproverRemoveData(string PID)
        {
            bool ac = true;
            HRServices.PMSServicesSoapClient hr = new HRServices.PMSServicesSoapClient();
            TeamplateFacade.TeamplateFacade TW = new TeamplateFacade.TeamplateFacade();
            //TeamplateFacade.TeamplateFacadeSoapClient TW = new TeamplateFacade.TeamplateFacadeSoapClient();
            string IP = GetClientIPAddr();//hr.GetClintIP();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataSet ds = Masmodel.GetDataSet("GetAODApproverRemoveData", "PID@" + PID + "~ModifiedBy@" + Session["UserID"].ToString() + "~IP@" + IP);

            return base.BuidJsonResult(true, "success");
        }

        #endregion

        #region "MRF"
        public ActionResult loadEmpMasterData(string Empid)
        {
            List<object> retObj = new List<object>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataTable DT = Masmodel.GetData("Get_MRFEmp_Details", "Empid@" + Session["UserID"].ToString());
            string res = Masmodel.Convert_DT_Json(DT);
            retObj.Add(res);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult GetMRFReport(string Filter, string ReportTypes, string Site, string Type, string Status, string FromDate, string ToDate, string PID)
        {
            List<object> retObj = new List<object>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataTable DT = Masmodel.GetData("SP_MRFReport_Fetch", "Filter@" + Filter + "~Report@" + ReportTypes + "~PID@" + PID + "~Type@" + Type + "~Site@" + Site +
             "~Status@" + Status + "~FromDate@" + FromDate + "~ToDate@" + ToDate + "~ModifiedBy@" + Session["UserID"].ToString());
            string res = Masmodel.Convert_DT_Json(DT);
            retObj.Add(res);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public JsonResult ImportReplaceData(List<string> tbl, string Empid, string PID)
        {
            try
            {

                List<object> retObj = new List<object>();
                List<string> retError = new List<string>();
                List<string> FormData = new List<string>();
                string userId = Session["UserID"].ToString(); //TempData.Peek("UserID") as string;

                WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                Import imp = new Import();

                DataTable datas1 = new DataTable();
                datas1.TableName = "Master";
                datas1.Columns.Add("Empid", System.Type.GetType("System.String"));
                datas1.Columns.Add("Remark", System.Type.GetType("System.String"));

                try
                {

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

                DataTable dt = tf.GetDTImport(datas1, "CheckImport_MRFReplacement", PID, Empid);
                return base.BuildJsonLarge(true, 200, "success", retObj);

            }
            catch (Exception ex)
            {
                return base.BuildJson(false, 200, "Error", ex.Message.ToString());
            }
        }

        public ActionResult Dynamicaccess_WithoutDB(List<string> Lst)
        {
            MasterModel mas = new MasterModel(Session["UserID"].ToString());
            DataTable datas = new DataTable();

            if (Session["CandidateData"] == null)
            {
                datas.TableName = "Candidate";
                datas.Columns.Add("Position_JobCategory", typeof(string));
                datas.Columns.Add("Major_Profession", typeof(string));
                datas.Columns.Add("DOJ", typeof(string));
                datas.Columns.Add("Degree", typeof(string));
                datas.Columns.Add("SalaryGrade", typeof(string));
                datas.Columns.Add("MgmtTitle", typeof(string));
                datas.Columns.Add("No_Needed", typeof(string));
                datas.Columns.Add("Gender", typeof(string));
                datas.Columns.Add("Exp", typeof(string));
                datas.Columns.Add("Remark", typeof(string));

            }
            else
            {
                datas = Session["CandidateData"] as DataTable;
            }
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

            Session["CandidateData"] = datas;

            MasterController mc = new MasterController();
            string strJson = mc.Convert_DT_Json(datas);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }

        public ActionResult Dynamicaccess_WithDB(List<string> Lst)
        {
            MasterModel mas = new MasterModel(Session["UserID"].ToString());
            DataTable datas = new DataTable();

            string[] strValues = Lst[0].Split('~');
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataTable DT = Masmodel.GetData("Get_MRFREmp_Details", "Empid@" + strValues[1] + "~Para1@" + strValues[3]);

            if (Session["ReplacementData"] == null)
            {
                datas.TableName = "Replacement";
                datas = DT;
            }
            else
            {
                datas = Session["ReplacementData"] as DataTable;
                DataRow dr = datas.NewRow();
                dr.ItemArray = DT.Rows[0].ItemArray;
                datas.Rows.Add(dr);
            }

            //Lst.ForEach(d =>
            //{
            //    string[] Cols = d.Split('$');
            //    DataRow dr = datas.NewRow();
            //    foreach (string str in Cols)
            //    {
            //        string[] rwdata = str.Split('~');
            //        dr[rwdata[0]] = rwdata[1];
            //    }
            //    datas.Rows.Add(dr);

            //});

            Session["ReplacementData"] = datas;

            MasterController mc = new MasterController();
            string strJson = mc.Convert_DT_Json(datas);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }

        

        #endregion
        #region "PO"

        public ActionResult VendorMappingRemove(string PID)
        {
            bool ac = true;
            HRServices.PMSServicesSoapClient hr = new HRServices.PMSServicesSoapClient();
            //TeamplateFacade.TeamplateFacadeSoapClient TW = new TeamplateFacade.TeamplateFacadeSoapClient();
            TeamplateFacade.TeamplateFacade TW = new TeamplateFacade.TeamplateFacade();
            string IP = GetClientIPAddr();//hr.GetClintIP();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataSet ds = Masmodel.GetDataSet("GetVendorMappingRemoveData", "PID@" + PID + "~ModifiedBy@" + Session["UserID"].ToString() + "~IP@" + IP);

            return base.BuidJsonResult(true, "success");
        }

        public ActionResult GetVendorMapping(string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            DataTable dt = Masmodel.GetMasJsonData("GetVendorMapping", Session["UserID"].ToString());
            MasterController mc = new MasterController();
            string strJson = mc.Convert_DT_Json(dt);
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }
        public ActionResult GetEsignPDFID(string AppName, string PID, string XML, string TempName)
        {
            bool action = true;
            EsignService.EsignServiceSoapClient Esign = new EsignService.EsignServiceSoapClient();
            WFServices.WFServicesSoapClient WF = new WFServices.WFServicesSoapClient();
            ESignWSE.ESignWSE WebSign = new ESignWSE.ESignWSE();
            string strxml = Esign.GenDocument(AppName, PID, XML);
            string i = WebSign.PutXMLFile(strxml, TempName);
            if(i== null || i == "")
            {
                action = false;
            }
            string strJson = WF.GetJsonGetUpdateEsignPDFID(AppName, PID, i.ToString());
            return base.BuildJsonLarge(action, 200, "success", strJson);
        }

        public ActionResult GetESignName()
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetESignName(Session["UserID"].ToString());
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }


        public ActionResult SignPDFIDOLD(List<string> Ids, string AppId)
        {
            EsignService.EsignServiceSoapClient Esign = new EsignService.EsignServiceSoapClient();
            WFServices.WFServicesSoapClient WF = new WFServices.WFServicesSoapClient();

            DataTable PIDList = new DataTable();
            PIDList.TableName = "PID";
            PIDList = ConvertListToDataTable(Ids);

            string PdfID = "2020b8d8-8aec-16de-8754-9c19bc36f2f1"; //WF.GetJsonGetUpdateEsignPDFID(PID);
            string TaskID = "5";//WF.GetJsonGetUpdateEsignPDFID(PID);

            string StrSignPDF = Esign.GetSignedPDF(PdfID);

            List<object> retObj = new List<object>();
            string userId = Session["UserID"].ToString();
            string ESignname = "";  //= WF.GetESignName(userId);
            List<Dictionary<string, object>> rows = new List<Dictionary<string, object>>();

            try
            {
                WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                retObj.Add(StrSignPDF);
                retObj.Add("Muthiah V");
                retObj.Add("Sign" + TaskID);
            }
            catch (Exception exception)
            {

            }

            return base.BuildJsonLarge(true, 200, "success", retObj);

        }

        public ActionResult GetPOReport(string Filter, string ReportTypes, string UserID, string PID, string PONumber, string VendorCode,
          string VendorName, string Status, string POType, string BUCode, string FromDate, string ToDate, string PRTrackingNo, string POFromDate, string POToDate)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonPOReportData(Filter, ReportTypes, UserID, PID, PONumber, VendorCode,
             VendorName, Status, POType, BUCode, FromDate, ToDate, PRTrackingNo, POFromDate, POToDate);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }

        public ActionResult POCancel(string PID)
        {
            HRServices.PMSServicesSoapClient hr = new HRServices.PMSServicesSoapClient();
            string IP = GetClientIPAddr();//hr.GetClintIP();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataSet ds = Masmodel.GetDataSet("GetNonBOMPOCancelData", "PID@" + PID + "~ModifiedBy@" + Session["UserID"].ToString() + "~IP@" + IP);
            return base.BuidJsonResult(true, "success");
        }
        public ActionResult GetEsignPDF(string PID)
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

                ESignWSE.ESignWSE eSign = new ESignWSE.ESignWSE();
                LocalReport LocalReport = new LocalReport();
                MasterModel mas = new MasterModel(Session["UserID"].ToString());
                DataSet ds = mas.GetDataSet("GeteSignPDFDownloadData", "PID@" + PID);
                string LINK = ds.Tables[0].Rows[0]["EsignPDF"].ToString();
                byte[] buffer = null; string PDFs = LINK; string[] PDFPO = PDFs.Split('^');

                string PDF = PDFPO[0];
                string Pdfname = PDFPO[1];

                buffer = eSign.GetFileStreamByID(PDF);
                //FileStream fs = new FileStream(@"d:\" + PO + ".pdf", FileMode.Create);
                //fs.Seek(0, SeekOrigin.Begin);
                //fs.Write(buffer, 0, buffer.Length);                
                Response.ClearHeaders();
                Response.Clear();
                Response.AddHeader("Content-Disposition", "attachment;filename=" + Pdfname + ".pdf");
                Response.BinaryWrite(buffer);
                Response.Flush();
                Response.End();

                //Response.Write("<script type='text/javascript'>window.open('" + LINK + "');</script>");
                //Response.End();
            }
            catch (Exception ex)
            {

            }
            return BuidJsonResult(true, Response);
        }

        public ActionResult GetPOQueryFormData(string PID, string PONo, string PRNo, string VendorCode, string VendorName, string Status, string FromDate, string ToDate, string POFromDate, string POToDate, string Proposer, string BUCode)
        {

            List<object> retObj = new List<object>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string res = Masmodel.GetPOQueryFormData(PID, PONo, PRNo, VendorCode, VendorName, Status, FromDate, ToDate, POFromDate, POToDate, Proposer, BUCode);
            retObj.Add(res);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }
        
        public ActionResult GetReEsignPDFID(string AppName, string PID, string PDFID)
        {

            WFServices.WFServicesSoapClient WF = new WFServices.WFServicesSoapClient();
            string strJson = WF.GetJsonGetUpdateEsignPDFID(AppName, PID, PDFID);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }

        public ActionResult SignPDFID(List<string> Ids, string AppId)
        {
            EsignService.EsignServiceSoapClient Esign = new EsignService.EsignServiceSoapClient();
            WFServices.WFServicesSoapClient WF = new WFServices.WFServicesSoapClient();


            DataTable PIDList = new DataTable();
            PIDList.TableName = "PID";
            PIDList = ConvertListToDataTable(Ids);


            // string PdfID = "20191013-1e52-1e29-a65c-a071aa8ec77f";//WF.GetJsonGetUpdateEsignPDFID(PID);
            //string TaskID = "4";//WF.GetJsonGetUpdateEsignPDFID(PID);

            //string StrSignPDF = Esign.GetSignedPDF(PdfID);

            //List<object> retObj = new List<object>();
            string userId = Session["UserID"].ToString();
            //string ESignname = WF.GetESignName(userId);
            //List<Dictionary<string, object>> rows = new List<Dictionary<string, object>>();

            string strJson = string.Empty;
            try
            {

                WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                strJson = tf.GetESignName(Session["UserID"].ToString(), PIDList.Rows[0][0].ToString());
                //retObj.Add(StrSignPDF);
                //retObj.Add("Muthiah V");
                //retObj.Add("Sign" + TaskID);

            }
            catch (Exception exception)
            {
                string exss = exception.Message;
                Response.StatusCode = (int)HttpStatusCode.BadRequest;
                return Json("Upload failed");
            }

            return base.BuildJsonLarge(true, 200, "success", strJson);

        }
        public ActionResult UpdateAckPO(string PONo, string Ack)
        {
            string IP = GetClientIPAddr();//hr.GetClintIP();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataSet ds = Masmodel.GetDataSet("SP_UpdatePOAck", "PONo@" + PONo + "~Ack@" + Ack + "~IP@" + IP);
            return base.BuildJsonLarge(true, 200, "success", IP);
        }

        public ActionResult GetUpdateSignPDFID(string strpdfId, string strPID, string AppName)
        {
            EsignService.EsignServiceSoapClient Esign = new EsignService.EsignServiceSoapClient();
            string EsignPDF = Esign.GetSignedPDF(strpdfId);
            GetReEsignPDFID(AppName, strPID, EsignPDF);
            return base.BuildJsonLarge(true, 200, "success", EsignPDF);

        }

        public ActionResult GetSupplierPOData(string PONumber, string VendorCode, string POFromDate, string POToDate)
        {
            List<object> retObj = new List<object>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataTable DT = Masmodel.GetData("SP_GetSupplierPOData", "PONumber@" + PONumber + "~VendorCode@" + VendorCode + "~POFromDate@" + POFromDate + "~POToDate@" + POToDate);
            string res = Masmodel.Convert_DT_Json(DT);
            retObj.Add(res);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult GetSupplierPOMail(string PID)
        {
            //TeamplateFacade.TeamplateFacadeSoapClient tf = new TeamplateFacade.TeamplateFacadeSoapClient();
            TeamplateFacade.TeamplateFacade tf = new TeamplateFacade.TeamplateFacade();
            List<object> retObj = new List<object>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataTable dt = Masmodel.GetData("SP_GetSupplierPOMail", "PID@" + PID);
            tf.SendSimpleEmail(dt.Rows[0]["MailFrom"].ToString(), dt.Rows[0]["MailTo"].ToString(), dt.Rows[0]["CC"].ToString(), dt.Rows[0]["Sub"].ToString(), dt.Rows[0]["Body"].ToString(), "");
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }



        #endregion


        public ActionResult GetPInfoReport(string EmpId, string FromDate, string ToDate, string PID, string Info_Type, string Site, string Status)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonPInfoReportData(EmpId, FromDate, ToDate, PID, Info_Type, Site, Status);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }

        #region "P2P"


        public ActionResult GetP2PQuery(string LegalEntity, string Site, string Project, string FromDate, string ToDate, string Status, string P2PNo, string PID)
        {
            List<object> retObj = new List<object>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataTable DT = Masmodel.GetData("GetP2PQueryData", "PID@" + PID + "~P2PNo@" + P2PNo + "~FromDate@" + FromDate + "~ToDate@" + ToDate + "~Project@" + Project + "~Site@" + Site + "~LegalEntity@" + LegalEntity + "~Status@" + Status + "~ModifiedBy@" + Session["UserID"].ToString());
            string res = Masmodel.Convert_DT_Json(DT);
            retObj.Add(res);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }
        public ActionResult GetP2PReport(string Filter, string ReportTypes, string Site, string Project, string LegalEntity, string Status, string FromDate, string ToDate, string P2PNo, string PID)
        {
            List<object> retObj = new List<object>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataTable DT = Masmodel.GetData("SP_P2PReport_Fetch", "Filter@" + Filter + "~Report@" + ReportTypes + "~PID@" + PID + "~P2PNo@" + P2PNo + "~FromDate@" + FromDate + "~ToDate@" + ToDate + "~Project@" + Project + "~Site@" + Site + "~LegalEntity@" + LegalEntity + "~Status@" + Status + "~ModifiedBy@" + Session["UserID"].ToString());
            string res = Masmodel.Convert_DT_Json(DT);
            retObj.Add(res);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult P2PCancel(string PID)
        {
            bool ac = true;
            HRServices.PMSServicesSoapClient hr = new HRServices.PMSServicesSoapClient();
            //TeamplateFacade.TeamplateFacadeSoapClient TW = new TeamplateFacade.TeamplateFacadeSoapClient();
            TeamplateFacade.TeamplateFacade TW = new TeamplateFacade.TeamplateFacade();
            string IP = GetClientIPAddr();//hr.GetClintIP();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataSet ds = Masmodel.GetDataSet("GetP2PCancelData", "PID@" + PID + "~ModifiedBy@" + Session["UserID"].ToString() + "~IP@" + IP);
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

        public ActionResult GetP2PDoc(string PID)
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
                DataSet ds = mas.GetDataSet("GetP2PData", "PID@" + PID);
                LocalReport LocalReport = new LocalReport();
                //ReportDataSource datasourceSummary = new ReportDataSource();
                string rPath = Path.GetDirectoryName(new System.Uri(System.Reflection.Assembly.GetExecutingAssembly().CodeBase).LocalPath) + "\\Views\\Report\\P2P.rdlc";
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

                filename = string.Format("{0}.{1}", "P2P-" + PID, "pdf");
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


        public ActionResult GetStrLocation(string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            DataTable dt = Masmodel.GetMasJsonData("GetStrLocation", Session["UserID"].ToString());
            MasterController mc = new MasterController();
            string strJson = mc.Convert_DT_Json(dt);
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }
        public ActionResult StrRemoveData(string PID)
        {
            bool ac = true;
            HRServices.PMSServicesSoapClient hr = new HRServices.PMSServicesSoapClient();
            //TeamplateFacade.TeamplateFacadeSoapClient TW = new TeamplateFacade.TeamplateFacadeSoapClient();
            TeamplateFacade.TeamplateFacade TW = new TeamplateFacade.TeamplateFacade();
            string IP = GetClientIPAddr();//hr.GetClintIP();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataSet ds = Masmodel.GetDataSet("GetStrRemoveData", "PID@" + PID + "~ModifiedBy@" + Session["UserID"].ToString() + "~IP@" + IP);

            return base.BuidJsonResult(true, "success");
        }

        public ActionResult MCRemoveData(string PID)
        {
            bool ac = true;
            HRServices.PMSServicesSoapClient hr = new HRServices.PMSServicesSoapClient();
            //TeamplateFacade.TeamplateFacadeSoapClient TW = new TeamplateFacade.TeamplateFacadeSoapClient();
            TeamplateFacade.TeamplateFacade TW = new TeamplateFacade.TeamplateFacade();
            string IP = GetClientIPAddr();//hr.GetClintIP();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataSet ds = Masmodel.GetDataSet("GetMCRemoveData", "PID@" + PID + "~ModifiedBy@" + Session["UserID"].ToString() + "~IP@" + IP);

            return base.BuidJsonResult(true, "success");
        }
        public ActionResult GetMC(string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            DataTable dt = Masmodel.GetMasJsonData("GetMC", Session["UserID"].ToString());
            MasterController mc = new MasterController();
            string strJson = mc.Convert_DT_Json(dt);
            retObj.Add(strJson);
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public DataTable GetUpdateP2PAutoPost(string PID)
        {
            DataTable PODT = new DataTable();
            DataTable DT = new DataTable(); DataTable TDT = new DataTable();
            Session["DOCGUID"] = "";
            List<string> retObj = new List<string>();
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            TDT.TableName = "TempPost";
            TDT.Columns.Add("PostingNo", System.Type.GetType("System.String"));
            TDT.Columns.Add("DocYear", System.Type.GetType("System.String"));
            TDT.Columns.Add("Message", System.Type.GetType("System.String"));
            if (PID.Length > 5)
            {
                MasterModel mas = new MasterModel(Session["UserID"].ToString());
                string[] strVal = PID.Split('^');
                DataTable dtSave = new DataTable();
                dtSave.Columns.Add("PostQty");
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
            DataTable SAPDT = ClearApiCache_P2PAutoPost(PID.Substring(0, PID.IndexOf('|')), Session["UserID"].ToString());
            SAPDT.TableName = "SAPData";
            PODT = Masmodel.GetSaveListWithPara("SP_GetP2PAutoPostDetails", SAPDT, PID.Substring(0, PID.IndexOf('|')), Session["UserID"].ToString());
            return PODT;
        }

        public DataTable ClearApiCache_P2PAutoPost(string PID, string UserID)
        {
            DataTable SAPBDT = new DataTable();
            try
            {

                MasterModel MasM = new MasterModel("");
                var webApiBase = (string)ConfigurationManager.AppSettings["WEBSocialAPIURL"];
                var apiPath = "api//P2PAutoPost//SAPP2PAutoPostDownload";
                using (var client = new WebClient())
                {
                    var values = new NameValueCollection();

                    values["PID"] = PID;
                    values["UserID"] = UserID;

                    var response = client.UploadValues(webApiBase + apiPath, values);
                    var responseString = Encoding.Default.GetString(response);
                    responseString = responseString.Substring(0, responseString.LastIndexOf("]") + 1);
                    SAPBDT = (DataTable)JsonConvert.DeserializeObject(responseString, (typeof(DataTable)));
                }

            }
            catch (Exception ex)
            {

            }
            return SAPBDT;
        }


        #endregion

    }

}
