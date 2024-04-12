using System;
using System.Collections.Generic;
using System.Configuration;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.Web.Security;
using TOMS.Common;
using TOMS.Models;
using JSM;
using System.Data;
using System.Net;


namespace TOMS.Controllers
{
     [AllowAnonymous]
    public class AuthenticationController : BaseController, IJavaScriptModelAware
    {
        //Dhanasekar B.G Testing
        // GET: /Authentication/

        
        public ActionResult Index()
        
        {
            this.AddJavaScriptFunction("testalert", PageLoadEvent.Ready, null, "MEssage");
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


        public ActionResult Login_check(string employeeid, string employee_pwd)
        {
            try
            {

                //if (employeeid.ToLower() == "admin" && employee_pwd == "P@ssw!`~rd")
                //{
                //    Session["UserName"] = "Adminstrator";
                //    Session["UserID"] = "Admin";
                //    Session["UserInfo"] = "Admin";
                //    Session["UserPassword"] = employee_pwd;
                //    System.Web.Security.FormsAuthentication.SetAuthCookie(employeeid, false);
                //   // Constants.UserID = Session["UserID"].ToString();
                //    return BuidJsonResult(true, Url.Action("Index", "Home"));

                //}
                //else if (employeeid.ToLower().StartsWith("timeoffice") && employee_pwd=="timeoffice")
                //{
                //    Session["UserName"] = employeeid.Trim();
                //    Session["UserID"] = employeeid;
                //    Session["UserInfo"] = employeeid;
                //    Session["UserPassword"] = employee_pwd;
                //    System.Web.Security.FormsAuthentication.SetAuthCookie(employeeid, false);
                //    // Constants.UserID = Session["UserID"].ToString();
                //    string strJson = Masmodel.GetJsonRoleRights(999);
                //    if (strJson.Length > 5)
                //    {
                //        Session["UserRole"] = strJson.Split('"')[3].ToString();
                //    }
                //    else
                //    {
                //        Session["UserRole"] = "USER";
                //    }
                //    return BuidJsonResult(true, Url.Action("Index", "Home"));

                //}

                LoginModel obj = new LoginModel();
                
                
                if (obj.checkLogin(employeeid.Trim(), employee_pwd))
                {

                    string IP = GetClientIPAddr();
                    Session["IP"] = IP;
                    Users uc = new Users();
                    if (uc.IsvalisUser(employeeid.ToUpper(), Session.SessionID, IP))    //Users.objUserSession.ContainsKey(employeeid))
                    {
                         ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12 | SecurityProtocolType.Tls11 | SecurityProtocolType.Tls | SecurityProtocolType.Ssl3;
                        TeamplateFacade.TeamplateFacade TF = new TeamplateFacade.TeamplateFacade();
                        //TeamplateFacade.TeamplateFacadeSoapClient TF = new TeamplateFacade.TeamplateFacadeSoapClient();
                        int USERID = TF.GetUserID(employeeid.ToUpper());
                        var UserInfo = TF.GetHRUserInfo(employeeid.ToUpper());
                        string ToEmailID = TF.GetUserEmail(USERID);
                        Session["UserName"] = TF.GetUserName(USERID);
                        Session["NewPID"] = "";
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
                        Session["UserPIC"] = String.Format("data:image/gif;base64,{0}", base64);
                        MasterModel Masmodel = new MasterModel(employeeid);

                        //DataTable dt = Masmodel.GetData("SP_User_Session", "UserID@" + employeeid+"~SessionID@"+0);
                        Session["UserID"] = employeeid.ToUpper().Trim();
                        Session["UserInfo"] = employeeid.ToUpper();
                        Session["UserPassword"] = employee_pwd;
                        Session["UserPwdChange"] = employee_pwd == UserInfo.InDate.ToString("yyyyMMdd") ? "Yes" : "No";
                        //DataTable dt1 = Masmodel.GetData("SP_User_Session", "UserID@" + employeeid + "~SessionID@" + Session.SessionID);

                        System.Web.Security.FormsAuthentication.SetAuthCookie(employeeid, false);
                        // Constants.UserID = Session["UserID"].ToString();
                        string strJson = Masmodel.GetJsonRoleRights(999);
                        if (strJson.Length > 5)
                        {
                            Session["UserRole"] = strJson.Split('"')[3].ToString();
                        }
                        else
                        {
                            Session["UserRole"] = "USER";
                        }
                        return BuidJsonResult(true, Url.Action("Index", "Home"));

                    }
                    else
                    {
                        // New entry... in dictionary..
                        return BuidJsonResult(false, "User Already Logon on " + uc.SessionUser_IP(employeeid));
                    }



                }
                else
                {
                    //Constants.UserID = "";
                    return BuidJsonResult(false, "Invalid User Name and Password.");
                }
            }
            catch (Exception ex)
            {
                ErrorLog errLog = new ErrorLog();
                errLog.LogError_WithMethod(ex, "Login_Check_for_"+employeeid);
                return BuidJsonResult(false, "error");
            }

        }
        public ActionResult Logout()
        {
          
            //Disable back button In all browsers.            
            if (Session["UserID"] != null)
            {
                Users uc = new Users();
                uc.SessionUser_Remove(Session["UserID"].ToString());
            }
            
            Session["UserID"] = "";
            Session["UserInfo"] = "";
            Session["UserPassword"] = "";
            Session["NewPID"] = "";

            Session.Abandon();
            Response.Cache.SetCacheability(HttpCacheability.NoCache);
            Response.Cache.SetExpires(DateTime.Now.AddSeconds(-1));
            Response.Cache.SetNoStore();

            FormsAuthentication.SignOut();
            return BuidJsonResult(true, "Signout");
        }


    }   
}
