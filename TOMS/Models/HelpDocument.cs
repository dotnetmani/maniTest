using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace TOMS.Models
{
    public class HelpDocument
    {

        #region "Properties"
        public int strRollID { get; set; }
        public int DocID { get; set; }
        public string strFileName { get; set; }
        public bool IsActive { get; set; }
        public string strModifiedBy { get; set; }
        public string ModifiedAt { get; set; }
        #endregion
    }
}