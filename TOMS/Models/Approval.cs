using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace TOMS.Models
{
    public class Approval
    {

        public List<string> columnList = new List<string>();
        
        public List<List<string>> dataList = new List<List<string>>();
        public string Comments { get; set; }        
        public string AppName { get; set; }
        public string ForApproveFlag { get; set; }
        public List<SelectListItem> ApplicationList { get; set; }
        public string UserId { get; set; }
        public string SelectedApplication { get; set; }
        public ResponseStatus ResponseStatus { get; set; }
        public bool AppSpecific { get; set; }
        public string ApprovalApi { get; set; }
        public string AppId { get; set; }
    }

}
