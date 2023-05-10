using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace TOMS.Models
{
    public class ApprovalLevel
    {
        public int DayCount { get; set; }
        public string Name { get; set; }
        public bool Status { get; set; }
        public string Id { get; set; }
    }
}