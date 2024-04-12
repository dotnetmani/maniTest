using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace TOMS.Models
{
    public class CreateRequest
    {
        public string UserName { get; set; }
        public string Password { get; set; }
        public int AppID { get; set; }
        public string AppName { get; set; }
        public string Reason { get; set; }
        public string IP { get; set; }
        public List<ApproverInfo> approverInfos { get; set; }
        public string WFToken { get; set; }
        public string PIDType { get; set; }
    }
}