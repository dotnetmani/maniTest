using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace TOMS.Models
{
    public class LoginModel
    {
        public bool checkLogin(string username, string password)
        {
            bool res = false;
            try
            {
                HRServices.PMSServicesSoapClient tf = new HRServices.PMSServicesSoapClient();
                res = tf.Login(username, password); 
            }
            catch (Exception ex)
            {
                res = false;
            }
            return res;
        }
    }
}