using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Data;
using TOMS.Common;

namespace TOMS.Models
{
    public class Import
    {
        ErrorLog errLog = new ErrorLog();
        #region "Import"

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

        public string GetJsonImport(DataTable dt, string Sp_Name, string action, string UserID, List<string> aprvLst, string AppID)
        {
            string res = string.Empty;
            try
            {
                var Services = Sp_Name.Substring(Sp_Name.Length - 3);

                DataTable Result = new DataTable();
                HRServices.PMSServicesSoapClient hr = new HRServices.PMSServicesSoapClient();

                if (Services == "_WF")
                {
                    WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();

                    if (action == "ID")
                    {

                        string IP = GetClientIPAddr();//hr.GetClintIP();
                        DataTable AppVList = new DataTable();
                        AppVList = Models.WorkFlow.ListToDataTable(aprvLst);
                        try
                        {
                            Result = tf.AddRequestForm(UserID, HttpContext.Current.Session["UserPassword"].ToString(), Convert.ToInt32(AppID), "Bulk", IP, AppVList);
                            if (Result.Rows.Count > 0)
                            {
                                if (Convert.ToInt32(Result.Rows[0]["PID"].ToString()) > 0)
                                {
                                    if (dt.Columns.Contains("Pid"))
                                    {
                                        dt.Columns.Remove("Pid");
                                    }


                                    System.Data.DataColumn newColumn = new System.Data.DataColumn("Pid", typeof(System.String));
                                    newColumn.DefaultValue = Convert.ToInt32(Result.Rows[0]["PID"].ToString());
                                    HttpContext.Current.Session["NewPID"] = Result.Rows[0]["PID"].ToString();
                                    //newColumn.SetOrdinal(1);
                                    dt.Columns.Add(newColumn);
                                    dt.Columns["Pid"].SetOrdinal(1);
                                    // res = tf.GetJsonImport(dt, Sp_Name, action, UserID);
                                    TOS_Services.TOSServicesSoapClient tos = new TOS_Services.TOSServicesSoapClient();
                                    res = tos.GetJsonImport(dt, Sp_Name.Replace("_WF", ""), "WF", UserID);
                                    //objImport.GetApproverImport(Result, "ApprovalHistory_Save_" +ShiftChange.MenuId);
                                }
                            }
                            else
                            {
                                res = "Error";
                            }
                        }
                        catch (Exception ex)
                        {
                            errLog.LogError_WithMethod(ex, UserID + "_" + Sp_Name);
                            res = "Error";
                        }

                    }
                    else
                    {
                        if (!dt.Columns.Contains("Pid"))
                        {

                            System.Data.DataColumn newColumn = new System.Data.DataColumn("Pid", typeof(System.String));
                            newColumn.DefaultValue = "0";
                            //newColumn.SetOrdinal(1);
                            dt.Columns.Add(newColumn);
                            dt.Columns["Pid"].SetOrdinal(1);
                        }
                        //res = tf.GetJsonImport(dt, Sp_Name, action, UserID);
                        TOS_Services.TOSServicesSoapClient tos = new TOS_Services.TOSServicesSoapClient();
                        res = tos.GetJsonImport(dt, Sp_Name.Replace("_WF", ""), "CD", UserID);


                    }


                }
                else if ((Sp_Name.Substring(Sp_Name.Length - 5)) == "_EPRS")
                {
                    FIHServices.FIHServicesSoapClient tf = new FIHServices.FIHServicesSoapClient();
                    res = tf.GetJsonImport(dt, Sp_Name, action, UserID);
                }
                else if ((Sp_Name.Substring(Sp_Name.Length - 4)) == "_WF1")
                {
                    WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                    res = tf.GetJsonImport(dt, Sp_Name, action, UserID);
                }
                else if ((Sp_Name.Substring(Sp_Name.Length - 4)) == "_WF2")
                {
                    WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();

                    if (action == "ID")
                    {

                        string IP = GetClientIPAddr();//hr.GetClintIP();
                        DataTable AppVList = new DataTable();
                        AppVList = Models.WorkFlow.ListToDataTable(aprvLst);
                        try
                        {
                            Result = tf.AddRequestForm(UserID, HttpContext.Current.Session["UserPassword"].ToString(), Convert.ToInt32(AppID), "Bulk", IP, AppVList);
                            if (Result.Rows.Count > 0)
                            {
                                if (Convert.ToInt32(Result.Rows[0]["PID"].ToString()) > 0)
                                {
                                    if (dt.Columns.Contains("Pid"))
                                    {
                                        dt.Columns.Remove("Pid");
                                    }


                                    System.Data.DataColumn newColumn = new System.Data.DataColumn("Pid", typeof(System.String));
                                    newColumn.DefaultValue = Convert.ToInt32(Result.Rows[0]["PID"].ToString());
                                    HttpContext.Current.Session["NewPID"] = Result.Rows[0]["PID"].ToString();
                                    //newColumn.SetOrdinal(1);
                                    dt.Columns.Add(newColumn);
                                    dt.Columns["Pid"].SetOrdinal(1);
                                    res = tf.GetJsonImport(dt, Sp_Name, action, UserID);
                                }
                            }
                            else
                            {
                                res = "Error";
                            }
                        }
                        catch (Exception ex)
                        {
                            errLog.LogError_WithMethod(ex, UserID + "_" + Sp_Name);
                            res = "Error";
                        }

                    }

                }
                //else if ((Sp_Name.Substring(Sp_Name.Length - 7)) == "_EPAYRS")
                //{
                //    EPAYRSServices.EPAYRS_ServicesSoapClient tf = new EPAYRSServices.EPAYRS_ServicesSoapClient();
                //    res = tf.GetJsonImport(dt, Sp_Name, action, UserID);
                //}
                    
                else if ((Sp_Name.Substring(Sp_Name.Length - 4)) == "_TOS")
                {
                    WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();

                    if (action == "ID")
                    {

                        string IP = GetClientIPAddr();//hr.GetClintIP();
                        DataTable AppVList = new DataTable();
                        AppVList = Models.WorkFlow.ListToDataTable(aprvLst);
                        try
                        {
                            Result = tf.AddRequestForm(UserID, HttpContext.Current.Session["UserPassword"].ToString(), Convert.ToInt32(AppID), "Bulk", IP, AppVList);
                            if (Result.Rows.Count > 0)
                            {
                                if (Convert.ToInt32(Result.Rows[0]["PID"].ToString()) > 0)
                                {
                                    if (dt.Columns.Contains("Pid"))
                                    {
                                        dt.Columns.Remove("Pid");
                                    }


                                    System.Data.DataColumn newColumn = new System.Data.DataColumn("Pid", typeof(System.String));
                                    newColumn.DefaultValue = Convert.ToInt32(Result.Rows[0]["PID"].ToString());
                                    HttpContext.Current.Session["NewPID"] = Result.Rows[0]["PID"].ToString();
                                    //newColumn.SetOrdinal(1);
                                    dt.Columns.Add(newColumn);
                                    dt.Columns["Pid"].SetOrdinal(1);
                                    res = tf.GetJsonImport(dt, Sp_Name, action, UserID);
                                }
                            }
                            else
                            {
                                res = "Error";
                            }
                        }
                        catch (Exception ex)
                        {
                            errLog.LogError_WithMethod(ex, UserID + "_" + Sp_Name);
                            res = "Error";
                        }

                    }

                }


                else
                {
                    TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                    res = tf.GetJsonImport(dt, Sp_Name, action, UserID);
                }
            }
            catch (Exception ex)
            {
                errLog.LogError_WithMethod(ex, UserID + "_" + Sp_Name);
            }
            return res;
        }
        public DataTable GetDTImport(DataTable dt, string Sp_Name, string action, string UserID, List<string> aprvLst, string AppID)
        {
            var Services = Sp_Name.Substring(Sp_Name.Length - 3);
            DataTable res = new DataTable();
            try
            {
                if (Services == "_WF")
                {

                    WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                    if (!dt.Columns.Contains("Pid"))
                    {
                        System.Data.DataColumn newColumn = new System.Data.DataColumn("Pid", typeof(System.String));
                        newColumn.DefaultValue = "0";
                        dt.Columns.Add(newColumn);
                        dt.Columns["Pid"].SetOrdinal(1);
                    }
                    //res = tf.GetDTImport(dt, Sp_Name, action, UserID);
                    TOS_Services.TOSServicesSoapClient tos = new TOS_Services.TOSServicesSoapClient();
                    res = tos.GetDTImport(dt, Sp_Name.Replace("_WF", ""), action, UserID);

                }
                else if ((Sp_Name.Substring(Sp_Name.Length - 5)) == "_EPRS")
                {
                    FIHServices.FIHServicesSoapClient tf = new FIHServices.FIHServicesSoapClient();
                    res = tf.GetDTImport(dt, Sp_Name, action, UserID);
                }
                else if ((Sp_Name.Substring(Sp_Name.Length - 4)) == "_WF1")
                {
                    WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                    res = tf.GetDTImport(dt, Sp_Name, action, UserID);
                }
                else if ((Sp_Name.Substring(Sp_Name.Length - 4)) == "_WF2")
                {
                    WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                    if (!dt.Columns.Contains("Pid"))
                    {
                        System.Data.DataColumn newColumn = new System.Data.DataColumn("Pid", typeof(System.String));
                        newColumn.DefaultValue = "0";
                        dt.Columns.Add(newColumn);
                        dt.Columns["Pid"].SetOrdinal(1);
                    }
                    res = tf.GetDTImport(dt, Sp_Name, action, UserID);
                }
                else if ((Sp_Name.Substring(Sp_Name.Length - 7)) == "_EPAYRS")
                {
                    EPAYRSServices.EPAYRS_ServicesSoapClient tf = new EPAYRSServices.EPAYRS_ServicesSoapClient();
                    res = tf.GetDTImport(dt, Sp_Name, action, UserID);
                }
               
                else if ((Sp_Name.Substring(Sp_Name.Length - 4)) == "_TOS")
                {
                    WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                    if (!dt.Columns.Contains("Pid"))
                    {
                        System.Data.DataColumn newColumn = new System.Data.DataColumn("Pid", typeof(System.String));
                        newColumn.DefaultValue = "0";
                        dt.Columns.Add(newColumn);
                        dt.Columns["Pid"].SetOrdinal(1);
                    }
                    //res = tf.GetDTImport(dt, Sp_Name, action, UserID);
                    //TOS_Services.TOSServicesSoapClient tos = new TOS_Services.TOSServicesSoapClient();
                    res = tf.GetDTImport(dt, Sp_Name, action, UserID);

                }
                else
                {
                    TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                    res = tf.GetDTImport(dt, Sp_Name, action, UserID);
                }
            }
            catch (Exception ex)
            {
                errLog.LogError_WithMethod(ex, UserID + "_" + Sp_Name);
            }
            return res;
        }
        public DataTable GetDTImport_FIH(DataTable dt, string Sp_Name, string action, string UserID, List<string> aprvLst, string AppID, string TableQuery)
        {
            var Services = Sp_Name.Substring(Sp_Name.Length - 3);
            DataTable res = new DataTable();
            try
            {
                if (Services == "_WF")
                {

                    WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();
                    if (!dt.Columns.Contains("Pid"))
                    {
                        System.Data.DataColumn newColumn = new System.Data.DataColumn("Pid", typeof(System.String));
                        newColumn.DefaultValue = "0";
                        dt.Columns.Add(newColumn);
                        dt.Columns["Pid"].SetOrdinal(1);
                    }

                    res = tf.GetDTImport_FIH(dt, Sp_Name, action, UserID, TableQuery, AppID);
                }

            }
            catch (Exception ex)
            {
                errLog.LogError_WithMethod(ex, UserID + "_" + Sp_Name);
            }
            return res;
        }

        public DataTable GetDTImport_MASTER(string Sp_Name, string action, string UserID, string TableQuery, string TBL)
        {
            var Services = Sp_Name.Substring(Sp_Name.Length - 3);
            DataTable res = new DataTable();
            try
            {
                if (Services == "_WF")
                {

                    WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();

                    res = tf.GetDTImport_MASTER(Sp_Name, action, UserID, TableQuery, TBL);
                }

            }
            catch (Exception ex)
            {
                errLog.LogError_WithMethod(ex, UserID + "_" + Sp_Name);
            }
            return res;
        }
        public string GetJsonImport_FIH(DataTable dt, string Sp_Name, string action, string UserID, List<string> aprvLst, string AppID, string TableQuery, List<string> FormData)
        {
            string res = string.Empty;
            try
            {
                var Services = Sp_Name.Substring(Sp_Name.Length - 3);

                DataTable Result = new DataTable();
                HRServices.PMSServicesSoapClient hr = new HRServices.PMSServicesSoapClient();

                if (Services == "_WF")
                {
                    WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();

                    if (action == "ID")
                    {

                        string IP = GetClientIPAddr();//hr.GetClintIP();
                        DataTable AppVList = new DataTable();
                        AppVList = Models.WorkFlow.ListToDataTable(aprvLst);
                        Result = tf.AddRequestForm(UserID, HttpContext.Current.Session["UserPassword"].ToString(), Convert.ToInt32(AppID), "", IP, AppVList);

                        if (Convert.ToInt32(Result.Rows[0]["PID"].ToString()) > 0)
                        {
                            if (dt.Columns.Contains("Pid"))
                            {
                                dt.Columns.Remove("Pid");
                            }


                            System.Data.DataColumn newColumn = new System.Data.DataColumn("Pid", typeof(System.String));
                            newColumn.DefaultValue = Convert.ToInt32(Result.Rows[0]["PID"].ToString());
                            HttpContext.Current.Session["NewPID"] = Result.Rows[0]["PID"].ToString();
                            //newColumn.SetOrdinal(1);
                            dt.Columns.Add(newColumn);
                            dt.Columns["Pid"].SetOrdinal(1);
                            res = tf.GetJsonImport_FIH(dt, Sp_Name, action, UserID, TableQuery, AppID);
                            //objImport.GetApproverImport(Result, "ApprovalHistory_Save_" +ShiftChange.MenuId);
                        }

                    }
                    else
                    {
                        if (!dt.Columns.Contains("Pid"))
                        {

                            System.Data.DataColumn newColumn = new System.Data.DataColumn("Pid", typeof(System.String));
                            newColumn.DefaultValue = "0";
                            //newColumn.SetOrdinal(1);
                            dt.Columns.Add(newColumn);
                            dt.Columns["Pid"].SetOrdinal(1);
                        }
                        res = tf.GetJsonImport_FIH(dt, Sp_Name, action, UserID, TableQuery, AppID);

                    }


                }
                else if ((Sp_Name.Substring(Sp_Name.Length - 5)) == "_EPRS")
                {
                    FIHServices.FIHServicesSoapClient tf = new FIHServices.FIHServicesSoapClient();
                    res = tf.GetJsonImport(dt, Sp_Name, action, UserID);
                }
                else if ((Sp_Name.Substring(Sp_Name.Length - 4)) == "_WF1")
                {
                    WFServices.WFServicesSoapClient tf = new WFServices.WFServicesSoapClient();

                    if (action == "ID")
                    {

                        string IP = GetClientIPAddr();//hr.GetClintIP();
                        DataTable AppVList = new DataTable();
                        AppVList = Models.WorkFlow.ListToDataTable(aprvLst);
                        try
                        {
                            Result = tf.AddRequestForm(UserID, HttpContext.Current.Session["UserPassword"].ToString(), Convert.ToInt32(AppID), "Bulk", IP, AppVList);
                            if (Result.Rows.Count > 0)
                            {
                                if (Convert.ToInt32(Result.Rows[0]["PID"].ToString()) > 0)
                                {
                                    if (dt.Columns.Contains("Pid"))
                                    {
                                        dt.Columns.Remove("Pid");
                                    }


                                    System.Data.DataColumn newColumn = new System.Data.DataColumn("Pid", typeof(System.String));
                                    newColumn.DefaultValue = Convert.ToInt32(Result.Rows[0]["PID"].ToString());
                                    HttpContext.Current.Session["NewPID"] = Result.Rows[0]["PID"].ToString();
                                    //newColumn.SetOrdinal(1);
                                    dt.Columns.Add(newColumn);
                                    dt.Columns["Pid"].SetOrdinal(1);
                                    res = tf.GetJsonImport(dt, Sp_Name, action, UserID);
                                }
                            }
                            else
                            {
                                res = "Error";
                            }
                        }
                        catch (Exception ex)
                        {
                            errLog.LogError_WithMethod(ex, UserID + "_" + Sp_Name);
                            res = "Error";
                        }

                    }

                }
                //else if ((Sp_Name.Substring(Sp_Name.Length - 7)) == "_EPAYRS")
                //{
                //    EPAYRSServices.EPAYRS_ServicesSoapClient tf = new EPAYRSServices.EPAYRS_ServicesSoapClient();
                //    res = tf.GetJsonImport(dt, Sp_Name, action, UserID);
                //}
              

                else
                {
                    TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
                    res = tf.GetJsonImport(dt, Sp_Name, action, UserID);
                }
            }
            catch (Exception ex)
            {
                errLog.LogError_WithMethod(ex, UserID + "_" + Sp_Name);
            }
            return res;
        }




        #endregion


        public static List<Import> GetImportTable()
        {

            List<Import> retObj = new List<Import>();

            return retObj;
        }
    }
}