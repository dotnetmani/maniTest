using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.IO;
using System.Configuration;

namespace TOMS.Models
{
    public class ErrorLog
    {

        #region "Log Generator"
        public void LogError(Exception ex)
        {
            string message = string.Format("Time: {0}", DateTime.Now.ToString("dd/MM/yyyy hh:mm:ss tt"));
            message += Environment.NewLine;
            message += "-----------------------------------------------------------";
            message += Environment.NewLine;
            message += string.Format("Message: {0}", ex.Message);
            message += Environment.NewLine;
            message += string.Format("StackTrace: {0}", ex.StackTrace);
            message += Environment.NewLine;
            message += string.Format("Source: {0}", ex.Source);
            message += Environment.NewLine;
            message += string.Format("TargetSite: {0}", ex.TargetSite.ToString());
            message += Environment.NewLine;
            message += "-----------------------------------------------------------";
            message += Environment.NewLine;
            string path = ConfigurationManager.AppSettings["ErrorLog"].ToString();
            using (StreamWriter writer = new StreamWriter(path, true))
            {
                writer.WriteLine(message);
                writer.Close();
            }
            //Error Log also stored in Table(ErrorLog)               
            TOS_Services.LogError Err = new TOS_Services.LogError();
            Err.Message = ex.Message;
            Err.StackTrace = (ex.StackTrace);
            Err.Source=(ex.Source);
            Err.TargetSite=(ex.TargetSite.ToString());
            TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
            bool res = tf.SaveErrorLog(Err);               
        }

        public void LogError_WithMethod(Exception ex, string Msg)
        {
            //Error Log also stored in Table(ErrorLog)               
            TOS_Services.LogError Err = new TOS_Services.LogError();
            Err.Message = "Error Method:" + Msg + " " + ex.Message;
            Err.StackTrace = (ex.StackTrace);
            Err.Source = (ex.Source);
            Err.TargetSite = (ex.TargetSite.ToString());
            TOS_Services.TOSServicesSoapClient tf = new TOS_Services.TOSServicesSoapClient();
            bool res = tf.SaveErrorLog(Err);



            string message = string.Format("Time: {0}", DateTime.Now.ToString("dd/MM/yyyy hh:mm:ss tt"));
            message += Environment.NewLine;
            message += "-----------------------------------------------------------";
            message += Environment.NewLine;
            message += string.Format("Message: {0}", ex.Message);
            message += Environment.NewLine;
            message += string.Format("StackTrace: {0}", ex.StackTrace);
            message += Environment.NewLine;
            message += string.Format("Source: {0}", ex.Source);
            message += Environment.NewLine;
            message += string.Format("TargetSite: {0}", ex.TargetSite.ToString());
            message += Environment.NewLine;
            message += "-----------------------------------------------------------";
            message += Environment.NewLine;
            string path = ConfigurationManager.AppSettings["ErrorLog"].ToString();
            using (StreamWriter writer = new StreamWriter(path, true))
            {
                writer.WriteLine(message);
                writer.Close();
            }

        }
        #endregion
    }

}