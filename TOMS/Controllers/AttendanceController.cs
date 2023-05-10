using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net;
using System.Text;
using System.Web;
using System.Web.Mvc;
using System.Web.Routing;
using System.Web.Security;
using TOMS.Common;
using TOMS.Models;
using System.Data;

namespace TOMS.Controllers
{
    [AllowAnonymous]
    public class AttendanceController : BaseController
    {
        //
        // GET: /Attendance/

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
        [Authorize]
        public ActionResult Index()
        {
            return View();
        }

        #region "Attendance"
        //protected override void OnActionExecuting(ActionExecutingContext filterContext)
        //{

        //    if (Session["UserID"] != null)
        //        base.OnActionExecuting(filterContext);
        //    else
        //    {
        //       filterContext.Result = new RedirectResult("~/Attendance/" + filterContext.ActionDescriptor.ActionName);
        //       RedirectToAction("", "", null);
        //      //  RedirectToAction("Authentication", "Logout", null);
        //        return;
        //    }

        //}
        public ActionResult Getpayday(string empid, int month, int year, TOS_Services.OMIS dataOMIS)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonCurrentMonthTOS(empid, month, year, "Paid", dataOMIS);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
        public ActionResult Getlossofpay(string empid, int month, int year, TOS_Services.OMIS dataOMIS)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonCurrentMonthTOS(empid, month, year, "Absent", dataOMIS);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
        public ActionResult Getleavewithpay(string empid, int month, int year, TOS_Services.OMIS dataOMIS)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonCurrentMonthTOS(empid, month, year, "LevwithPay", dataOMIS);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
        public ActionResult Getpresentdet(string empid, int month, int year, TOS_Services.OMIS dataOMIS)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonCurrentMonthTOS(empid, month, year, "Present", dataOMIS);
            return base.BuildJsonLarge(true, 200, "success", strJson);

        }
        public ActionResult Getovertimedet(string empid, int month, int year, TOS_Services.OMIS dataOMIS)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonCurrentMonthTOS(empid, month, year, "OT", dataOMIS);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
        public ActionResult Getattendancedet(string empid, int month, int year, TOS_Services.OMIS dataOMIS)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonCurrentMonthTOS(empid, month, year, "Att", dataOMIS);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }

        public ActionResult Getrawpunch(string empid, int month, int year, TOS_Services.OMIS dataOMIS)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonCurrentMonthTOS(empid, month, year, "Raw", dataOMIS);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }


        #endregion
        #region "Leave"

        public ActionResult GetEmpLeaveOpening(string Empid,TOS_Services.OMIS dataOMIS)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonLeaveOpening(Empid,dataOMIS);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }

        public ActionResult SaveEmpLeaveOpening(TOS_Services.LeaveOpening dataValue)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            dataValue.LeaveType = Convert.ToInt32(dataValue.strLeaveName);
            dataValue.PendingDays = 0;
            dataValue.ModifiedAt = DateTime.Now;
            dataValue.strModifiedBy = Session["UserID"].ToString();
            bool res = Masmodel.SaveLeaveOpening(dataValue);
            return BuidJsonResult(true, res);
        }
        public ActionResult GetLeaveMaster(int LabourCatId)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonLeaveMaster();
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
        public ActionResult GetLeaveMasterList(string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonLeaveMasterList(Empid);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
        public ActionResult GetEmpLeaveCancelDetails(string EmpId, TOS_Services.OMIS dataOMIS, string Fromdate, string Todate)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonEmpLeaveCancel(EmpId, dataOMIS, Fromdate, Todate);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }


        public ActionResult LeaveRequest()
        {
            return View();
        }


     
        public ActionResult GetEmpLeaveOpeningHistory(string EmpId, TOS_Services.OMIS dataOMIS, string Fromdate, string Todate)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonData_WithOMIS("SP_EmpLeaveOpeningHistory_Select", EmpId, dataOMIS, Fromdate, Todate, Session["UserID"].ToString());
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
        public ActionResult GetEMPLeaveDetails(string EmpId, TOS_Services.OMIS dataOMIS, string Fromdate, string Todate)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonEmpLeaveDetails(EmpId, dataOMIS, Fromdate, Todate);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
       
        public ActionResult GetEMPBusinessTripDetails(string EmpId, TOS_Services.OMIS dataOMIS, string Fromdate, string Todate)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonEmpBusinessTripDetails(EmpId, dataOMIS, Fromdate, Todate);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }

        public ActionResult GetLockDateDetails(int LabourCatId)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonTOSLockDate(LabourCatId);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
        public ActionResult SaveLockDateDetails(TOS_Services.TOSLockDate dataValue)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            dataValue.ModifiedAt = DateTime.Now;
            dataValue.strModifiedBy = Session["UserID"].ToString();
            bool res = Masmodel.SaveTOSLockDate(dataValue);
            return BuidJsonResult(true, res);
        }

        public ActionResult LeaveRequestLoad(string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            string strJson = Masmodel.GetJsonData("SP_leaveRequest_Select", Empid);
            retObj.Add(strJson);
            List<string> EmpLeaveType = Masmodel.GetJsonDataList("SP_EMPLeaveBalance_Select", "Empid@" + Empid);
            retObj.Add(EmpLeaveType[0]);
            //string LType = Masmodel.GetJsonLeaveMaster();
            //retObj.Add(LType);
            retObj.Add(Masmodel.GetJsonData("SP_EmpOMIS_Select", Empid));
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }


        #endregion
        #region "OT"
        public ActionResult OTRequest()
        {
            return View();
        }
        public ActionResult GetOTGroup()
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonOTGroup(0);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
        public ActionResult SaveOTGroup(TOS_Services.OTGroup dataValue)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            dataValue.ModifiedAt = DateTime.Now;
            dataValue.strModifiedBy = Session["UserID"].ToString();
            bool res = Masmodel.SaveOTGroup(dataValue);
            return BuidJsonResult(true, res);
        }

        public ActionResult GetOTType()
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonOTType(0);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
        public ActionResult SaveOTType(TOS_Services.OTType dataValue)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            dataValue.ModifiedAt = DateTime.Now;
            dataValue.strModifiedBy = Session["UserID"].ToString();
            bool res = Masmodel.SaveOTType(dataValue);
            return BuidJsonResult(true, res);
        }

        public ActionResult OTRequestLoad(string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            string strJson = Masmodel.GetJsonData("SP_OTRequest_Select", Empid);
            retObj.Add(strJson);
            string OType = Masmodel.GetJsonOTType(0);
            retObj.Add(OType);
            retObj.Add(Masmodel.GetJsonData("SP_EmpOMIS_Select", Empid));
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }
        public ActionResult GetEMPOvertimeDetails(string EmpId, TOS_Services.OMIS dataOMIS, string Fromdate, string Todate)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonEmpOvertimeDetails(EmpId, dataOMIS, Fromdate, Todate);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
        public ActionResult GetEmpCoffBal(string EmpId, TOS_Services.OMIS dataOMIS, string Fromdate, string Todate)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonData_WithOMIS("SP_EmpCompOff_Select", EmpId, dataOMIS, Fromdate, Todate, Session["UserID"].ToString());
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
        public ActionResult GetEMPCovidPostDetails(string EmpId, TOS_Services.OMIS dataOMIS, string Fromdate, string Todate)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonData_WithOMIS("SP_EmpCovidPost_Select", EmpId, dataOMIS, Fromdate, Todate, Session["UserID"].ToString());
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
        

        public ActionResult GetEmpOverTimeCancelDetails(string EmpId, TOS_Services.OMIS dataOMIS, string Fromdate, string Todate)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonData_WithOMIS("SP_EmpOvertimeDetailsCancel_Select", EmpId, dataOMIS, Fromdate, Todate, Session["UserID"].ToString());
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }

        #endregion
        #region "ESwipe"
        public ActionResult ESwipeRequest()
        {
            return View();
        }
        public ActionResult GetE_Swipe()
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsoneSwipeDetails(0);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
        public ActionResult Savee_Swipe(TOS_Services.eSwipeDetails dataValue)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            dataValue.ModifiedAt = DateTime.Now;
            dataValue.strModifiedBy = Session["UserID"].ToString();
            bool res = Masmodel.SaveeSwipeDetails(dataValue);
            return BuidJsonResult(true, res);
        }

        public ActionResult ESwipeRequestLoad(string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            string strJson = Masmodel.GetJsonData("SP_eSwipeRequest_Select", Empid);
            retObj.Add(strJson);
            string eType = Masmodel.GetJsoneSwipeDetails(0);
            retObj.Add(eType);
            retObj.Add(Masmodel.GetJsonData("SP_EmpOMIS_Select", Empid));
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }

        public ActionResult GetEMPeSwipeDetails(string EmpId, TOS_Services.OMIS dataOMIS, string Fromdate, string Todate)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonEmpeSwipeDetails(EmpId, dataOMIS, Fromdate, Todate);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }

        public ActionResult GetEmpeSwipeCancelDetails(string EmpId, TOS_Services.OMIS dataOMIS, string Fromdate, string Todate)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonData_WithOMIS("SP_EmpeSwipeDetailsCancel_Select", EmpId, dataOMIS, Fromdate, Todate, Session["UserID"].ToString());
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }

        public ActionResult GetBiometricCancelDetails(string EmpId, TOS_Services.OMIS dataOMIS, string Fromdate, string Todate)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonData_WithOMIS("SP_BiometricCancelDetails_Select", EmpId, dataOMIS, Fromdate, Todate, Session["UserID"].ToString());
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
    
        #endregion

        #region "Weekoff"
        public ActionResult GetWeekoffDetails(string empid, TOS_Services.OMIS dataOMIS)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonEMP_Mas_WeekScheme(empid, dataOMIS);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
        public ActionResult GetEmpNextWeekRotation(string empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonData("SP_NextWeekoff_Date", empid);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }      
        public ActionResult GetWeekoffuploadDetails(string EmpId, TOS_Services.OMIS dataOMIS, string Fromdate, string Todate)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonData_WithOMIS("SP_WeekoffDetails_Select", EmpId, dataOMIS, Fromdate, Todate, Session["UserID"].ToString());
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }

        public ActionResult GetWeekoffcancelDetails(string EmpId, TOS_Services.OMIS dataOMIS, string Fromdate, string Todate)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonData_WithOMIS("SP_WeekoffCancelDetails_Select", EmpId, dataOMIS, Fromdate, Todate, Session["UserID"].ToString());
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }

        #endregion

        #region "Holiday"
        public ActionResult GetHolidayDetails(TOS_Services.OMIS dataOMIS)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonHolidayDetails(dataOMIS.siteId);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }

        #endregion

        #region "Production Break"
        public ActionResult GetProductionBreakDetail(string EmpId, TOS_Services.OMIS dataOMIS, string Fromdate, string Todate)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonProductionBreak(EmpId, dataOMIS, Fromdate, Todate);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }

        #endregion

        #region "Shift"
        public ActionResult GetShiftMaster()
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonShiftDetails(0);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
        public ActionResult GetShiftPatternDetails()
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonShiftPattern(0);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
        public ActionResult GetShiftMappingDetails(string empid, TOS_Services.OMIS dataOMIS)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonShiftMapping(empid, dataOMIS);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }

        public TOS_Services.OMIS OMIS_Data(int siteId, int GroupId, int DivisionId, int DepartId, int SectionId)
        {
            TOS_Services.OMIS objomis = new TOS_Services.OMIS();
            objomis.siteId = siteId;
            objomis.GroupId = GroupId;
            objomis.DivisionId = DivisionId;
            objomis.DepartId = DepartId;
            objomis.SectionId = SectionId;
            return objomis;
        }
        public ActionResult SaveShiftMaster(TOS_Services.ShiftDetails dataValue)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            dataValue.ModifiedAt = DateTime.Now;
            dataValue.strModifiedBy = Session["UserID"].ToString();
            bool res = Masmodel.SaveShiftDetails(dataValue);
            return BuidJsonResult(true, res);
        }
        public ActionResult GetEmpShiftDetails(string EmpId, TOS_Services.OMIS dataOMIS, string Fromdate, string Todate)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonEmpShiftDetails(EmpId, dataOMIS, Fromdate, Todate);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
        public ActionResult GetEmpShiftExtend(string empid, TOS_Services.OMIS dataOMIS)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonEMPShiftExtend(empid, dataOMIS);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
        public ActionResult SaveEmpShiftExtend(TOS_Services.EMPShiftExtend dataValue)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            dataValue.ModifiedAt = DateTime.Now;
            dataValue.strModifiedBy = Session["UserID"].ToString();
            bool res = Masmodel.SaveEMPShiftExtend(dataValue);
            return BuidJsonResult(true, res);
        }
        #endregion
        #region "HouseKeeping"
        public ActionResult GetHouseKeepingMaster()
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonHouseKeepingDetails(0);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
        #endregion


        #region "EMP Profile"
        public ActionResult GetAccoutDetails()
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonData("SP_Profiledetails_Select", Session["UserID"].ToString() + "&AccDe");
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
        public ActionResult GetEducationInfo()
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonEducationDetails(Session["UserID"].ToString());
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
        public ActionResult SaveEducationInfo(HRServices.EducationDetails dataValue)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            dataValue.strEmpid = Session["UserID"].ToString();
            dataValue.ModifiedAt = DateTime.Now;
            dataValue.EducationID = Convert.ToInt32(dataValue.strEducation);
            dataValue.MajorID = Convert.ToInt32(dataValue.strMajor);
            bool res = Masmodel.SaveEducationDetails(dataValue);
            return BuidJsonResult(true, res);
        }
        public ActionResult GetExperienceInfo()
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonExperienceDetails(Session["UserID"].ToString());
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
        public ActionResult SaveExperienceInfo(HRServices.ExperienceDetails dataValue)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            dataValue.strEmpid = Session["UserID"].ToString();
            dataValue.ModifiedAt = DateTime.Now;
            bool res = Masmodel.SaveExperienceDetails(dataValue);
            return BuidJsonResult(true, res);
        }
        #endregion

        #region "Report"

        public ActionResult EmpLockDate()
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonData("SP_Report_LockDate_Fetch", Session["UserID"].ToString());
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }

        public ActionResult EmpLockDate_SiteWise(int SiteID, int LabourCatId)
        {
            MasterModel mas = new MasterModel(Session["UserID"].ToString());
            DataTable dt = mas.GetData("SP_Report_LockDate_Fetch_SiteWise", "SiteID@" + Convert.ToInt32(SiteID) + "~" + "LabourCatId@" + Convert.ToInt32(LabourCatId));
            MasterController mc = new MasterController();
            string strJson = mc.Convert_DT_Json(dt);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
        public ActionResult GetReport(string empid, int month, int year, int LabourCatId, string Fromdate, string Todate, string Report, TOS_Services.OMIS dataOMIS, int NoofDays)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonReportData(empid, month, year, LabourCatId, dataOMIS, Fromdate, Todate, Report, NoofDays);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }

        public ActionResult GetRReport(string empid, string month, string year, string LabourCatId, string Fromdate, string Todate, string Report, string Site, string Group, string Division, string Dept, string Section, string NoofDays)
        {
            string Data = Report;
            if (!String.IsNullOrEmpty(Report))
            {
                Session["DowloadReport"] = Report;
            }
            else
            {
                Report = Session["DowloadReport"].ToString();
            }

            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataTable dt = new DataTable();
            if (!String.IsNullOrEmpty(Data))
            {
                int month1 = month == "0" ? 0 : Convert.ToInt32(month);
                int year1 = year == "0" ? 0 : Convert.ToInt32(year);
                int LabourCatId1 = LabourCatId == "0" ? 0 : Convert.ToInt32(LabourCatId);
                TOS_Services.OMIS dataOMIS = new TOS_Services.OMIS();
                dataOMIS.siteId = Site == "0" ? 0 : Convert.ToInt32(Site);
                dataOMIS.GroupId = Group == "0" ? 0 : Convert.ToInt32(Group);
                dataOMIS.DivisionId = Division == "0" ? 0 : Convert.ToInt32(Division);
                dataOMIS.DepartId = Dept == "0" ? 0 : Convert.ToInt32(Dept);
                dataOMIS.SectionId = Section == "0" ? 0 : Convert.ToInt32(Section);
                int NoofDays1 = NoofDays == "0" ? 0 : Convert.ToInt32(NoofDays);
                dt = Masmodel.GetJsonReportDataTable(empid, month1, year1, LabourCatId1, dataOMIS, Fromdate, Todate, Report, NoofDays1);
                Session["DowloadExcelData"] = dt; //GetReportCells(dt);
            }
            else
            {
                dt = (DataTable)Session["DowloadExcelData"];
            }
            Response.ClearContent();
            Response.AddHeader("content-disposition", "attachment;filename=" + Session["DowloadReport"].ToString() + " " + DateTime.Now.ToString("dd-MMM-yyy HH mm ss") + ".xls");
            Response.ContentType = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
            string tab = "";

            Response.Write(@"<!DOCTYPE HTML PUBLIC ""-//W3C//DTD HTML 4.0 Transitional//EN"">");
          // Response.Write("<center><b><font size='3' color='Blue'>" + Session["DowloadReport"].ToString());
            Response.Write("<font style='font-size:10.0pt; font-family:Calibri;'>");
            Response.Write("<BR><BR><BR>");
            Response.Write("<Table border='1' bgColor='#ffffff' borderColor='#000000' cellSpacing='0' cellPadding='0' style='font-size:10.0pt; font-family:Calibri; background:white;'> <TR background:gold;>");
            int columnscount = dt.Columns.Count;

            foreach (DataColumn dc in dt.Columns)
            {
                Response.Write("<Td>");
                Response.Write("<B><font size='3' color='Blue'>");
                Response.Write(dc.ColumnName.ToString());
                Response.Write("</B></font>");
                Response.Write("</Td>");
                //Response.Write(tab + dc.ColumnName);
                //tab = "\t";
            }
            Response.Write("</TR>");
            //Response.Write("\n");
            foreach (DataRow dr in dt.Rows)
            {
                Response.Write("<TR>");
                for (int i = 0; i < dt.Columns.Count; i++)
                {

                    Response.Write("<Td>");
                    Response.Write(dr[i].ToString());
                    Response.Write("</Td>");
                    //if (i == 0)
                    //    tab = "";
                    //Response.Write(tab + dr[i].ToString());
                    //tab = "\t";
                }
                Response.Write("</TR>");
                //Response.Write("\n");
            }
            Response.Write("</Table>");
            Response.Write("</font>");
            //Response.Close();
            Response.End();
            return BuidJsonResult(true, Response);
        }

        #endregion

        #region"Shift Change"
        public ActionResult GetShiftChangeMasterHistory(string Pid, int month, int year)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonShiftChange_History(Pid, month, year);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }

        public ActionResult GetCurrentShift(string FromDate, string Todate, string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());

            string strJson = Masmodel.CurrentShift(Empid, Convert.ToDateTime(FromDate), Convert.ToDateTime(Todate));
            //string strJson = Masmodel.CurrentShift("RS0000009", Convert.ToDateTime(FromDate), Convert.ToDateTime(Todate));
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }

        public ActionResult GetReplyIDs(int PID)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetReplyIDs(PID);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }

        public ActionResult GetAppID(int PID)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetAppID(PID);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }

        public ActionResult ShiftRequestLoad(string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            retObj.Add(Masmodel.GetJsonData("SP_EmpOMIS_Select", Empid));
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }
        public ActionResult HouseKeepingRequestLoad(string Empid)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<object> retObj = new List<object>();
            retObj.Add(Masmodel.GetJsonData("SP_EmpOMIS_Select", Empid));
            return base.BuildJsonLarge(true, 200, "success", retObj);
        }
        #endregion


        #region "RoleMaster"
        public ActionResult GetRoleMaster()
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonRoleMaster(0);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
        public ActionResult SaveRoleMaster(TOS_Services.RoleMaster dataValue)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            dataValue.strModifiedby = Session["UserID"].ToString();
            dataValue.ModifiedAt = DateTime.Now;
            bool res = Masmodel.SaveRoleMaster(dataValue);
            return BuidJsonResult(true, res);
        }

        #endregion

        #region "RoleDetails"
        public ActionResult GetRoleDetails()
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonRoleDetails(0);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
        public ActionResult SaveRoleDetails(TOS_Services.RoleDetails dataValue)
        {
            bool res = false;
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            dataValue.RoleID = Convert.ToInt32(dataValue.strRoleName);
            dataValue.strModifiedby = Session["UserID"].ToString();
            dataValue.ModifiedAt = DateTime.Now;
            bool previousData = true;
            foreach (string Access in dataValue.strEligibleAccess)
            {
                if (Access != "")
                {
                    dataValue.EligibleID = Convert.ToInt32(Access);
                    if (previousData) //Delete if data existing with condition Role & Type
                    {
                        dataValue.ID = 999;
                        res = Masmodel.SaveRoleDetails(dataValue);
                        dataValue.ID = 0;
                        previousData = false;
                    }
                    res = Masmodel.SaveRoleDetails(dataValue);
                }
            }
            return BuidJsonResult(true, res);
        }

        #endregion

        #region "RoleRights"

        public ActionResult GetRoleRights()
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonRoleRights(0);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
        public ActionResult SaveRoleRights(TOS_Services.RoleRights dataValue)
        {
            bool res = false;
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            dataValue.RoleID = Convert.ToInt32(dataValue.strRoleName);
            dataValue.strModifiedby = Session["UserID"].ToString();
            dataValue.ModifiedAt = DateTime.Now;
            res = Masmodel.SaveRoleRights(dataValue);
            return BuidJsonResult(true, res);
        }

        #endregion

        #region "General Data"
        public ActionResult GetJsonGeneralDataList()
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string res = Masmodel.GetJsonGeneralData(0);
            return BuidJsonResult(true, res);
        }

        public ActionResult GetJsonGeneralDataReportFieldList()
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            List<TOS_Services.GeneralData> resultGeneralDataList = new List<TOS_Services.GeneralData>();
            List<TOS_Services.RoleRights> RoleRightsList = Masmodel.GetRoleRightsList(1);//Get Data of all Because one property as list 
            List<TOS_Services.RoleDetails> RoleDetailsList = Masmodel.GetRoleDetailsList(1);//Get Data of all Because one property as list 
            List<TOS_Services.GeneralData> GeneralDataList = Masmodel.GetGeneralDataList(0);
            GeneralDataList = GeneralDataList.Where(g => g.strGtype == "Report").ToList();
            List<TOS_Services.RoleDetails> resulRoleDetailsList = new List<TOS_Services.RoleDetails>();

            if (Session["UserID"].ToString() != "Admin")
            {
                RoleRightsList = RoleRightsList.Where(d => d.strEmpID == Session["UserID"].ToString()).ToList();

                RoleRightsList.ForEach(d =>
                {
                    resulRoleDetailsList = RoleDetailsList.Where(r => r.RoleID == d.RoleID).ToList();
                    resulRoleDetailsList.ForEach(m =>
                    {
                        if (GeneralDataList.Where(n => n.ID == m.EligibleID).Count() > 0)
                        {
                            resultGeneralDataList.Add(GeneralDataList.Where(n => n.ID == m.EligibleID).FirstOrDefault());
                        }
                    });
                });
            }
            else
            {
                resultGeneralDataList = GeneralDataList;
            }
            return BuidJsonResult(true, resultGeneralDataList);
        }

        public ActionResult SaveChangePassword(ChangePassword dataValue)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            WFServices.WFServicesSoapClient WF = new WFServices.WFServicesSoapClient();


            bool Result = false;
            if (Session["UserID"] != null)
            {
                Result = Convert.ToBoolean(WF.ChangePassword(Session["UserID"].ToString(), dataValue.strOldPassword, dataValue.strNewPassword));
            }

            return BuidJsonResult(Result, "Error password");
        }


        #endregion

        #region "OneDay Lock"
        public ActionResult GetOneDayLockExtentDetails(string EmpId, TOS_Services.OMIS dataOMIS, string Fromdate, string Todate)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonData_WithOMIS("SP_OneDayLockExtentDetails_Select", EmpId, dataOMIS, Fromdate, Todate, Session["UserID"].ToString());
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
        #endregion
        #region "HelpDoc"
        public ActionResult GetHelpDocument(string RollID)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonHelpDocument(Convert.ToInt32(RollID));
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }

        public ActionResult SaveHelpDocument(HelpDocument dataValue)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            dataValue.ModifiedAt = string.Empty;
            dataValue.strModifiedBy = Session["UserID"].ToString();
            bool res = Masmodel.EditHelpDocument(dataValue);
            return BuidJsonResult(true, res);
        }


        public ActionResult GetHelpDocumentlist(string UserID)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            string strJson = Masmodel.GetJsonGetHelpDocumentlist(UserID);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }

        #endregion

        #region "PayDays"
        public ActionResult GetPendingPaydaysDetails(string empid, int month,int LabourCatId, int year, string Todate, TOS_Services.OMIS dataOMIS)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            MasterModel mas = new MasterModel(Session["UserID"].ToString());
            DataTable dt = mas.GetData("SP_PendingPaydaysDetails_Select", "UserID@" + Session["UserID"].ToString() + "~" + "Empid@" + empid + "~" + "siteId@" + Convert.ToString(dataOMIS.siteId) + "~LabourCatId@" + Convert.ToString(dataOMIS.siteId) + "~ToDate@" + Todate);
            MasterController mc = new MasterController();
            string strJson = mc.Convert_DT_Json(dt);
            return base.BuildJsonLarge(true, 200, "success", strJson);
        }
        public ActionResult GetApprovePaydaysDetails(string empid, int month, int LabourCatId, int year, string Fromdate, string Todate, TOS_Services.OMIS dataOMIS)
        {
            MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
            DataTable dt = Masmodel.GetJsonReportDataTable(empid, month, year, LabourCatId, dataOMIS, Fromdate, Todate, "Report_PaidDays", 0);
            //var data = dt.Select("left(Empid,4)='" + empid + "'");
            //DataTable dtdata = new DataTable();
            //if (data.Length > 0)
            //{
            //    dtdata = dt.Select("left(Empid,4)='" + empid + "'").CopyToDataTable();
            //    MasterController mc = new MasterController();
            //    string strJson = mc.Convert_DT_Json(dtdata);
            //    return base.BuildJsonLarge(true, 200, "success", strJson);
            //}
            //else
            //{
                MasterController mc = new MasterController();
                string strJson = mc.Convert_DT_Json(dt);
                return base.BuildJsonLarge(true, 200, "success", strJson);
           // }
        }

        public ActionResult FinalApprovePaydays(string empid,int siteId, int LabourCatId, string Fromdate, string Todate)
        {
            string res = string.Empty;
            try
            {
                MasterModel Masmodel = new MasterModel(Session["UserID"].ToString());
                MasterModel mas = new MasterModel(Session["UserID"].ToString());
                DataTable dt = mas.GetData("SP_Final_CL_PayDays_Approve", "empid@" + empid + "~" + "siteId@" + Convert.ToString(siteId) + "~" + "LabourCatId@" + Convert.ToString(LabourCatId) + "~userid@" + Session["UserID"].ToString() + "~fromdate@" + Fromdate + "~todate@" + Todate);
                MasterController mc = new MasterController();
                string strJson = mc.Convert_DT_Json(dt);
                return base.BuildJsonLarge(true, 200, "success", strJson);
            }
            catch (Exception ex)
            {
                return base.BuildJsonLarge(false, 200, "Error", "");
            }
        }
        #endregion

    }
    public class ChangePassword
    {
        public string strOldPassword { get; set; }
        public string strNewPassword { get; set; }
    }


}
