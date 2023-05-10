using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace TOMS.Models
{
    public class Inbox
    {
        public List<InboxEntry> InboxEntryList = new List<InboxEntry>();
        public string UserId { get; set; }
        public ResponseStatus ResponseStatus { get; set; }
    }

    public class InboxEntry
    {
        public string PPID { get; set; }
        public string PID { get; set; }
        public string ApplicationName { get; set; }
        public string AppCode { get; set; }
        public string Approver { get; set; }
        public string Description { get; set; }
        public string Comments { get; set; }
        public string Status { get; set; }
        public string StartDate { get; set; }

    }
}