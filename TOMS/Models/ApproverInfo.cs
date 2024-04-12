using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace TOMS.Models
{
    public class ApproverInfo
    {
        public int tid { get; set; }
        public string Task { get; set; }
        public List<string> ApproverCode { get; set; }
    }
}