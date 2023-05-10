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
using TOMS.Controllers;


namespace TOMS.Models
{
    public class Users
    {
        public static Dictionary<string, UserSession> objUserSession = new Dictionary<string, UserSession>();

        public bool IsvalisUser(string UserID, string usrSessionID,string IP)
        {
            UserSession userSession = null;
            Users.objUserSession.TryGetValue(UserID, out userSession);
            if (userSession != null)
            {
                double getMilliSecond = getMilliSec();
                // 1. Time of last login
                if ((((getMilliSecond) - userSession.timeInMillis) / (60000)) > 15)
                {
                    userSession.sessionId = usrSessionID;
                    userSession.timeInMillis = getMilliSecond;
                    return true;
                }
                else
                {
                    if (userSession.sessionId != usrSessionID)
                    {
                         //error....
                        if (userSession.IPaddress == IP && userSession.sameIPcount < 3)
                        {
                            // create user in session...
                            userSession.sameIPcount = userSession.sameIPcount + 1;
                            userSession.sessionId = usrSessionID;
                            userSession.timeInMillis = getMilliSecond;
                            return true;
                        }
                        else if ((!UserID.Contains("FD") && !UserID.Contains("RS")) || (UserID == "RS0002953" || UserID == "RS0001356"))
                        {
                            //Remove existing session
                            SessionUser_Remove(UserID);

                            // create user in session...
                            SessionUser_Create(UserID, usrSessionID, IP);
                            return true;                         

                        }
                        else
                        {
                            return false;
                        }
                    }
                    else
                    {
                        // create user in session...
                        userSession.sessionId = usrSessionID;
                        userSession.timeInMillis = getMilliSecond;
                        return true;
                    }
                }
            }
            else
            {
                // create user in session...
                SessionUser_Create(UserID, usrSessionID, IP);
                return true;
            }
        }
        // create new user in session...
        public void SessionUser_Create(string UserID, string usrSessionID,string IP)
        {           
            UserSession userSession = new UserSession();
            userSession.sessionId = usrSessionID;
            userSession.timeInMillis = getMilliSec();
            userSession.IPaddress = IP;
            userSession.sameIPcount = 0;
            objUserSession.Add(UserID.ToUpper().Trim(), userSession);
        }

        public void SessionUser_Remove(string UserID)
        {            
            Users.objUserSession.Remove(UserID);           
        }

        public UserSession SessionUser_GetInfo(string UserID)
        {
            UserSession userSession = null;
            Users.objUserSession.TryGetValue(UserID, out userSession);
            return userSession;
        }

        public string SessionUser_IP(string UserID)
        {
            UserSession userSession = null;
            Users.objUserSession.TryGetValue(UserID, out userSession);
            return userSession.IPaddress;
        }

        public double getMilliSec()
        {
            DateTime baseDate = new DateTime(1970, 1, 1);
            TimeSpan diff = DateTime.Now - baseDate;
            Console.WriteLine(diff.TotalMilliseconds);
            return diff.TotalMilliseconds;
        }


        public Dictionary<string, UserSession> UserData()
        {
            return objUserSession;
        }
    }
    public class UserSession
    {

        public string sessionId { get; set; }
        public double timeInMillis { get; set; }
        public string IPaddress { get; set; }
        public int sameIPcount { get; set; }


    }

   
}