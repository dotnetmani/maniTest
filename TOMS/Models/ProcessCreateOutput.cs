using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace TOMS.Models
{
    public class ProcessCreateOutput
    {
        /// <summary>
        /// created process ID
        /// </summary>
        public int PID { get; set; }
        /// <summary>
        /// Current Ready TID
        /// </summary>
        public int TID { get; set; }
        /// <summary>
        /// model name
        /// </summary>
        public string ModelName { get; set; }
    }
}