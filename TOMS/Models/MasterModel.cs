using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Data;
using System.Reflection;
using System.Text;
using System.Net;
using System.Net.Sockets;
using TOMS.Common;
using TOMS.Models;
using System.Text.RegularExpressions;
using System.Web.Mvc;
using System.Web.Script.Serialization;
using System.Configuration;
using System.IO;
namespace TOMS.Models
{
    public class MasterModel
    {
        public string UserID=string.Empty;
        ErrorLog errLog = new ErrorLog();

        public MasterModel(string UserID)
        {
            this.UserID = UserID;
        }

        #region "IP Address"
        public static bool IsIPAddress(string IPAddr)
        {
            System.Net.IPAddress IP;
            return System.Net.IPAddress.TryParse(IPAddr, out IP);
        }

        public string GetClientIPAddr()
        {
            string result = String.Empty;
            result = HttpContext.Current.Request.ServerVariables["HTTP_X_FORWARDED_FOR"];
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
                result = HttpContext.Current.Request.ServerVariables["REMOTE_ADDR"];
            }
            if (result == null || result == String.Empty)
            {
                result = HttpContext.Current.Request.UserHostAddress;
            }
            if (result == "::1")
            {
                result = "127.0.0.1";
            }
            return result;
        }
        #endregion

        #region "DropDown"
        public string GetJsonSiteMaster(int id)
        {
            string res = string.Empty;
            try
            {
                HRServices.PMSServicesSoapClient tf = new HRServices.PMSServicesSoapClient();
                res = tf.GetJsonSiteMaster(id);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public string GetJsonLabourCategoryList(int id)
        {
            string res = string.Empty;
            try
            {
                HRServices.PMSServicesSoapClient tf = new HRServices.PMSServicesSoapClient();
                res = tf.GetJsonLabourCategory(id);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }


        public string GetJsonEducationDetails(string empid)
        {
            string res = string.Empty;
            try
            {
                HRServices.PMSServicesSoapClient tf = new HRServices.PMSServicesSoapClient();
                res = tf.GetJsonEducationDetails_emp(empid);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public bool SaveEducationDetails(HRServices.EducationDetails EducationDetails)
        {
            HRServices.ResultData res = new HRServices.ResultData();
            try
            {
                HRServices.PMSServicesSoapClient tf = new HRServices.PMSServicesSoapClient();
                res = tf.SaveEducationDetails(EducationDetails);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }

        public string GetJsonExperienceDetails(string empid)
        {
            string res = string.Empty;
            try
            {
                HRServices.PMSServicesSoapClient tf = new HRServices.PMSServicesSoapClient();
                res = tf.GetJsonExperienceDetails_emp(empid);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public bool SaveExperienceDetails(HRServices.ExperienceDetails ExperienceDetails)
        {
            HRServices.ResultData res = new HRServices.ResultData();
            try
            {
                HRServices.PMSServicesSoapClient tf = new HRServices.PMSServicesSoapClient();
                res = tf.SaveExperienceDetails(ExperienceDetails);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }
        public string GetJsonDropdownData(string Master)
        {
            string UserId = this.UserID;
            string res = string.Empty;
            try
            {
                HRServices.PMSServicesSoapClient tf = new HRServices.PMSServicesSoapClient();
                TOS_Services.TOSServicesSoapClient tos = new TOS_Services.TOSServicesSoapClient();


                if (Master.StartsWith("UC_"))
                {
                    res = tos.GetJsonData_OMIS("SP_User_RoleRights", UserId, Master.Replace("UC_", ""));
                }
                else
                {
                    switch (Master)
                    {
                        case "Major":
                            res = tf.GetJsonEducationMajor(0);
                            break;
                        case "Education":
                            res = tf.GetJsonEducation(0);
                            break;
                        case "BloodGroup":
                            res = tf.GetJsonBloodGroup(0);
                            break;
                        case "Caste":
                            res = tf.GetJsonCaste(0);
                            break;
                        case "Community":
                            res = tf.GetJsonCommunity(0);
                            break;
                        case "Religion":
                            res = tf.GetJsonReligion(0);
                            break;
                        case "Nationality":
                            res = tf.GetJsonNationality(0);
                            break;
                        case "City":
                            res = tf.GetJsonCity(0, 0);
                            break;
                        case "District":
                            res = tf.GetJsonDistrict(0);
                            break;
                        case "State":
                            res = tf.GetJsonState(0);
                            break;
                        case "Country":
                            res = tf.GetJsonCountry(0);
                            break;
                        case "RecruitedArea":
                            res = tf.GetJsonRecruitedArea(0);
                            break;
                        case "Site":
                            res = tf.GetJsonSiteMaster(0);
                            break;
                        case "Group":
                            res = tf.GetJsonGroupMaster(0);
                            break;
                        case "Division":
                            res = tf.GetJsonDivisionMaster(0);
                            break;
                        case "DeptMaster":
                            res = tf.GetJsonDeptMaster(0);
                            break;
                        case "Section":
                            res = tf.GetJsonSectionMaster(0);
                            break;
                        case "Plant":
                            res = tf.GetJsonPlantMaster(0);
                            break;
                        case "Line":
                            res = tf.GetJsonLineMaster(0);
                            break;
                        case "SalaryGrade":
                            res = tf.GetJsonSalaryGrade(0);
                            break;
                        case "Domain":
                            res = tf.GetJsonDomain(0);
                            break;
                        case "Project":
                            res = tf.GetJsonProject(0);
                            break;
                        case "LabourType":
                            res = tf.GetJsonLabourType(0);
                            break;
                        case "LegalEntity":
                            res = tf.GetJsonLegalEntity(0);
                            break;
                        case "ManagementTitle":
                            res = tf.GetJsonManagementTitle(0);
                            break;
                        case "Designation":
                            res = tf.GetJsonDesignation(0);
                            break;
                        case "Position":
                            res = tf.GetJsonPosition(0);
                            break;
                        case "BoardingPoint":
                            res = tf.GetJsonBoardingPoint(0);
                            break;
                        case "RouteName":
                            res = tf.GetJsonRouteName(0);
                            break;
                        case "DirectSupervisor":
                            res = tf.GetJsonDirectSupervisor(0);
                            break;
                        case "LabourCategory":
                            res = tf.GetJsonLabourCategory(0);
                            break;
                        case "Bank":
                            res = tf.GetJsonBankDetails(0);
                            break;
                        case "RoleMaster":
                            res = tos.GetJsonRoleMaster(0);
                            break;
                        case "GetRole":
                            res = tos.GetJsonGetRole(0);
                            break;
                        case "DeptHeadMaster":
                            res = tf.GetJsonDeptHeadMaster(0);
                            break;
                        case "SectionHeadMaster":
                            res = tf.GetJsonSectionHeadMaster(0);
                            break;



                    }
                }
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public bool SaveJsonData(string empid, string Action, string Query)
        {
            bool res = false;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.SaveJsonData(empid, Action, Query);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res;

        }
        #endregion

        #region "EmployeeManagementInformation"
        public string GetJsonEmployeeManagementInformation(int id, int Site, int Group, int Division, int Department, int Section)
        {
            string res = string.Empty;
            try
            {
                HRServices.PMSServicesSoapClient tf = new HRServices.PMSServicesSoapClient();
                res = tf.GetJsonEmployeeManagementInformation(id, Site, Group, Division, Department, Section);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public HRServices.EmployeeManagementInformation GetEmployeeManagementInformation(int id)
        {
            HRServices.EmployeeManagementInformation res = new HRServices.EmployeeManagementInformation();
            try
            {
                HRServices.PMSServicesSoapClient tf = new HRServices.PMSServicesSoapClient();
                var result = tf.GetEmployeeManagementInformationList(0);
                res = result.Where(x => x.ID == id).FirstOrDefault();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }

        public bool SaveEmployeeManagementInformation(HRServices.EmployeeManagementInformation EmployeeManagementInformation)
        {
            HRServices.ResultData res = new HRServices.ResultData();
            try
            {
                HRServices.PMSServicesSoapClient tf = new HRServices.PMSServicesSoapClient();
                res = tf.SaveEmployeeManagementInformation(EmployeeManagementInformation);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }
        #endregion

        #region "CurrentMonthTOS"
        public string GetJsonCurrentMonthTOS(string empid, int month, int year, string type, TOS_Services.OMIS omis)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonCurrentMonthTOS(empid, month, year, type, omis, this.UserID);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public TOS_Services.CurrentMonthTOS GetCurrentMonthTOS(int id)
        {
            TOS_Services.CurrentMonthTOS res = new TOS_Services.CurrentMonthTOS();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                var result = tf.GetCurrentMonthTOSList(0);
                res = result.Where(x => x.ID == id).FirstOrDefault();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }

        public bool SaveCurrentMonthTOS(TOS_Services.CurrentMonthTOS CurrentMonthTOS)
        {
            TOS_Services.ResultData res = new TOS_Services.ResultData();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.SaveCurrentMonthTOS(CurrentMonthTOS);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }
        #endregion

        #region "TOSLockDate"
        public string GetJsonTOSLockDate(int id)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonTOSLockDate(id);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public TOS_Services.TOSLockDate GetTOSLockDate(int id)
        {
            TOS_Services.TOSLockDate res = new TOS_Services.TOSLockDate();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                var result = tf.GetTOSLockDateList(0);
                res = result.Where(x => x.ID == id).FirstOrDefault();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }

        public bool SaveTOSLockDate(TOS_Services.TOSLockDate TOSLockDate)
        {
            TOS_Services.ResultData res = new TOS_Services.ResultData();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.SaveTOSLockDate(TOSLockDate);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }
        #endregion

        #region "punch_records2018"
        public string GetJsonpunch_records2018(int id)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonpunch_records2018(id);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public TOS_Services.punch_records2018 Getpunch_records2018(int id)
        {
            TOS_Services.punch_records2018 res = new TOS_Services.punch_records2018();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                var result = tf.Getpunch_records2018List(0);
                res = result.Where(x => x.punchid == id).FirstOrDefault();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }

        public bool Savepunch_records2018(TOS_Services.punch_records2018 punch_records2018)
        {
            TOS_Services.ResultData res = new TOS_Services.ResultData();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.Savepunch_records2018(punch_records2018);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }
        #endregion

        #region "EMP_Mas_WeekScheme"
        public string GetJsonEMP_Mas_WeekScheme(string Empid, TOS_Services.OMIS objOmis)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonEMP_Mas_WeekScheme(Empid, objOmis, this.UserID);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public TOS_Services.EMP_Mas_WeekScheme GetEMP_Mas_WeekScheme(int id)
        {
            TOS_Services.EMP_Mas_WeekScheme res = new TOS_Services.EMP_Mas_WeekScheme();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                var result = tf.GetEMP_Mas_WeekSchemeList(0);
                res = result.Where(x => x.ID == id).FirstOrDefault();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }

        public bool SaveEMP_Mas_WeekScheme(TOS_Services.EMP_Mas_WeekScheme EMP_Mas_WeekScheme)
        {
            TOS_Services.ResultData res = new TOS_Services.ResultData();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.SaveEMP_Mas_WeekScheme(EMP_Mas_WeekScheme);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }
        #endregion

        #region "EMP_Weekoff_History"
        public string GetJsonEMP_Weekoff_History(int id)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonEMP_Weekoff_History(id);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public TOS_Services.EMP_Weekoff_History GetEMP_Weekoff_History(int id)
        {
            TOS_Services.EMP_Weekoff_History res = new TOS_Services.EMP_Weekoff_History();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                var result = tf.GetEMP_Weekoff_HistoryList(0);
                res = result.Where(x => x.ID == id).FirstOrDefault();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }

        public bool SaveEMP_Weekoff_History(TOS_Services.EMP_Weekoff_History EMP_Weekoff_History)
        {
            TOS_Services.ResultData res = new TOS_Services.ResultData();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.SaveEMP_Weekoff_History(EMP_Weekoff_History);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }
        #endregion

        #region "EMP_Trans_Weekoff"
        public string GetJsonEMP_Trans_Weekoff(string Empid, TOS_Services.OMIS objOmis)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonEMP_Trans_Weekoff(Empid, objOmis, this.UserID);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public TOS_Services.EMP_Trans_Weekoff GetEMP_Trans_Weekoff(int id)
        {
            TOS_Services.EMP_Trans_Weekoff res = new TOS_Services.EMP_Trans_Weekoff();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                var result = tf.GetEMP_Trans_WeekoffList(0);
                res = result.Where(x => x.ID == id).FirstOrDefault();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }

        public bool SaveEMP_Trans_Weekoff(TOS_Services.EMP_Trans_Weekoff EMP_Trans_Weekoff)
        {
            TOS_Services.ResultData res = new TOS_Services.ResultData();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.SaveEMP_Trans_Weekoff(EMP_Trans_Weekoff);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }


        public string GetJsonData(string Sp_Name, string empid)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonData(Sp_Name, empid);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }
        #endregion

        #region "ShiftDetails"
        public string GetJsonShiftDetails(int id)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonShiftDetails(id, this.UserID);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public TOS_Services.ShiftDetails GetShiftDetails(int id)
        {
            TOS_Services.ShiftDetails res = new TOS_Services.ShiftDetails();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                var result = tf.GetShiftDetailsList(0, this.UserID);
                res = result.Where(x => x.ID == id).FirstOrDefault();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }

        public bool SaveShiftDetails(TOS_Services.ShiftDetails ShiftDetails)
        {
            TOS_Services.ResultData res = new TOS_Services.ResultData();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.SaveShiftDetails(ShiftDetails);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }
        #endregion

        #region "ShiftPattern"
        public string GetJsonShiftPattern(int id)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonShiftPattern(id);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public TOS_Services.ShiftPattern GetShiftPattern(int id)
        {
            TOS_Services.ShiftPattern res = new TOS_Services.ShiftPattern();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                var result = tf.GetShiftPatternList(0);
                res = result.Where(x => x.ID == id).FirstOrDefault();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }

        public bool SaveShiftPattern(TOS_Services.ShiftPattern ShiftPattern)
        {
            TOS_Services.ResultData res = new TOS_Services.ResultData();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.SaveShiftPattern(ShiftPattern);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }
        #endregion

        #region "ShiftMapping"
        public string GetJsonShiftMapping(string empid, TOS_Services.OMIS objomis)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonShiftMapping(empid, this.UserID, objomis);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public TOS_Services.ShiftMapping GetShiftMapping(int id, TOS_Services.OMIS objomis)
        {
            TOS_Services.ShiftMapping res = new TOS_Services.ShiftMapping();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                var result = tf.GetShiftMappingList(0, this.UserID, objomis);
                res = result.Where(x => x.ID == id).FirstOrDefault();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }

        public bool SaveShiftMapping(TOS_Services.ShiftMapping ShiftMapping)
        {
            TOS_Services.ResultData res = new TOS_Services.ResultData();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.SaveShiftMapping(ShiftMapping);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }
        #endregion

        #region "HolidayDetails"
        public string GetJsonHolidayDetails(int id)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonHolidayDetails(id, this.UserID);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public TOS_Services.HolidayDetails GetHolidayDetails(int id)
        {
            TOS_Services.HolidayDetails res = new TOS_Services.HolidayDetails();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                var result = tf.GetHolidayDetailsList(0);
                res = result.Where(x => x.ID == id).FirstOrDefault();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }

        public bool SaveHolidayDetails(TOS_Services.HolidayDetails HolidayDetails)
        {
            TOS_Services.ResultData res = new TOS_Services.ResultData();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.SaveHolidayDetails(HolidayDetails);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }
        #endregion

        #region "LeaveMaster"
        public string GetJsonLeaveMaster()
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonLeaveMaster();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }
        public string GetJsonLeaveMasterList(string Empid)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonLeaveMasterList(Empid);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public TOS_Services.LeaveMaster GetLeaveMaster(int id)
        {
            TOS_Services.LeaveMaster res = new TOS_Services.LeaveMaster();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                var result = tf.GetLeaveMasterList();
                res = result.Where(x => x.ID == id).FirstOrDefault();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }

        public bool SaveLeaveMaster(TOS_Services.LeaveMaster LeaveMaster)
        {
            TOS_Services.ResultData res = new TOS_Services.ResultData();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.SaveLeaveMaster(LeaveMaster);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }
        #endregion


        #region "EmpLeaveCancel"
        public string GetJsonEmpLeaveCancel(string EmpId, TOS_Services.OMIS objOmis, string Fromdate, string Todate)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonEmpLeaveCancel(EmpId, objOmis, Fromdate, Todate, this.UserID);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public TOS_Services.EmpLeaveCancel GetEmpLeaveCancel(int id)
        {
            TOS_Services.EmpLeaveCancel res = new TOS_Services.EmpLeaveCancel();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                var result = tf.GetEmpLeaveCancelList(0);
                res = result.Where(x => x.ID == id).FirstOrDefault();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }

        public bool SaveEmpLeaveCancel(TOS_Services.EmpLeaveCancel EmpLeaveCancel)
        {
            TOS_Services.ResultData res = new TOS_Services.ResultData();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.SaveEmpLeaveCancel(EmpLeaveCancel);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }
        #endregion
        
        #region "Vehicle"

        public string GetVehicleAllocation(string userid)
        {
            string ress = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
                ress = wf.GetVehicleAllocation(this.UserID);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return ress;
        }

        public string GetVehicleQueryFormData(string PID, string AllocationNo, string FromDate, string ToDate)
        {
            string ress = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
                ress = wf.GetVehicleQueryData(PID, AllocationNo, FromDate, ToDate, this.UserID);

            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return ress;

        }

        public string GetVehicleAllocationSMS(string Lst, string Appname)
        {
            string res = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
                res = wf.MobileAppSendSMS(Lst, Appname);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public string GetJsonVehicleReportData(string Filter, string ReportTypes, string Empid, string CabType, string BookingCategory, string Status, string Vendor, string FromDate, string ToDate, string RequestNo, string PID)
        {
            string res = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
                res = wf.GetJsonVehicleReportData(Filter, ReportTypes, Empid, CabType, BookingCategory, Status, Vendor, FromDate, ToDate, RequestNo, PID);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        #endregion


        #region "eSwipeDetails"
        public string GetJsoneSwipeDetails(int id)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsoneSwipeDetails(id);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public TOS_Services.eSwipeDetails GeteSwipeDetails(int id)
        {
            TOS_Services.eSwipeDetails res = new TOS_Services.eSwipeDetails();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                var result = tf.GeteSwipeDetailsList(0);
                res = result.Where(x => x.ID == id).FirstOrDefault();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }

        public bool SaveeSwipeDetails(TOS_Services.eSwipeDetails eSwipeDetails)
        {
            TOS_Services.ResultData res = new TOS_Services.ResultData();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.SaveeSwipeDetails(eSwipeDetails);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }
        #endregion

        #region "OTGroup"
        public string GetJsonOTGroup(int id)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonOTGroup(id);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public TOS_Services.OTGroup GetOTGroup(int id)
        {
            TOS_Services.OTGroup res = new TOS_Services.OTGroup();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                var result = tf.GetOTGroupList(0);
                res = result.Where(x => x.ID == id).FirstOrDefault();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }

        public bool SaveOTGroup(TOS_Services.OTGroup OTGroup)
        {
            TOS_Services.ResultData res = new TOS_Services.ResultData();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.SaveOTGroup(OTGroup);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }
        #endregion

        #region "OTType"
        public string GetJsonOTType(int id)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonOTType(id);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public TOS_Services.OTType GetOTType(int id)
        {
            TOS_Services.OTType res = new TOS_Services.OTType();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                var result = tf.GetOTTypeList(0);
                res = result.Where(x => x.ID == id).FirstOrDefault();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }

        public bool SaveOTType(TOS_Services.OTType OTType)
        {
            TOS_Services.ResultData res = new TOS_Services.ResultData();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.SaveOTType(OTType);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }
        #endregion

        #region "EmpLeaveDetails"
        public string GetJsonEmpLeaveDetails(string EmpId, TOS_Services.OMIS objOmis, string Fromdate, string Todate)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonEmpLeaveDetails(EmpId, objOmis, Fromdate, Todate, this.UserID);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public TOS_Services.EmpLeaveDetails GetEmpLeaveDetails(int id)
        {
            TOS_Services.EmpLeaveDetails res = new TOS_Services.EmpLeaveDetails();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                var result = tf.GetEmpLeaveDetailsList(0);
                res = result.Where(x => x.ID == id).FirstOrDefault();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }

        public bool SaveEmpLeaveDetails(TOS_Services.EmpLeaveDetails EmpLeaveDetails)
        {
            TOS_Services.ResultData res = new TOS_Services.ResultData();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.SaveEmpLeaveDetails(EmpLeaveDetails);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }
        #endregion

        #region "EmpBusinessTripDetails"
        public string GetJsonEmpBusinessTripDetails(string EmpId, TOS_Services.OMIS objOmis, string Fromdate, string Todate)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonEmpBusinessTripDetails(EmpId, objOmis, Fromdate, Todate, this.UserID);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public TOS_Services.EmpBusinessTripDetails GetEmpBusinessTripDetails(int id)
        {
            TOS_Services.EmpBusinessTripDetails res = new TOS_Services.EmpBusinessTripDetails();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                var result = tf.GetEmpBusinessTripDetailsList(0);
                res = result.Where(x => x.ID == id).FirstOrDefault();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }

        public bool SaveEmpBusinessTripDetails(TOS_Services.EmpBusinessTripDetails EmpBusinessTripDetails)
        {
            TOS_Services.ResultData res = new TOS_Services.ResultData();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.SaveEmpBusinessTripDetails(EmpBusinessTripDetails);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }
        #endregion

        #region "EmpeSwipeDetails"
        public string GetJsonEmpeSwipeDetails(string EmpId, TOS_Services.OMIS objOmis, string Fromdate, string Todate)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonEmpeSwipeDetails(EmpId, objOmis, Fromdate, Todate, this.UserID);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public TOS_Services.EmpeSwipeDetails GetEmpeSwipeDetails(int id)
        {
            TOS_Services.EmpeSwipeDetails res = new TOS_Services.EmpeSwipeDetails();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                var result = tf.GetEmpeSwipeDetailsList(0);
                res = result.Where(x => x.ID == id).FirstOrDefault();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }

        public bool SaveEmpeSwipeDetails(TOS_Services.EmpeSwipeDetails EmpeSwipeDetails)
        {
            TOS_Services.ResultData res = new TOS_Services.ResultData();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.SaveEmpeSwipeDetails(EmpeSwipeDetails);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }
        #endregion

        #region "EmpOvertimeDetails"
        public string GetJsonEmpOvertimeDetails(string EmpId, TOS_Services.OMIS objOmis, string Fromdate, string Todate)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonEmpOvertimeDetails(EmpId, objOmis, Fromdate, Todate, this.UserID);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public TOS_Services.EmpOvertimeDetails GetEmpOvertimeDetails(int id)
        {
            TOS_Services.EmpOvertimeDetails res = new TOS_Services.EmpOvertimeDetails();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                var result = tf.GetEmpOvertimeDetailsList(0);
                res = result.Where(x => x.ID == id).FirstOrDefault();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }

        public bool SaveEmpOvertimeDetails(TOS_Services.EmpOvertimeDetails EmpOvertimeDetails)
        {
            TOS_Services.ResultData res = new TOS_Services.ResultData();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.SaveEmpOvertimeDetails(EmpOvertimeDetails);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }
        #endregion

        #region "EMPShiftExtend"
        public string GetJsonEMPShiftExtend(string Empid, TOS_Services.OMIS objOmis)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonEMPShiftExtend(Empid, objOmis, this.UserID);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public TOS_Services.EMPShiftExtend GetEMPShiftExtend(int id)
        {
            TOS_Services.EMPShiftExtend res = new TOS_Services.EMPShiftExtend();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                var result = tf.GetEMPShiftExtendList(0);
                res = result.Where(x => x.ID == id).FirstOrDefault();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }

        public bool SaveEMPShiftExtend(TOS_Services.EMPShiftExtend EMPShiftExtend)
        {
            TOS_Services.ResultData res = new TOS_Services.ResultData();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.SaveEMPShiftExtend(EMPShiftExtend);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }
        #endregion


        #region "ProductionBreak"
        public string GetJsonProductionBreak(string Empid, TOS_Services.OMIS objOmis, string Fromdate, string Todate)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonProductionBreak(Empid, objOmis, Fromdate, Todate, this.UserID);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public TOS_Services.ProductionBreak GetProductionBreak(int id)
        {
            TOS_Services.ProductionBreak res = new TOS_Services.ProductionBreak();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                var result = tf.GetProductionBreakList(0);
                res = result.Where(x => x.ID == id).FirstOrDefault();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }

        public bool SaveProductionBreak(TOS_Services.ProductionBreak ProductionBreak)
        {
            TOS_Services.ResultData res = new TOS_Services.ResultData();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.SaveProductionBreak(ProductionBreak);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }
        #endregion

        #region "EmpShiftDetails"
        public string GetJsonEmpShiftDetails(string EmpId, TOS_Services.OMIS objOmis, string Fromdate, string Todate)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonEmpShiftDetails(EmpId, objOmis, Fromdate, Todate, this.UserID);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public TOS_Services.EmpShiftDetails GetEmpShiftDetails(int id)
        {
            TOS_Services.EmpShiftDetails res = new TOS_Services.EmpShiftDetails();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                var result = tf.GetEmpShiftDetailsList(0);
                res = result.Where(x => x.ID == id).FirstOrDefault();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }

        public bool SaveEmpShiftDetails(TOS_Services.EmpShiftDetails EmpShiftDetails)
        {
            TOS_Services.ResultData res = new TOS_Services.ResultData();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.SaveEmpShiftDetails(EmpShiftDetails);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }
        #endregion



        #region "LeaveOpening"
        public string GetJsonLeaveOpening(string Empid,TOS_Services.OMIS objOmis)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonLeaveOpening(Empid,objOmis, this.UserID);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public TOS_Services.LeaveOpening GetLeaveOpening(int id)
        {
            TOS_Services.LeaveOpening res = new TOS_Services.LeaveOpening();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                var result = tf.GetLeaveOpeningList(0);
                res = result.Where(x => x.ID == id).FirstOrDefault();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }

        public bool SaveLeaveOpening(TOS_Services.LeaveOpening LeaveOpening)
        {
            TOS_Services.ResultData res = new TOS_Services.ResultData();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.SaveLeaveOpening(LeaveOpening);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }
        #endregion



        #region "RoleDetails"
        public string GetJsonRoleDetails(int id)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonRoleDetails(id);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public TOS_Services.RoleDetails GetRoleDetails(int id)
        {
            TOS_Services.RoleDetails res = new TOS_Services.RoleDetails();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                var result = tf.GetRoleDetailsList(0);
                res = result.Where(x => x.ID == id).FirstOrDefault();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }

        public List<TOS_Services.RoleDetails> GetRoleDetailsList(int id)
        {
            List<TOS_Services.RoleDetails> res = new List<TOS_Services.RoleDetails>();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                var result = tf.GetRoleDetailsList(id);
                res = result.ToList();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }
        public bool SaveRoleDetails(TOS_Services.RoleDetails RoleDetails)
        {
            TOS_Services.ResultData res = new TOS_Services.ResultData();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.SaveRoleDetails(RoleDetails);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }
        #endregion

        #region "RoleMaster"
        public string GetJsonRoleMaster(int id)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonRoleMaster(id);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public TOS_Services.RoleMaster GetRoleMaster(int id)
        {
            TOS_Services.RoleMaster res = new TOS_Services.RoleMaster();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                var result = tf.GetRoleMasterList(0);
                res = result.Where(x => x.ID == id).FirstOrDefault();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }

        public bool SaveRoleMaster(TOS_Services.RoleMaster RoleMaster)
        {
            TOS_Services.ResultData res = new TOS_Services.ResultData();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.SaveRoleMaster(RoleMaster);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }
        #endregion

        #region "RoleRights"
        public string GetJsonRoleRights(int id)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                //TOS.TOSServices tf = new TOS.TOSServices();

                //TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonRoleRights(id, this.UserID);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public TOS_Services.RoleRights GetRoleRights(int id)
        {
            TOS_Services.RoleRights res = new TOS_Services.RoleRights();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                var result = tf.GetRoleRightsList(0);
                res = result.Where(x => x.ID == id).FirstOrDefault();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }

        public List<TOS_Services.RoleRights> GetRoleRightsList(int id)
        {
            List<TOS_Services.RoleRights> res = new List<TOS_Services.RoleRights>();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                var result = tf.GetRoleRightsList(id);
                res = result.ToList();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }
        public bool SaveRoleRights(TOS_Services.RoleRights RoleRights)
        {
            TOS_Services.ResultData res = new TOS_Services.ResultData();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.SaveRoleRights(RoleRights);
                if (res.IdOut < 0)
                    res.Status = false;
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }
        #endregion


        #region "GeneralData"
        public string GetJsonGeneralData(int id)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonGeneralData(id);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }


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


        public TOS_Services.GeneralData GetGeneralData(int id)
        {
            TOS_Services.GeneralData res = new TOS_Services.GeneralData();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                var result = tf.GetGeneralDataList(id);
                res = result.Where(x => x.ID == id).FirstOrDefault();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }

        public List<TOS_Services.GeneralData> GetGeneralDataList(int id)
        {
            List<TOS_Services.GeneralData> res = new List<TOS_Services.GeneralData>();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                var result = tf.GetGeneralDataList(id);
                res = result.ToList();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }
        public bool SaveGeneralData(TOS_Services.GeneralData GeneralData)
        {
            TOS_Services.ResultData res = new TOS_Services.ResultData();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.SaveGeneralData(GeneralData);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }

        #endregion


        #region "ePaymentSystem"

        public string GetJsonPInfoReportData(string EmpId, string FromDate, string ToDate, string PID, string Info_Type, string Site, string Status)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonPInfoReportData(EmpId, FromDate, ToDate, PID, Info_Type, Site, Status);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public string GetePayJsonData(string Master)
        {
            string res = string.Empty;
            try
            {
               // EPAYRSServices.EPAYRS_ServicesSoapClient EPAYR = new EPAYRSServices.EPAYRS_ServicesSoapClient();
                FIHServices.FIHServicesSoapClient FIH = new FIHServices.FIHServicesSoapClient();
                WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
                HRServices.PMSServicesSoapClient PMS = new HRServices.PMSServicesSoapClient();
                //EPAYRSServices.EPAYRS_ServicesSoapClient EPAYR = new EPAYRSServices.EPAYRS_ServicesSoapClient();

                switch (Master)
                {
                    //case "GetePaymentRequestList":
                    //    res = EPAYR.GetRequestTypeDetails();
                    //    break;
                    //case "GetePaymentMethodType":
                    //    res = EPAYR.GetPaymentMethodType();
                    //    break;
                    //case "GetDocumentTypeList":
                    //    res = EPAYR.GetDocumentType();
                    //    break;
                    //case "GetePRSitenames":
                    //    res = EPAYR.GetSiteName();
                    //    break;
                    //case "GetPaymentType":
                    //    res = EPAYR.GetPaymentType();
                    //    break;

                    case "GetePRTypeList":
                        res = FIH.ePRGetRequestTypeDetails();
                        break;
                    case "GetePRUserDeptList":
                        res = FIH.ePRGetUserDeptDetails();
                        break;
                    case "GetePRPurchseDeptList":
                        res = FIH.ePRGetPurchseDeptDetails();
                        break;
                    case "GetePRCurrencyType":
                        res = FIH.ePRGetCurrencyTypeDetails();
                        break;
                    case "GetePRSecondHandMCList":
                        res = FIH.GetePRSecondHandMCType();
                        break;
                    case "GetePRIdleAssetList":
                        res = FIH.GetePRIdleAssetType();
                        break;
                    case "GetePRAssetTypeDetails":
                        res = FIH.GetePRAssetType();
                        break;
                    case "GetePRStatus":
                        res = FIH.GetePRStatus();
                        break;
                    case "GetePRCategory":
                        res = FIH.GetePRCategory();
                        break;
                    case "GetePRBUSite":
                        res = FIH.GetePRBUSite();
                        break;
                    case "GetFilter":
                        res = FIH.GetFilterTypes();
                        break;
                    case "GetReportTypes":
                        res = FIH.GetReportTypes();
                        break;
                    case "GetVehicleCategory":
                        res = wf.GetVehicleCategory();
                        break;
                    case "GetVehicleType":
                        res = wf.GetVehicleType();
                        break;
                    case "GetVehicleVendor":
                        res = wf.GetVehicleVendor();
                        break;
                    case "GetVehicleBookingCategory":
                        res = wf.GetVehicleBookingCategory();
                        break;
                    case "GetPMSSite":
                        res = PMS.GetJsonSiteMaster(0);
                        break;
                    case "GetPMSPlant":
                        res = PMS.GetJsonPlantMaster(0);
                        break;
                    case "GetKaizenDeliverable":
                        res = wf.GetKaizenDeliverable();
                        break;
                    case "GetBUHeadMaster":
                        res = wf.GetJsonBusinessUnit();
                        break;
                    case "GetExpenseType":
                        res = wf.GetExpenseType();
                        break;
                    case "GetPubPOBusiness":
                        res = wf.GetPubPOBusiness();
                        break;
                    case "GetPubPOBUCode":
                        res = wf.GetPubPOBUCode();
                        break;
                    case "GetPOInvoiceType":
                        res = wf.GetPOInvoiceType();
                        break;
                    case "GetPOVendorCode":
                        res = wf.GetPOVendorcode();
                        break;
                    case "GetPOVendorName":
                        res = wf.GetPOVendorname();
                        break;
                    case "GetNonBOMPOType":
                        res = wf.GetNonBOMPOType();
                        break;
                }
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }
        public string GetPRVendorDetails(string strValue)
        {
            string ress = string.Empty;
            try
            {
                EPAYRSServices.EPAYRS_ServicesSoapClient fih = new EPAYRSServices.EPAYRS_ServicesSoapClient();
                ress = fih.GetPRVendorDetails(strValue);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return ress;
        }
        public string GetJsonPayRayReportData(string Filter, string ReportTypes, string UserID, string ReqType, string UserDeptName, string Status, string DocumentType, string BusinessUnit, string FromDate, string ToDate, string PaymentRequestNo, string PID, string VendorDetails)
        {
            string res = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
                res = wf.GetJsonPayRReportData(Filter, ReportTypes, UserID, ReqType, UserDeptName, Status, DocumentType, BusinessUnit, FromDate, ToDate, PaymentRequestNo, PID, VendorDetails);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }
        public string GetPayQueryFormData(string PID, string UserDeptName, string PRNo, string DocType, string ReqType, string Vendor, string Status, string FromDate, string ToDate, string ModifiedBy)
        {
            string ress = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
                ress = wf.GetPaymentQueryData(PID, UserDeptName, PRNo, DocType, ReqType, Vendor, Status, FromDate, ToDate, this.UserID);

            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return ress;

        }

       

        #endregion


        #region "ePRSystem"
        public string GetUserDeptHead(string deptname)
        {
            string ress = string.Empty;
            try
            {
                FIHServices.FIHServicesSoapClient fih = new FIHServices.FIHServicesSoapClient();
                ress = fih.ePRGetUserDeptManagerDetails(deptname);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return ress;
        }

        public string GetJsonPRReportData(string Filter, string Report, string UserID, string ReqType, string UserDeptName, string Status, string Category, string BusinessUnit, string FromDate, string ToDate, string PurchaseRequestNo, string PID, string GLCode, string AssetNo)
        {
            string res = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
                res = wf.GetJsonPRReportData(Filter, Report, UserID, ReqType, UserDeptName, Status, Category, BusinessUnit, FromDate, ToDate, PurchaseRequestNo, PID, GLCode, AssetNo);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

       

        public string GetUserDeptLeader(string deptname)
        {
            string ress = string.Empty;
            try
            {
                FIHServices.FIHServicesSoapClient fih = new FIHServices.FIHServicesSoapClient();
                ress = fih.ePRGetUserDeptLeaderDetails(deptname);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return ress;
        }

        public string GetEPRDeptCodeLeader(string category,string deptname)
        {
            string ress = string.Empty;
            try
            {
                FIHServices.FIHServicesSoapClient fih = new FIHServices.FIHServicesSoapClient();
                ress = fih.GetDeptCodeLeaderDetails(category, deptname);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return ress;
        }

        public string Get_AppID(string App, string strVal)
        {
            string res = string.Empty;
            try
            {
                switch (App)
                {
                    case "ePR":
                        string[] strValues = strVal.Split('~');
                        DataTable dtAppID = GetData("sp_GetApproverList_New", "Legal@" + strValues[1] + "~" + "PRType@" + strValues[3] + "~" + "PRCategory@" + strValues[5] + "~" + "DeptName@" + strValues[7]);
                        res = dtAppID.Rows[0]["AppId"].ToString().Trim();

                        if (res != "")
                        {
                            res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        }
                        else
                        {
                            res = "0";
                        }
                        break;
                    case "ePO":
                        strValues = strVal.Split('~');
                        //dtAppID = GetData("sp_GetNonBOMPOApproverList", "BUCode@" + strValues[49] + "~" + "Business@" + strValues[47] + "~" + "PONo@" + strValues[5] + "~" + "UserID@" + this.UserID);
                        dtAppID = GetData("sp_GetNonBOMPOApproverList", "BUCode@" + strValues[53] + "~" + "Business@" + strValues[51] + "~" + "PONo@" + strValues[9] + "~" + "UserID@" + this.UserID);
                        res = dtAppID.Rows[0]["AppId"].ToString().Trim();

                        if (res != "")
                        {
                            res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        }
                        else
                        {
                            res = "0";
                        }
                        break;
                    case "ePay":
                        strValues = strVal.Split('~');
                        dtAppID = GetData("sp_GetPaymentApproverList", "PRType@" + strValues[3] + "~" + "POType@" + strValues[7] + "~" + "DocumentType@" + strValues[13] + "~" + "DeptName@" + strValues[5]);
                        res = dtAppID.Rows[0]["AppId"].ToString().Trim();

                        if (res != "")
                        {
                            res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        }
                        else
                        {
                            res = "0";
                        }
                        break;
                    case "eVehicle":
                        strValues = strVal.Split('~');
                        dtAppID = GetData("sp_GetVehicleApproverList_New", "Legal@" + strValues[3] + "~" + "UserID@" + this.UserID);
                        res = dtAppID.Rows[0]["AppId"].ToString().Trim();

                        if (res != "")
                        {
                            res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        }
                        else
                        {
                            res = "0";
                        }
                        break;
                    case "eKZ":
                        strValues = strVal.Split('~');
                        dtAppID = GetData("sp_GetKZApproverList_New", "Legal@" + strValues[3] + "~Deliverable@" + strValues[21] + "~Site@" + strValues[5] + "~Plant@" + strValues[13] + "~Dept@" + strValues[15] + "~Section@" + strValues[17] + "~UserID@" + this.UserID);
                        res = dtAppID.Rows[0]["AppId"].ToString().Trim();

                        if (res != "")
                        {
                            res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        }
                        else
                        {
                            res = "0";
                        }
                        break;
                    case "eFood":
                        strValues = strVal.Split('~');
                        dtAppID = GetData("sp_GetFoodApproverList_New", "Legal@" + strValues[3] + "~" + "UserID@" + this.UserID);
                        res = dtAppID.Rows[0]["AppId"].ToString().Trim();

                        if (res != "")
                        {
                            res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        }
                        else
                        {
                            res = "0";
                        }
                        break;
                    case "VMF":
                        strValues = strVal.Split('~');
                        dtAppID = GetData("sp_GetVMFApproverList_New","Legal@" + strValues[5] + "~" + "Site@" + strValues[7] + "~" + "UserID@" + this.UserID);
                        res = dtAppID.Rows[0]["AppId"].ToString().Trim();

                        if (res != "")
                        {
                            res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        }
                        else
                        {
                            res = "0";
                        }
                        break;
                    case "eSwipe":
                        strValues = strVal.Split('~');
                        dtAppID = GetData("sp_GetDynamicAppID", "EmpID@" + strValues[0] + "~" + "App@" + App);
                        res = dtAppID.Rows[0]["AppId"].ToString().Trim();

                        if (res != "")
                        {
                            res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        }
                        else
                        {
                            res = "0";
                        }
                        break;
                    case "eEIssue":
                        strValues = strVal.Split('~');
                        dtAppID = GetData("sp_GetExpenseApproverList_New", "Legal@" + strValues[1] + "~" + "App@" + App + "~" + "Site@" + strValues[3] + "~" + "Plant@" + strValues[5] + "~" + "Dept@" + strValues[7] + "~" + "Section@" + strValues[9] + "~" + "BU@" + strValues[11] + "~" + "CostCenter@" + strValues[13] + "~" + "UserID@" + this.UserID);
                        res = dtAppID.Rows[0]["AppId"].ToString().Trim();

                        if (res != "")
                        {
                            res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        }
                        else
                        {
                            res = "0";
                        }
                        break;
                    case "eEReturn":
                        strValues = strVal.Split('~');
                        dtAppID = GetData("sp_GetExpenseApproverList_New", "Legal@" + strValues[3] + "~" + "App@" + App + "~" + "Site@" + strValues[7] + "~" + "Plant@" + strValues[9] + "~" + "Dept@" + strValues[11] + "~" + "Section@" + strValues[13] + "~" + "BU@" + strValues[15] + "~" + "CostCenter@" + strValues[17] + "~" + "UserID@" + this.UserID);
                        res = dtAppID.Rows[0]["AppId"].ToString().Trim();

                        if (res != "")
                        {
                            res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        }
                        else
                        {
                            res = "0";
                        }
                        break;
                    case "eITSN":
                        strValues = strVal.Split('~');
                        dtAppID = GetData("sp_GetITServiceApproverList_New", "Legal@" + strValues[3] + "~" + "App@" + App + "~" + "UserID@" + this.UserID);
                        res = dtAppID.Rows[0]["AppId"].ToString().Trim();

                        if (res != "")
                        {
                            res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        }
                        else
                        {
                            res = "0";
                        }
                        break;
                    case "eITSIM":
                        strValues = strVal.Split('~');
                        dtAppID = GetData("sp_GetSimApproverList_New", "Legal@" + strValues[5] + "~" + "SiteName@" + strValues[7] + "~" + "Form@" + strValues[19] + "~" + "UserID@" + this.UserID);
                        res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        if (res != "")
                        {
                            res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        }
                        else
                        {
                            res = "0";
                        }
                        break;
                    case "eITAD":
                        strValues = strVal.Split('~');
                        dtAppID = GetData("[sp_GetADApproverList]", "UserID@" + this.UserID);
                        res = dtAppID.Rows[0]["AppId"].ToString().Trim();

                        if (res != "")
                        {
                            res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        }
                        else
                        {
                            res = "0";
                        }
                        break;
                    case "eITNet":
                        strValues = strVal.Split('~');
                        dtAppID = GetData("sp_GetITServiceApproverList_New", "Legal@" + strValues[3] + "~" + "App@" + App + "~" + "UserID@" + this.UserID);
                        res = dtAppID.Rows[0]["AppId"].ToString().Trim();

                        if (res != "")
                        {
                            res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        }
                        else
                        {
                            res = "0";
                        }
                        break;
                    case "eTNSPAY":
                        strValues = strVal.Split('~');
                        dtAppID = GetData("sp_GetTNSApproverList", "UserID@" + this.UserID);
                        res = dtAppID.Rows[0]["AppId"].ToString().Trim();

                        if (res != "")
                        {
                            res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        }
                        else
                        {
                            res = "0";
                        }
                        break;
                    case "Resignation":
                        strValues = strVal.Split('~');
                        dtAppID = GetData("sp_GetDynamicAppID", "EmpID@" + strValues[0] + "~" + "App@" + App);
                        res = dtAppID.Rows[0]["AppId"].ToString().Trim();

                        if (res != "")
                        {
                            res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        }
                        else
                        {
                            res = "0";
                        }
                        break;
                    case "ExitInterview":
                        strValues = strVal.Split('~');
                        dtAppID = GetData("sp_GetDynamicAppID", "EmpID@" + strValues[0] + "~" + "App@" + App);
                        res = dtAppID.Rows[0]["AppId"].ToString().Trim();

                        if (res != "")
                        {
                            res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        }
                        else
                        {
                            res = "0";
                        }
                        break;
                    case "ResignationHandOver":
                        strValues = strVal.Split('~');
                        dtAppID = GetData("sp_GetDynamicAppID", "EmpID@" + strValues[0] + "~" + "App@" + App);
                        res = dtAppID.Rows[0]["AppId"].ToString().Trim();

                        if (res != "")
                        {
                            res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        }
                        else
                        {
                            res = "0";
                        }
                        break;
                    case "eITransfer":
                        strValues = strVal.Split('~');
                        dtAppID = GetData("sp_GetInternalTransferApproverList", "UserID@" + this.UserID);
                        res = dtAppID.Rows[0]["AppId"].ToString().Trim();

                        if (res != "")
                        {
                            res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        }
                        else
                        {
                            res = "0";
                        }
                        break;
                    case "EmpContactDetails":
                        strValues = strVal.Split('~');
                        dtAppID = GetData("sp_GetDynamicAppID", "EmpID@" + strValues[0] + "~" + "App@" + App);
                        res = dtAppID.Rows[0]["AppId"].ToString().Trim();

                        if (res != "")
                        {
                            res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        }
                        else
                        {
                            res = "0";
                        }
                        break;
                    case "MMPI":
                        strValues = strVal.Split('~');
                        dtAppID = GetData("sp_GetPriceInfoApproverList",  "SiteName@" + strValues[1] + "~" + "UserID@" + this.UserID);
                        res = dtAppID.Rows[0]["AppId"].ToString().Trim();

                        if (res != "")
                        {
                            res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        }
                        else
                        {
                            res = "0";
                        }
                        break;
                    case "WHInternalVehicle":
                        strValues = strVal.Split('~');
                        dtAppID = GetData("sp_GetDynamicAppID", "EmpID@" + strValues[0] + "~" + "App@" + App);
                        res = dtAppID.Rows[0]["AppId"].ToString().Trim();

                        if (res != "")
                        {
                            res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        }
                        else
                        {
                            res = "0";
                        }
                        break;
                    case "InternalSales":
                        strValues = strVal.Split('~');
                        dtAppID = GetData("sp_GetInternalSalesApproverList", "UserID@" + this.UserID);
                        res = dtAppID.Rows[0]["AppId"].ToString().Trim();

                        if (res != "")
                        {
                            res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        }
                        else
                        {
                            res = "0";
                        }
                        break;
                    case "EDCS":
                        strValues = strVal.Split('~');
                        dtAppID = GetData("sp_GetEDCSApproverList_New", "Legal@" + strValues[3] + "~" + "Site@" + strValues[3] + "~" + "Project@" + strValues[5] + "~" + "ExternalProvider@" + strValues[7] + "~" + "UserID@" + this.UserID);
                        res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        if (res != "")
                        {
                            res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        }
                        else
                        {
                            res = "0";
                        }
                        break;
                    case "P2P":
                        strValues = strVal.Split('~');
                        dtAppID = GetData("sp_GetP2PAppid", "Legal@" + strValues[1] + "~" + "Site@" + strValues[3] + "~" + "Project@" + strValues[5] + "~" + "Form@" + strValues[7] + "~" + "UserID@" + this.UserID);
                        res = dtAppID.Rows[0]["AppId"].ToString().Trim();

                        if (res != "")
                        {
                            res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        }
                        else
                        {
                            res = "0";
                        }
                        break;
                    case "RDuty":
                        strValues = strVal.Split('~');
                        dtAppID = GetData("sp_GetDutyApproverList", "Site@" + strValues[3] + "~" + "Project@" + strValues[5] + "~" + "ExternalProvider@" + strValues[7] + "~" + "VendorType@" + strValues[9] + "~" + "UserID@" + this.UserID);
                        res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        if (res != "")
                        {
                            res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        }
                        else
                        {
                            res = "0";
                        }
                        break;
                    case "AOD":
                        strValues = strVal.Split('~');
                        dtAppID = GetData("SP_GetAODApproverList_New", "Legal@" + strValues[3] + "~" + "Site@" + strValues[5] + "~" + "Project@" + strValues[7] + "~" + "Dept@" + strValues[11] + "~" + "Type@" + strValues[15] + "~" + "UserID@" + this.UserID);
                        res = dtAppID.Rows[0]["AppId"].ToString().Trim();

                        if (res != "")
                        {
                            res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        }
                        else
                        {
                            res = "0";
                        }
                        break;
                    case "ManpowerReqForm":
                        strValues = strVal.Split('~');
                        dtAppID = GetData("SP_GetMRFAppid_New", "Legal@" + strValues[3] + "~" + "Type@" + strValues[5] + "~" + "Site@" + strValues[7] + "~" + "UserID@" + this.UserID);
                        res = dtAppID.Rows[0]["AppId"].ToString().Trim();

                        if (res != "")
                        {
                            res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        }
                        else
                        {
                            res = "0";
                        }
                        break;

                    //case "ePR":
                    //    string[] strValues = strVal.Split('~');
                    //    DataTable dtAppID = GetData("sp_GetApproverList", "PRType@" + strValues[1] + "~" + "PRCategory@" + strValues[3] + "~" + "DeptName@" + strValues[5]);
                    //    if (dtAppID.Rows.Count > 0)
                    //    {
                    //        res = dtAppID.Rows[0]["AppId"].ToString();
                    //    }
                    //    else
                    //    {
                    //        res = "0";
                    //    }
                    //    break;  

                    case "HouseKeeping":
                        strValues = strVal.Split('~');
                        dtAppID = GetData("SP_GetHouseKeepingApproverList", "RequestCategory_Type@" + strValues[1] + "~" + "Request_Type@" + strValues[2] + "~" + "Site_Name@" + strValues[3] + "~" + "UserID@" + strValues[0]);
                        res = dtAppID.Rows[0]["AppId"].ToString().Trim();

                        if (res != "")
                        {
                            res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        }
                        else
                        {
                            res = "0";
                        }
                        break;
                    case "PurchaseInfo":
                        strValues = strVal.Split('~');
                        dtAppID = GetData("SP_GetPurchaseInfoApproverList", "Info_Type@" + strValues[3] + "~" + "Site_Name@" + strValues[5] + "~" + "UserID@" + strValues[3]);
                        res = dtAppID.Rows[0]["AppId"].ToString().Trim();

                        if (res != "")
                        {
                            res = dtAppID.Rows[0]["AppId"].ToString().Trim();
                        }
                        else
                        {
                            res = "0";
                        }
                        break;
                }
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public string GetQueryFormData(string PID, string UserDeptName, string PRNo, string Category, string ReqType, string Status, string FromDate, string ToDate)
        {
            string ress = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
                ress = wf.GetNonBOMPurchaseQueryData(PID, UserDeptName, PRNo, Category, ReqType, Status, FromDate, ToDate, this.UserID);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return ress;

        }

        #endregion

        #region "Application"
        public string GetApplicationList(int id)
        {
            string res = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                res = tf.GetJsonApplicationList(id);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public string GetApplicationName(int id)
        {
            string res = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                res = tf.GetApplicationGroup(id);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public string GetSiteName(int id)
        {
            string res = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                res = tf.GetSiteGroup(id);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public DataTable GetSaveListWithPara(string SPName, DataTable dt, string para1, string para2)
        {
            DataTable dtres = new DataTable();
            try
            {
                WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
                dtres = wf.GetSaveListWithPara(SPName, dt, para1, para2);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return dtres;
        }

        public static DataTable ToDataTable<T>(List<T> items)
        {
            DataTable dataTable = new DataTable(typeof(T).Name);

            //Get all the properties
            PropertyInfo[] Props = typeof(T).GetProperties(BindingFlags.Public | BindingFlags.Instance);
            foreach (PropertyInfo prop in Props)
            {
                //Defining type of data column gives proper data table 
                var type = (prop.PropertyType.IsGenericType && prop.PropertyType.GetGenericTypeDefinition() == typeof(Nullable<>) ? Nullable.GetUnderlyingType(prop.PropertyType) : prop.PropertyType);
                //Setting column names as Property names
                dataTable.Columns.Add(prop.Name, type);
            }
            foreach (T item in items)
            {
                var values = new object[Props.Length];
                for (int i = 0; i < Props.Length; i++)
                {
                    //inserting property values to datatable rows
                    values[i] = Props[i].GetValue(item, null);
                }
                dataTable.Rows.Add(values);
            }
            //put a breakpoint here and check datatable
            return dataTable;
        }
        public bool SaveApplicationMaster(WFServices.Application ApplicationMaster)
        {
            WFServices.ResultData res = new WFServices.ResultData();
            try
            {

                //    DataTable TD = ToDataTable(ApprLevel);
                //    StringBuilder sb = new StringBuilder();
                //    string csvString = "";
                //    for (int i = 0; TD.Rows.Count > i; i++)
                //    {
                //        if (i == 0)
                //        {
                //            //csvString = string.Join(",", TD.Rows[i][1].ToString() , TD.Rows[i][0].ToString(), (TD.Rows[i][2].ToString().ToUpper() == "TRUE") ? 1 : 0, TD.Rows[i][3].ToString() );
                //            csvString = string.Join(",", "'" + TD.Rows[i][1].ToString() + "'", TD.Rows[i][0].ToString(), (TD.Rows[i][2].ToString().ToUpper() == "TRUE") ? 1 : 0, "'" + TD.Rows[i][3].ToString() + "'");
                //            sb.Append(csvString);
                //        }
                //        else
                //        {
                //            sb.Append("$");
                //            //csvString = string.Join(",", TD.Rows[i][1].ToString(), TD.Rows[i][0].ToString(), (TD.Rows[i][2].ToString().ToUpper() == "TRUE") ? 1 : 0,  TD.Rows[i][3].ToString() );
                //            csvString = string.Join(",", "'" + TD.Rows[i][1].ToString() + "'", TD.Rows[i][0].ToString(), (TD.Rows[i][2].ToString().ToUpper() == "TRUE") ? 1 : 0, "'" + TD.Rows[i][3].ToString() + "'");
                //            sb.Append(csvString);
                //        }



                //   }


                WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                res = tf.SaveApplicationMaster(ApplicationMaster);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }


        public string GetJsonLevelList(int id)
        {
            string res = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                res = tf.GetJsonLevelList(id);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        #endregion


        #region "ShiftChange"
        public string GetJsonShiftChange(int id)
        {
            string res = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                res = tf.GetJsonShiftChange(id);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }
        public string GetJsonShiftChange_History(string Pid, int month, int year)
        {
            string res = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                res = tf.GetJsonShiftChange_History(Pid, month, year);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }
        public WFServices.ShiftChange GetShiftChange(int id)
        {
            WFServices.ShiftChange res = new WFServices.ShiftChange();
            try
            {
                WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                var result = tf.GetShiftChangeList(0);
                res = result.Where(x => x.ID == id).FirstOrDefault();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }
        public bool SaveShiftChange(WFServices.ShiftChange ShiftChange, string UserID, string UserPassword, List<string> aprvLst)
        {
            WFServices.ResultData res = new WFServices.ResultData();
            DataTable Result = new DataTable();
            DataTable AppVList = new DataTable();
            AppVList = Models.WorkFlow.ListToDataTable(aprvLst);

            try
            {
                WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                HRServices.PMSServicesSoapClient hr = new HRServices.PMSServicesSoapClient();
                string IP = GetClientIPAddr();//hr.GetClintIP();

                Result = tf.AddRequestForm(UserID, UserPassword, ShiftChange.AppID, ShiftChange.Reason, IP, AppVList);


                if (Convert.ToInt32(Result.Rows[0]["PID"].ToString()) > 0)
                {
                    ShiftChange.PID = Convert.ToInt32(Result.Rows[0]["PID"].ToString());
                    HttpContext.Current.Session["NewPID"] = Result.Rows[0]["PID"].ToString();
                    res = tf.SaveShiftChange(ShiftChange);

                    //objImport.GetApproverImport(Result, "ApprovalHistory_Save_" +ShiftChange.MenuId);
                }



            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }

        public bool SaveShiftChangeMasterHistory(DataTable Result)
        {


            WFServices.Workflow dataValue = new WFServices.Workflow();

            try
            {
                dataValue.AppID = Convert.ToInt32(Result.Rows[0]["AppID"].ToString());
                dataValue.PID = Convert.ToInt32(Result.Rows[0]["PID"].ToString());
                dataValue.TID = Convert.ToInt32(Result.Rows[0]["TID"].ToString());
                dataValue.TaskName = Result.Rows[0]["TaskName"].ToString();
                dataValue.Applicant = Result.Rows[0]["Applicant"].ToString();
                dataValue.ResponsibleID = 0;
                dataValue.ResponsibleName = Result.Rows[0]["ResponsibleName"].ToString();
                dataValue.Result = Result.Rows[0]["Result"].ToString();
                dataValue.ApprovedDate = DateTime.Now;

                WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();

                tf.SaveApprovalHistory(dataValue);

                return true;
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);

                return false;
            }

        }


        public string CurrentShift(string Id, DateTime FromDate, DateTime Todate)
        {
            string res = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                res = tf.GetJsonCurrentShift(Id, FromDate, Todate);

            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public static string GetLocalIPAddress()
        {
            var host = Dns.GetHostEntry(Dns.GetHostName());
            foreach (var ip in host.AddressList)
            {
                if (ip.AddressFamily == AddressFamily.InterNetwork)
                {
                    return ip.ToString();
                }
            }
            throw new Exception("No network adapters with an IPv4 address in the system!");
        }

        public string GetReplyIDs(int PID)
        {
            string res = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                res = tf.GetJsonGetReplyIDs(PID);


            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public string GetAppID(int PID)
        {
            string res = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                res = tf.GetAppID(PID);


            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public string CheckReply(int PID)
        {
            string res = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                res = tf.CheckReply(PID);


            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }
        public string CheckApprover(string UserID, string AppID, string Limitation)
        {
            DataSet result = new DataSet();
            string res = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                result = tf.GetLevelList(Convert.ToInt32(AppID), Limitation);

                var obj = new App
                {
                    InchargeID = result.Tables[1].Rows[0]["Incharge"].ToString(),
                    HeadofdepID = result.Tables[1].Rows[0]["head"].ToString()
                };
                System.Web.Script.Serialization.JavaScriptSerializer serializer = new System.Web.Script.Serialization.JavaScriptSerializer();
                res = serializer.Serialize(obj);

            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }
        public class App
        {
            public string InchargeID;
            public string HeadofdepID;
        }
        #endregion

        #region"Approverdetails"
        public string GetApproverdetailsList(string id)
        {
            string res = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                res = tf.GetApproverdetails(id);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public string GetApproverofList(string UserID, string Limitation, string AppID)
        {
            string res = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                res = tf.GetListofApporver(AppID, Limitation, UserID);


            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        #endregion

        #region "Report"
        public string GetJsonReportData(string empid, int month, int year, int LabourCatId, TOS_Services.OMIS objPOmis, string Fromdate, string Todate, string Report, int NoofDays)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonReportData(empid, month, year, LabourCatId, objPOmis, Fromdate, Todate, Report, this.UserID, NoofDays);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public DataTable GetJsonReportDataTable(string empid, int month, int year, int LabourCatId, TOS_Services.OMIS objPOmis, string Fromdate, string Todate, string Report, int NoofDays)
        {
            DataTable res = new DataTable();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonReportDataTable(empid, month, year, LabourCatId, objPOmis, Fromdate, Todate, Report, this.UserID, NoofDays);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }





        #endregion

        #region "Get Data from SP"

        public string GetJsonData_WithOMIS(string SP_Name, string EmpId, TOS_Services.OMIS objomis, string Fromdate, string Todate, string UserID)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonData_WithOMIS(SP_Name, EmpId, objomis, Fromdate, Todate, UserID);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }
        public DataTable GetDynamicData(string SPName, string Parameter, string app)
        {
            DataTable dt = new DataTable();
            try
            {
                if (app == "wf")
                {
                    WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
                    dt = wf.GetData(SPName, Parameter);
                }
                else if (app == "Cdb")
                {
                    ChinaDB.ChinaDBSoapClient ChinaDB = new ChinaDB.ChinaDBSoapClient();
                    dt = ChinaDB.GetData(SPName, Parameter);
                }
                else
                {
                    TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                    DataSet ds = new DataSet();
                    ds = tf.GetDataSet(SPName, Parameter);
                    dt = ds.Tables[0];
                }


            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return dt;
        }

        public List<object> GetDynamicDataList(string SPName, string Parameter, string app)
        {
            List<object> res = new List<object>();
            try
            {
                if (app == "wf")
                {
                    WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
                    res.Add(wf.GetJsonDataList(SPName, Parameter));
                }
                else if (app == "Cdb")
                {
                    ChinaDB.ChinaDBSoapClient ChinaDB = new ChinaDB.ChinaDBSoapClient();
                    res.Add(ChinaDB.GetJsonDataList(SPName, Parameter));                    
                }
                else
                {
                    TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();                 
                    res.Add( tf.GetJsonDataList(SPName, Parameter));                   
                }                
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }
        public DataTable GetData(string SPName, string Parameter)
        {
            DataTable dt = new DataTable();
            try
            {
                WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
                dt = wf.GetData(SPName, Parameter);  
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return dt;
        }

        public DataSet GetDataSet(string SPName, string Parameter)
        {
            DataSet ds = new DataSet();
            try
            {
                WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
                ds = wf.GetDataSet(SPName, Parameter);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return ds;
        }
        public DataTable GetSaveList(string SPName, DataTable dt)
        {
            DataTable dtres = new DataTable();
            try
            {
                WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
                dtres = wf.GetSaveList(SPName, dt);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return dt;
        }

        public List<string> GetJsonDataList(string SPName, string Parameter)
        {
            List<string> ret = new List<string>();
            try
            {
                WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
                ret = wf.GetJsonDataList(SPName, Parameter).ToList();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return ret;
        }
        #endregion


        #region"HelpDoc"
        public string GetJsonHelpDocument(int id)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonHelpDocument(id);
            }

            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }


        public bool EditHelpDocument(Models.HelpDocument HelpDoc)
        {
            TOS_Services.ResultData res = new TOS_Services.ResultData();
            TOMS.TOS_Services.HelpDocument Help = new TOS_Services.HelpDocument();
            Help.DocID = HelpDoc.DocID;
            Help.strRollID = HelpDoc.strRollID;
            Help.strFileName = HelpDoc.strFileName;
            Help.IsActive = HelpDoc.IsActive;
            Help.strModifiedBy = HelpDoc.strModifiedBy;
            //HelpDoc.ModifiedAt;

            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.SaveHelpDocument(Help);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return false;
            }
            return res.Status;
        }


        public string GetJsonGetHelpDocumentlist(string UserID)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonGetHelpDocumentlist(UserID);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        #endregion


        #region "Report Types"
        public string GetWFReportTypes(string strValue)
        {
            string ress = string.Empty;
            try
            {
                FIHServices.FIHServicesSoapClient FIH = new FIHServices.FIHServicesSoapClient();
                ress = FIH.GetWFReportTypes(strValue);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return ress;
        }
        #endregion

        #region "Kaizen"

        public DataTable GetMasJsonData(string Sp_Name, string empid)
        {
            DataTable res = new DataTable();
            try
            {
                WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                res = tf.GetData(Sp_Name, "Empid@" + empid);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public DataTable Get_Site_Info(string SPName, string strValue)
        {
            DataTable ress = new DataTable();
            try
            {
                WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                ress = tf.GetData(SPName, strValue);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return ress;
        }

        public string GetSectionInfo(string strValue)
        {
            string ress = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                ress = tf.GetSectionInfo(strValue);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return ress;
        }

        public string GetDepartmentInfo(string strValue)
        {
            string ress = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                ress = tf.GetDepartmentInfo(strValue);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return ress;
        }

        public string GetKQueryFormData(string PID, string Department, string KaizenNo, string Deliverable, string Site,
                        string Plant, string Status, string FromDate, string ToDate)
        {
            string ress = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
                ress = wf.GetKaizenQueryData(PID, Department, KaizenNo, Deliverable, Site, Plant, Status, FromDate, ToDate, this.UserID);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return ress;

        }




        public string GetJsonKZReportData(string Filter, string ReportTypes, string Deliverable, string UserDepartment, string Status, string UserPlant, string BusinessUnit,
               string FromDate, string ToDate, string KaizenNo, string PID, string KZEmpID, string Site, string Empid)
        {
            string res = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
                res = wf.GetJsonKZReportData(Filter, ReportTypes, Deliverable, UserDepartment, Status, UserPlant, BusinessUnit, FromDate, ToDate, KaizenNo, PID, KZEmpID, Site, Empid);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }


        #endregion


        #region "Food"

        public string GetFoodQueryFormData(string PID, string AllocationNo, string FromDate, string ToDate)
        {
            string ress = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
                ress = wf.GetFoodQueryData(PID, AllocationNo, FromDate, ToDate, this.UserID);

            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return ress;

        }

        public string GetJsonFoodReportData(string Filter, string ReportTypes, string Empid, string Status, string FromDate, string ToDate, string Site, string PID)
        {
            string res = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
                res = wf.GetJsonFoodReportData(Filter, ReportTypes, Empid, Status, FromDate, ToDate, Site, PID);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }


        #endregion

        #region "VMF"
        public string GetVMFMasterData(string Master)
        {
            string ress = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
                ress = wf.GetVMFMasterData(Master);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return ress;
        }


        public string GetJsonVMFReportData(string Filter, string ReportTypes, string VendorName, string VendorCode, string Country, string City, string PostalCode, string Status,
                string FromDate, string ToDate, string VMFNo, string PID)
        {
            string res = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
                res = wf.GetJsonVMFReportData(Filter, ReportTypes, VendorName, VendorCode, Country, City, PostalCode, Status, FromDate, ToDate, VMFNo, PID, this.UserID);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        public string GetVMFQueryFormData(string FromDate, string ToDate, string VendorCode, string Status, string PID, string VMFNo)
        {
            string ress = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
                ress = wf.GetVMFQueryFormData(FromDate, ToDate, VendorCode, Status, PID, VMFNo, this.UserID);

            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return ress;

        }

        #endregion

        #region "Expense"

        public string GetExpenseQueryFormData(string Site, string Plant, string Department, string BU, string CostCenter, string ExpenseType,
            string FromDate, string ToDate, string Status, string EIRNo, string PID)
        {
            string ress = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
                ress = wf.GetExpenseQueryData(Site, Plant, Department, BU, CostCenter, ExpenseType,
             FromDate, ToDate, Status, EIRNo, PID, this.UserID);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return ress;

        }

        public string GetJsonExpenseReportData(string Filter, string ReportTypes, string Site, string Plant, string BU, string CostCenter, string ExpenseType, string Status,
                string FromDate, string ToDate, string ExpenseNo, string PID)
        {
            string res = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
                res = wf.GetJsonExpenseReportData(Filter, ReportTypes, Site, Plant, BU, CostCenter, ExpenseType, Status, FromDate, ToDate, ExpenseNo, PID, this.UserID);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        #endregion

        #region "PO"
        public string GetJsonPOReportData(string Filter, string ReportTypes, string Empid, string PID, string PONumber, string VendorCode,
          string VendorName, string Status, string POType, string BUCode, string FromDate, string ToDate, string PRTrackingNo, string POFromDate, string POToDate)
        {
            string res = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
                res = wf.GetJsonPOReportData(Filter, ReportTypes, Empid, PID, PONumber, VendorCode,
             VendorName, Status, POType, BUCode, FromDate, ToDate, PRTrackingNo, POFromDate, POToDate);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }
        #endregion

        #region "Esign"

        public string GetPOQueryFormData(string PID, string PONo, string PRNo, string VendorCode, string VendorName, string Status, string FromDate, string ToDate, string POFromDate, string POToDate, string Proposer, string BUCode)
        {
            string ress = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient wf = new WFServices.WFServicesSoapClient();
                ress = wf.GetNonBOMPOQueryData(PID, PONo, PRNo, VendorCode, VendorName, Status, FromDate, ToDate, POFromDate, POToDate, Proposer, BUCode, this.UserID);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return ress;

        }
        public string GetESignName(string UserID)
        {
            string res = string.Empty;
            try
            {
                WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                //res = tf.GetESignName(UserID);


            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }
        #endregion
        #region"HouseKeeping"
        public string GetJsonHouseKeepingDetails(int id)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonHouseKeepingDetails(id, this.UserID);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }
        #endregion
        #region"HouseKeepingReport"

        public string GetJsonHouseKeepingReportData(string EmpId, string PID, string Status, string FromDate, string ToDate, string Site, string RequestCategory_Type, string Request_Type)
        {
            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonHouseKeepingReportData(EmpId, PID, Status, FromDate, ToDate, Site, RequestCategory_Type, Request_Type);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }
        #endregion

        #region "MemoDetails"
        public string GetJsonMemoDetails(int id)
        {

            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonMemoDetails(id, this.UserID);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }
        //--------------------WBSId-------------------------
        public string GetJsonWBSId(string id)
        {

            string res = string.Empty;
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonWBSId(id, this.UserID);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        //--------------------WBSId-------------------------

        public TOS_Services.MemoDetails GetMemoDetails(int id)
        {
            TOS_Services.MemoDetails res = new TOS_Services.MemoDetails();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                var result = tf.GetMemoDetailsList(0, this.UserID);
                //res = result.Where(x => x.ID == id).FirstOrDefault();
                res = result.FirstOrDefault();
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
                return res;
            }
            return res;
        }

        //---------------------------New Memo Transfer

        public DataTable GetJsonNewMemoTransfer(string Sp_Name, string FromMemoNumber, string FromWBSid, string ToMemoNumber, string ToWBSId, string TransferAmount, string TransferNote, string UserID)
        {

            // string res = string.Empty;
            DataTable res = new DataTable();
            try
            {
                TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                res = tf.GetJsonNewMemoTransfer(FromMemoNumber, FromWBSid, ToMemoNumber, ToWBSId, TransferAmount, TransferNote, this.UserID);
            }
            catch (Exception ex)
            {
                errLog.LogError(ex);
            }
            return res;
        }

        #endregion


    }
}