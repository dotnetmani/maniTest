using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace TOMS.Common
{
    public class Constants
    {
        public static string DB_PID_KEY = "@PID";
        
        public static string DB_UID_KEY = "@UID";
        
        public static string ConnectionString = null;

        public const string SQL_FUNC_OPENING_TAG = "<FUNC>";

        public const string SQL_FUNC_CLOSING_TAG = "</FUNC>";

        public const string SELECTION = "Select";
        public enum REQUEST_STATUS_FLAGS { INACTIVE, ACTIVE, COMPLETED };

       // public static string UserID = "";

      //  public static string PID = "";

    }
}